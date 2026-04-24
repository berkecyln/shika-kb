#AutoML 
## Definition
- **Motivation:**  
	- Traditional AutoML treats algorithms as [[Black-box Search|black boxes]], only observing final outcomes like accuracy, which limits efficiency.  
	- [[Multi-Fidelity Optimization|Grey-box methods]] reveal intermediate signals (e.g., learning curves) or allow early stopping to guide configuration more intelligently.  
		- So learning curve extrapolation is not DAC ıt is grey box optimization.
	- DAC goes further by continuously observing and controlling algorithm internals in real time rather than using static settings.  
	- By learning adaptive policies, DAC aims to replace handcrafted heuristics and improve performance and resource efficiency.
- **Iterative Optimization Heuristics (IOHs):**  
	- IOHs generate new solution candidates each iteration based on past evaluations (e.g., SGD weight updates or evolutionary populations).  
		- Aim to improve the solution quality in each iteration.
		- propose a set of solution candidates in each iteration.
	- Many ML algorithms are inherently iterative—SGD for neural networks, tree-based learners, etc.—making IOHs a natural abstraction.  
	- A “solution candidate” is a partially trained model state, enabling intermediate feedback for configuration.  
	- DAC exploits this iterative structure to adapt hyperparameters on the fly, using the evolving state to inform each decision.
- **Dynamic Algorithm Configuration (DAC):**  
	- DAC’s general idea is to adapt an algorithm’s hyperparameters on the fly by observing its progress and reacting in real time, rather than fixing settings in advance.  
	- We frame DAC as a contextual [[Markov Decision Problem]] (MDP):  
	- **Policy** $\pi$: 
		- Maps the current **state** $s(t)$ and **dataset** $D$ to the next hyperparameter **action** $a(t)=\lambda(t)$.  
	    - **State** $s(t)$: 
		    - Summary statistics of the IOH at time $t$ 
		    - (e.g., current loss, gradient norms, population fitness).  
	    - **Action** $a(t)$: 
		    - Choice of hyperparameter adjustments 
		    - (e.g., learning rate, mutation strength) to apply immediately.  
		- **Transition**: 
			- Run the IOH for a short step under $a(t)$, moving from $s(t)$ to $s(t+1)$.  
	    - **Reward** $r(t)$: 
		    - Immediate improvement or cost reduction from applying $a(t)$ 
		    - (e.g., decrease in validation loss). 
	- We can formalize the search for the best policy with a mathematical objective:  
    $$\pi^* \;=\; \arg\min_{\pi \in \Pi} \int p(D)\,c(\pi, D)\,dD$$  
	- Here:  
		- $\arg\min_{\pi \in \Pi}$: choose the policy $\pi$ from the set of all candidate policies $\Pi$.  
		- $p(D)$: probability density over datasets (or tasks) $D$, reflecting how often each occurs.  
		- $c(\pi, D)$: total cost (e.g., final error, runtime) when running policy $\pi$ on dataset $D$.  
		- $\int p(D)\,c(\pi, D)\,dD$: the expected cost of policy $\pi$ across the distribution of datasets.  
	- **Goal:** 
		- Identify $\pi^*$ that minimizes this expected cost, achieving the best average performance. 
	- By casting DAC as a contextual MDP, we can apply policy-search and reinforcement learning techniques to learn these adaptive controllers.  
- **Approaches for Solving Dynamic Algorithm Configuration:**  
	- **Configuration of hand-designed heuristics:**  
		- Adaptively changing hyperparameters is a long-standing idea, typically implemented via manually crafted rules.  
		- *Example:* Cosine-annealing learning rates \[Loshchilov & Hutter 2016\]:  
		      $$\eta_t = \eta_{\min} + \tfrac{1}{2}(\eta_{\max} - \eta_{\min})\bigl(1 + \cos(\tfrac{t}{T_{\max}}\pi)\bigr)$$  
			- where $\eta_{\max}$, $\eta_{\min}$, and $T_{\max}$ are tuned via HPO.  
	  - **Direct configuration of a schedule:**  
	    - Treat a schedule as a sequence of discrete values at fixed time points and optimize each via HPO.  
	    - *Example:* Define learning-rate values at specific epoch boundaries and use Bayesian optimization to pick the best sequence.  
	  - **Optimization of a functional schedule:**  
	    - Parameterize the schedule as a function $\pi(s;\theta)$, where $\theta$ (e.g., a neural network’s weights) defines how hyperparameters evolve.  
	    - Observe the resulting validation loss and apply any black-box optimizer (e.g., evolutionary strategies) to find  
	      $$\theta^* = \arg\min_{\theta}\;c\bigl(s_T,\pi_{\theta}\bigr)\,. $$  
	  - **Using [[Reinforcement Learning]]:**  
	    - Model hyperparameter control as a sequential decision problem and train a policy via RL to adjust settings at each step.  
	  - **On-the-fly online optimization:**  
	    - Continuously tune hyperparameters during the algorithm run by updating settings in response to recent performance metrics.  
	    - *Example*: Population-based Training (PBT)
## Methods
### Population-based Training (PBT):
- **Definition:**  
	- Population-Based Training is an [[Evolutionary Algorithms (EAs)|evolutionary]] approach that maintains a pool of models and their hyperparameter settings, periodically replacing poor performers with mutated copies of the best.
- **Naive approach: Massively Parallelized Random Search**  
	- **Idea:** Sample many hyperparameter configurations $\lambda^{(i)}$ and train each model independently in parallel, purely exploring the space.  
	- **Problem:** 
		- There is no adaptation during training-> each configuration runs to completion
		- This makes it costly and inefficient when settings are suboptimal.
- **Motivation for PBT:**  
	- To overcome the inflexibility and waste of fully parallel random search by dynamically reallocating resources to promising configurations and adapting hyperparameters mid-training ve introduce PBT.
	- PBT models train in parallel for short intervals.
	- After each interval, poorly performing models are replaced by mutated versions of better ones, inheriting their weights but exploring new hyperparameters.
- **General workflow of PBT:**  
	![[pbt-flow.png]]
	1. **Initialize population:**  
		- Sample an initial set of $(\lambda, \text{model})$ pairs.  
	2. **Train:**  
		- Train each model for a fixed number of steps under its hyperparameters.  
	3. **Select:**  
		- Identify and drop the lowest-performing members via a tournament among peers.  
	4. **Mutate & Reproduce:**  
		- Copy the weights of a top performer to replace each dropped model.  
		- Perturb its hyperparameters slightly (and optionally perform crossover between two parents).  
		- The new member inherits the parent’s trained state and explores a nearby hyperparameter setting.  
	5. **Repeat:**  
		 - Return to step 2 until convergence or resource exhaustion.
- **Incorporating [[Bayesian Optimization]] in step 4:**  
	- **Improved sampling:** 
		- Use a surrogate model to propose hyperparameter mutations rather than random perturbations.  
	- Step 4 changed to: Fit/update a surrogate model on past $(\lambda, \Delta c)$ pairs and optimize an acquisition function to propose a new $\lambda_{new}$, then inherit the parent’s weights with hyperparameters $\lambda_{new}$ instead of random mutation.
	- **Benefit:** Leverages past performance to focus exploration on promising regions.  
	- **Challenges:**  
		1. **Asynchrony:**
			- PBT trains and replaces models in parallel without global synchronization, so the BO surrogate must handle stale and concurrent evaluations.  
			- Solutions include randomized acquisition, Thompson sampling, or “hallucinating” other evaluations optimistically or pessimistically.  
		2. **Sequential dependence:** 
			- The benefit $\Delta_t(\lambda)=\bigl(c^{(t)}(\lambda)-c^{(t-1)}(\lambda)\bigr)/\Delta t$ depends on past hyperparameter trajectories.  
				- Gain we see at step $t$ not only comes from the current hyperparameters $\lambda(t)$ but also from everything you did before—your past tuning trajectory. If your surrogate only knows $\lambda(t)$, it can’t tell how “ripe” the model was when you applied it. 
			- Solution: include previous cost $c^{(t-1)}$ as an input to the surrogate to predict incremental improvements more accurately.

- **Properties of PBT:**  
	- Returns a fully trained model directly—no explicit policy mapping from state to hyperparameters is produced.  
		- **Drawback:** Learned hyperparameter strategy can't transfer to new datasets/tasks.
		- To Make this possible we use RL
	- Relies on evolutionary operations to discover effective hyperparameter schedules as training proceeds.  
	- Because hyperparameters evolve alongside model weights, PBT is a form of dynamic algorithm configuration.  
	- Each population member trains independently, making PBT highly parallelizable.  
		- **Drawback:** Requires substantial parallel compute resources.  
### RL for DAC:
- RL frames DAC as a sequential decision problem:  
	- At each time step, the agent observes the current state of the training process (e.g., loss, gradients, past hyperparameters).  
	- It then selects an action—adjusting one or more hyperparameters—to apply for the next interval.  
	- The agent receives a reward based on the resulting change in cost (e.g., negative validation loss), which it seeks to maximize over time.  
	- By optimizing its policy through repeated interactions, the agent learns when and how to tweak hyperparameters to drive faster convergence and lower final error.  
![[RL-for-DAC.png]]
- **DAC as an RL problem:**  
	- **Actions:**  
		- **Direct setting:** $\lambda_t = a_t$  
			- (+) Full control over hyperparameter values.  
			- (-) Can produce erratic, large jumps.  
		- **Relative update:**  
			- (+) Multiplicative: $\lambda_t = a_t \times \lambda_{t-1}$  
			* (+) Additive:      $\lambda_t = a_t + \lambda_{t-1}$  
			- (-) Less flexibility but smoother schedules.  
	- **State:**  
		- Use features already in manual heuristics: previous $\lambda$, step count, loss, momentum, gradient norms.  
		- These are informative, cheap to compute, and track training progress.  
		- Smooth noisy signals over a window if needed.  
	- **Transitions:**  
		- Implicitly given by training the model a few steps under the chosen action.  
		- **Granularity(quality of state) trade-off:**  
			-  Too frequent updates make learning harder.  
			-  Too infrequent updates may miss critical opportunities to adapt.  
	- **Reward:**  
		- Define $r(t) = -c(s(t))$, where $c$ is the cost (e.g., validation loss).  
			- Since RL agents try to maximize reward but our goal is minimizing cost, we set the reward to the negative cost. By maximizing this reward, the agent effectively minimizes the original cost.
		- Agent maximizes expected discounted return $\mathbb{E}[\sum_{t=0}^T \gamma^t r(t)]$.  
		- Optimizing cumulative reward drives fast improvements early but may require tuning $\gamma$ to balance short- and long-term gains.
- DAC can be formulated as a contextual MDP, where each dataset serves as a context that the policy conditions on to adapt its hyperparameter control.
- **Contextual MDP:**  
	- Augments a standard MDP with a context variable $D$ (the dataset) drawn at the start of each episode.  
	- The policy receives both the state $s(t)$ and context $D$, producing actions $a(t)=\pi(s(t),D)$ tailored to that dataset.  
	- Transition probabilities $P(s' \mid s,a,D)$ and rewards $R(s,a,D)$ vary with $D$, so the policy learns dataset-specific dynamics.  
	- Training over many contexts teaches the policy to recognize patterns across similar datasets, enabling zero- or few-shot transfer to new tasks.
	- The order of individual tasks:
		- potentially makes it much easier/harder to learn successful policy
		- can be approximated via self-paced learning
- To make this work in practice, we must provide meaningful context, structure training, and leverage past knowledge:
- **Characterizing datasets:**  
	- Compute meta-features (e.g., number of samples, dimensions, classes, landmarking losses) to summarize each dataset.  
	- These features become part of the context input, helping the policy quickly identify dataset types and reuse appropriate strategies.  
	- The key challenge is selecting meta-features that genuinely influence hyperparameter behavior.
- **Curriculum learning:**  
	- Sequence training from simpler to harder datasets to stabilize and accelerate policy learning.  
	- Begin with small or easy tasks for quick feedback, then progressively introduce more complex ones.  
	- Requires a method to assess task difficulty and decide when to advance.
- **Imitation of existing heuristics:**  
	- Use well-tuned manual schedules as “teachers” to generate example trajectories.  
	- Apply guided policy search or behavior cloning to warm-start the agent, reducing cold-start exploration.
- **Meta- and offline RL:**  
		![[mete-rl.png]]
	- **Meta-RL:** 
		- Train across many meta-train datasets so the policy can generalize and transfer zero-shot to new datasets without further learning.  
	- **Offline RL:** 
		- Learn or refine policies using logged DAC episodes from past runs, avoiding the need for fresh environment interactions.


