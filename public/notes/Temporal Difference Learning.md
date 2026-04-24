#ReinforcementLearning 
## Definition:
- A method to calculate value functions in [[Reinforcement Learning]] via using [[Bellman Equation]] idea.
- Combination of [[Monte Carlo Methods]] and Dynamic Programming([[Policy Iteration]], [[Value Iteration]])
- It is a **model-free** method similar to Monte Carlo Methods.
- To see difference between TD and MC see: [[TD vs MC]]
- Learns from incomplete episodes by [[Ensemble Methods|bootsrapping]]
	- Incomplete means it don't roll out until end of the episode like Monte Carlo but look a finite step ahead.
	- Bootstrapping means we update the estimated based on other estimates without waiting for a final outcome.
- TD try to estimate and optimize the value function of an unknown MDP.
	- Estimate = [[TD Prediction]]
	- Optimize = [[TD Control]]
		- Two most used methods are [[SARSA]] and [[Q-Learning]]
## Simple TP Learning Algorithm $TD(0)$:
$$
V(S_t) \leftarrow V(S_t) + \alpha[R_{t+1}+\gamma V(S_{t+1})- V(S_t)]
$$
- Where:
	- **$V(S_t) \rightarrow$** Current estimate of the **state value function** for state $S_t$.
	- **$R_{t+1} \rightarrow$** **Reward** received after taking action in state $S_t$ and transitioning to the next state $S_{t+1}$.
	- **$\gamma \rightarrow$** The **discount factor**, range between $0 \leq \gamma \leq 1$.
		- Measure of how much the agent values future rewards compared to immediate rewards.
		- $\gamma = 0$: Agent only considers immediate rewards.
		- $\gamma = 1$: Agent considers all future rewards equally.
	- **$V(S_{t+1}) \rightarrow$**: Current estimate of the **state value function** for the next state $S_{t+1}$.
		- Used to bootstrap (i.e., approximate) the value of $S_t$ based on the value of $S_{t+1}$.
	- **$R_{t+1} + \gamma V(S_{t+1}) \rightarrow$** The **target** value for the update (TD Target)
	- $\delta_t = R_{t+1}+\gamma V(S_{t+1})- V(S_t) \rightarrow$ TD error.
		- Measures the difference between the current value estimate ($V(S_t)$) and the more accurate estimate ($R_{t+1} + \gamma V(S_{t+1})$).
- ==Note:== If the value function $V$ remains unchanged during an episode, the overall MC error, can be expressed as the sum of consecutive TD errors across the episode.
## Advantages & Disadvantages:
- **Disadvantages:**
	- **Efficient Updates**:
		- Updates incrementally without waiting for an episode to end.
	- **Real-Time Learning**:
		- Can adapt as new data arrives, suitable for online learning.
	- **Model-Free**:
		- Learns directly from interaction without needing a model of the environment.
- **Advantages:**
	- **Bias**:
		- TD rely on estimates, which may introduce bias compared to Monte Carlo methods.
	- **Exploration**:
		- Requires sufficient exploration of the state space to converge to accurate estimates.


