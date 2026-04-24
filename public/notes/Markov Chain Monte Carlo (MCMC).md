#DeepLearning 
## Definition:
- Another **tool** to approximate the posterior $p(\theta | D)$ in [[Bayesian Neural Networks (BNNs)]].
- Uses sampling-based methods to generate samples from the posterior, providing a principled way to handle parameter uncertainty.
- It builds a Markov chain that generates samples whose distribution converges to the target distribution.
- It uses full data set during the approximation.
## Process:
- MCMC generates a sequence of samples $\{\theta_t\}$ such that:
    - The distribution of samples approximates the desired target distribution $p(\theta \mid \mathcal{D})$
    - The samples can be used to estimate expectations or probabilities: 
    $$\mathbb{E}_{p(\theta \mid \mathcal{D})}[f(\theta)] \approx \frac{1}{T} \sum_{t=1}^T f(\theta_t)$$
- The algorithm explores the parameter space by transitioning from one sample to another using probabilistic rules, ensuring that the chain eventually converges to the target distribution.
## Process:
- **Initialization:**
	- Start the Markov Chain in the parameter space $\Theta$ with an initial state $\theta_0$.
		- we try to explore this parameter space $\Theta$ to use best $\theta$ that accurately represents $p(\theta \mid D)$ posterior approximation.
	- We use every t-th sample $\theta^{k+it}$ to approximate samples from $p_{target}(\theta)$
		- k here is burn-in where we discard everything before k-th step.
		- we are taking only the t-th sample to prevent/reduce correlation between samples.
	- **Goal:** generate a chain of samples $\{\theta_t\}$ that converges to the **stationary distribution** $\pi(\theta)$, which is the target posterior $p(\theta \mid \mathcal{D})$
		- $\forall \ \theta' \in \Theta : \sum_{\theta' \in \Theta} \pi(\theta_t)p(\theta' \mid \theta_t)= \pi(\theta')$
		- This stationary distribution $\pi(\theta)$ should be $\pi(\theta)=p_\text{target}(\theta)$ (condition for stationarity) 
- **Propose a Transition**:
	- Use a **transition distribution** $p(\theta' \mid \theta_t)$ to propose a new state $\theta'$, based on the current state $\theta_t$.
	    - The transition distribution is often split into:
		    - $p(\theta' \mid \theta_t)= g(\theta' \mid \theta_t)A(\theta', \theta_t)$ where $\theta' \neq \theta_t$
	        - **Proposal distribution** $g(\theta' \mid \theta_t) \rightarrow$ generates candidate moves.
	        - **Acceptance probability** $A(\theta', \theta_t) \rightarrow$ determine whether accept the proposed state.
- **Compute the Acceptance Probability**:
	- Calculate the **acceptance probability** $A(\theta', \theta_t)$ to ensure the chain satisfies the **detailed balance condition** (ensures the chain converges to and preserves the stationary distribution):
	    - The detailed balance condition ensures that: $\pi(\theta_t) p(\theta' \mid \theta_t) = \pi(\theta') p(\theta_t \mid \theta')$
	    - To satisfy this, the acceptance probability is computed as: 
	    $$A(\theta', \theta_t) = \min\left(1, \frac{\pi(\theta') g(\theta_t \mid \theta')}{\pi(\theta_t) g(\theta' \mid \theta_t)}\right)$$
	    - This step ensures that the chain transitions between states in a way that preserves the **stationary distribution** $\pi(\theta)$.
- **Transition to the Next State**
	- Draw a uniform random number $u \sim \text{Uniform}(0, 1)$.
	    - If $u \leq A(\theta', \theta_t)$, accept the proposed state $\theta'$:
	        - Transition: $\theta_{t+1} = \theta'$.
	    - Otherwise, reject the proposal and stay in the current state:
	        - Transition: $\theta_{t+1} = \theta_t$.
	- The **transition distribution** $p(\theta' \mid \theta_t)$ combines $g(\theta' \mid \theta_t)$ and $A(\theta', \theta_t)$, controlling the movement between states.
- **Repeat the Process**
	- Continue proposing transitions and calculating acceptance probabilities for multiple iterations.
	- Over time, the Markov Chain converges to the **stationary distribution** $\pi(\theta)$
	- The probability of being in any state $\theta$ stabilizes, and chain accurately samples from $p(\theta \mid \mathcal{D})$.
- ==Note:== Even if we satisfy detailed balance, it may take a while until we sample from the stationary distribution.
	- This time is called the mixing time, the time until the chain forgot where it started.
	- We don't know tis mixing time since its depends on the distribution.
		- Therefore we only start to taking samples from chain after a  **burn-in** period.
	- The burn-in period allows the chain to "warm up" and stabilize in regions of high probability, reducing the effects of initialization.
![[burn-in_period.png]]
- **Posterior Approximation**
	- Once the chain reaches the **stationary distribution**, use the samples $\{\theta_t\}$ to estimate posterior expectations: 
	$$\mathbb{E}_{p(\theta \mid \mathcal{D})}[f(\theta)] \approx \frac{1}{T} \sum_{t=1}^T f(\theta_t)$$
## Algorithm (Metropolis-Hastings):
- Proposal Distribution: $g(\theta_2 | \theta_1)$ for generating new states.
- Acceptance Ratio: $A(\theta_2, \theta_1)$
- Transition Probability:  $p(\theta_2 | \theta_1) = g(\theta_2 | \theta_1) \cdot A(\theta_2, \theta_1)$
- Acceptance Ratio Selected to Always Satisfy Detailed Balance:  
  $$
  A(\theta_2, \theta_1) = \min \left( 1, \frac{p_{\text{target}}(\theta_2) g(\theta_1 | \theta_2)}{p_{\text{target}}(\theta_1) g(\theta_2 | \theta_1)} \right)
  $$
  - Samples we are getting is not independent.
- **Full Algorithm**:
	- Pick an initial $\theta_0$ (e.g., at random); set $t = 0$.
	- For $t = 0, \dots, T$:
		- Generate a next candidate state $\theta' \sim g(\theta' | \theta_t)$.
		- Accept with probability: $\min \left( 1, \frac{p_{\text{target}}(\theta') g(\theta_t | \theta')}{p_{\text{target}}(\theta_t) g(\theta' | \theta_t)} \right)$
- Metropolis-Hastings (after mixing) produces samples that asymptotically follow the target distribution, but they are not independent and identically distributed (IID) due to Markovian dependence."
## Improvements
- **Gradient-based updates** of $\theta$ are much faster than sampling from simpler proposal distributions.
	- Example: **Hamiltonian Monte Carlo (HMC)** (Duane et al., 1987), which takes into account gradients.
	- **Special case**: Langevin Dynamics: where $\eta_t \sim \mathcal{N}(0, \epsilon)$
    $$
    \Delta \theta_t = \frac{\epsilon}{2} (\nabla \log p(\theta_t) + \nabla \log p(\mathcal{D} | \theta_t)) + \eta_t,
    $$

- $p(\mathcal{D} | \theta)$ depends on the full dataset, like in batch gradient descent:
	- Can be sped up using **mini-batches** of $n$ data points: $p(\{(x_i, y_i)\}_{i=1}^n | \theta)$
	- Example: **Stochastic Gradient Langevin Dynamics (SGLD)** (Welling & Teh, 2011).
    - SGLD is almost identical to [[Stochastic Gradient Descent (SGD)|SGD]] but adds $\eta_t \sim \mathcal{N}(0, \epsilon)$.
- **General HMC** can also work with mini-batches:
	- Example: **SGHMC** (Chen et al., 2014).
	- Extended SGHMC for Bayesian optimization with Bayesian neural networks.

## Advantages and Disadvantages:
| **Advantages**                             | **Disadvantages**                              |
| ------------------------------------------ | ---------------------------------------------- |
| Generates true posterior samples.          | Requires many iterations to converge.          |
| Handles complex, multimodal distributions. | Does not scale well with deep neural networks. |
| Provides full posterior for uncertainty.   | Needs careful tuning of parameters.            |
| Robust for uncertainty quantification.     | Early samples (burn-in) may need discarding.   |
