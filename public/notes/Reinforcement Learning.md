#ReinforcementLearning
## Definition:
- Reinforcement learning (RL) is a [[Machine Learning]] technique that trains software to make optimal decisions.
- It mimics human learning through trial and error.
- RL algorithms use a reward and punishment system to learn.
- They learn from feedback on each action to find the best paths.
- RL helps [[Deep Learning]] systems to achieve optimal results in new/unseen environments.
- Types:
	- **Model Based:** Algorithm creates an internal model, data efficient but biased
		- [[Policy Iteration]]
		- [[Value Iteration]]
	- **Model-Free**: Algorithm does not creates an internal model. (pure trial and error)
		- data inefficient, but less biased
		- [[Monte Carlo Methods]]
		- [[SARSA]]
		- [[Q-Learning]], [[Double Q-Learning]]
	- **Hybrid Approaches**: Combine model-based and model-free methods
		- Try to balance data efficiency and bias
		- [[Dyna]]
		- [[Monte Carlo Tree Search]] -> Simulation based
		- Temporal Difference Search -> Simulation based
			- Very similar to Monte Carlo Tree Search
			- It uses TD instead of MC
			- IT applies SARSA instead of MC Control
- Fundamental reinforcement learning structure:
	- **The agent** -> ML algorithm 
	- **The environment**  -> Adaptive problem space with attributes such as variables, boundary values, rules, and valid actions
	- **The action** -> Step that the RL agent takes to navigate the environment
	- **The state** -> Environment at a given point in time
	- **The reward**  -> Reward or punishment for taking an action (negative, zero, positive)
	![[Attachments/RL_structure.png]]
## Agent:
- The learner or decision-maker in the environment. 
- The agent observes the state of the environment, takes actions, and receives rewards based on the effects of these actions.
- Th e agent has to exploit what it knows in order to obtain high reward (**Exploitation**) but it has to explore to possibly do better in the future (**Exploration**).
	- **Exploitation**: choosing the best option based on current knowledge of the system.
		- Which may be incomplete or misleading.
	- **Exploration**: trying out new options that may lead to better outcomes in the future.
		- Which may decrease the efficiency of decision making.
## Environment:
- Everything that the agent interacts with. 
- It receives the agent’s actions and responds by updating the state and producing rewards.
## Model:
- The Model represents the environment and defines the transitions between states in an environment. 
$$
\large p(s',r|s,a)=Pr(S_{t+1}​=s',R_{t+1}=r∣S_t​=s,A_t=a​​)
$$
- This is often formalized as a [[Markov Decision Problem]], which includes:
	- **States** (S): 
		- Possible configurations of the environment that the agent can experience.
	- **Actions** (A): 
		- Choices available to the agent in each state.
	- **Transition Function** $(P(s′∣s,a))$: 
		- Probability of moving to a new state s′ when the agent takes action $a$ in state $s$. 
		- This function essentially describes the environment’s response to the agent’s actions.
	- **Rewards** $(R(s,a))$: 
		- Immediate feedback provided to the agent for taking action $a$ in state $s$. 
		- Rewards guide agent by providing signals on which actions is beneficial and which is not.
- Some of the RL algorithms do not depend on a model for example [[Monte Carlo Methods]] have  model-free prediction and control.
	- They try to estimate and optimize the value function of an unknown Markov Decision Problem.
## Value Function:
- Defines the expected value of a state or an action.
- The value function has two main types: 
	- It can be used to evaluate how good it is to be in a particular state (state value function) 
	- It can be used to evaluate how good it is to take a specific action in a given state (action value function). 
	- To calculate these value functions, [[Bellman Equation]]s are applied via several methods:
		- **Dynamic Programming:**
			- [[Policy Iteration]]: 
				- Explicitly uses the Bellman Equation in the policy evaluation step to compute value functions.
			- [[Value Iteration]]: 
				- Directly solves the Bellman Equation to find the optimal value function.
		- [[Monte Carlo Methods]]: 
			- Approximate the Bellman Equation by sampling cumulative rewards from episodes (model-free).
		- [[Temporal Difference Learning]]: 
			- Incrementally approximates the Bellman Equation by bootstrapping current estimates (model-free).
			- Two most used methods are [[SARSA]] and [[Q-Learning]]
		- [[Dyna]]:
			- It is also based on Bellman Equation since it uses  [[SARSA]] or [[Q-Learning]] to update values.
		- [[Function Approximation]]: 
			- When the state-action space is large or continuous, function approximation replaces table-based methods. 
			- Approximates the value function $V(s)$ or $Q(s, a)$ using parameterized functions (e.g., neural networks or linear functions).
		- [[n-Step Bootstrapping]]:
		    - Generalize both MC and TD methods by using returns from n-steps into the future.
		    - Balance between full-episode updates (Monte Carlo) and one-step updates (TD).
		- [[λ-Return]]:
		    - Weighted average of multi-step returns.
		    - Bridges Monte Carlo (λ=1) and one-step TD (λ=0).
		- [[Eligibility Traces]]:
		    - Mechanism to assign credit to previously visited states or actions.
		    - Efficient way to calculate $\lambda$ returns.
		    - Used in algorithms like **SARSA($\lambda$)** and **Q($\lambda$)**.
- **State Value Function** $V(s)$:
$$
V_\pi(s) = E[G_t|S_t=s] = E_\pi \left[\sum_{k=0}^\infty (\gamma^k R_{t+k+1}|S_t=s)\right]
$$
- **Action Value Function** $Q(s,a)$:
$$
Q_\pi(s,a) = E[G_t|S_t=s,A_t=a] = E_\pi \left[\sum_{k=0}^\infty (\gamma^k R_{t+k+1}|S_t=s, A_t =a) \right]
$$
- The $G_t$ used in both of the functions is total return (i.e. cumulative reward):
		$$
		\begin{aligned}
		G_t &= R_{t+1}+ \gamma^1 R_{t+2}+ \gamma^2 R_{t+3} + \dots + \gamma^{T-(t+1)} R_{t}
		\\
		G_t&=\sum_{k=0}^\infty \gamma^k R_{t+k+1}
		\end{aligned}
		$$
	- $(t)\rightarrow$ Current time step at which we start calculating the return.
	- $(k) \rightarrow$ Represents the number of steps into the future from the current time step $t$.
		- For example if k =2 we are looking the reward 2 step after t.
		- If k = 0, it means we are looking for immediate reward.
	- $(\gamma)$ is the discount factor: determines how much the agent values future rewards compared to immediate rewards -> Range between $[0,1]$
		- $\gamma = 0$ makes the agent short-sighted, caring only about immediate rewards.
		- $\gamma = 1$ (close to 1) encourages the agent to consider long-term rewards.
- Simple connection between $V_\pi(s)$ and $Q_pi(s,a)$:
$$\large V_\pi(s) = E[Q_\pi(s,\pi(s))$$
	- **Meaning**: The value of a state under a policy is the expected return of taking the policy’s chosen action in that state and then following the policy onward.
- These functions help guide the agent in finding an optimal policy.
## Policy $(\pi)$:
- The policy is the agent’s strategy for choosing actions in each state.
- It aims to maximize cumulative rewards over time.
- Based on the value functions calculated using the [[Bellman Equation]], the agent can evaluate which actions yield higher expected rewards in the long run via several action selection strategies.
	- [[Policy Iteration]] or [[Value Iteration]] methods can be used to utilize Bellman Equation function via dynamic programming.
- **Action Selection Strategies**:
	- [[Epsilon-Greedy]]: 
		- A simple balance of exploration and exploitation with a tunable exploration rate.
	- [[Softmax]]: 
		- Action selection based on probability distribution, controlled by temperature $\large \tau$.
	- [[Upper Confidence Bound (UCB)]]: 
		- Exploration based on confidence bounds, encouraging selection of less-explored actions.
		- Practical application of the **Optimism in the Face of Uncertainty (OFU)** principle:
			- The OFU principle suggests that an agent should assume the best possible outcomes for actions it is uncertain about, encouraging exploration of those actions to efficiently balance exploration and exploitation.
- Other than using Bellman equations to calculate value functions (see techniques above), we can also directly optimize the policy to improve the RL model using [[Policy Gradient Methods]].
- ==Note:==
	- Initializing $Q(a)$ values to high values can encourage initial exploration. 
	- When $Q(a)$ values are high, all actions appear promising at first, so the agent will try each action to confirm which ones truly have high rewards. 
	- This is sometimes useful to prevent the agent from settling too quickly on suboptimal actions