#ReinforcementLearning 
## Definition
- SARSA (State-Action-Reward-State-Action) is an **on-policy [[TD Control]] algorithm** used to learn the action-value function $Q(s, a)$ for a given policy. 
- It updates the action-value function based on the current state-action pair $(s, a)$, the reward $R$, the next state-action pair $(s', a')$, and the current policy.
- SARSA is a on policy update algorithm because:
	- Learns the action-value function $Q(s, a)$ for the policy it is following during learning.
	- Updates the $Q(s, a)$ values based on the actual actions taken by the agent.
	- Uses the current policy for both action selection and updates
## Algorithm
- SARSA follows the following update rule:
$$
Q(s, a) \gets Q(s, a) + \alpha \left[R_{t+1} + \gamma Q(s', a') - Q(s, a)\right],
$$
- where:
	- $s, a$: Current state-action pair.
	- $s', a'$: Next state-action pair, chosen using the **same policy** being evaluated
		- thats why SARSA is **on-policy**
	- $\alpha$: Learning rate ($0 < \alpha \leq 1$).
	- $\gamma$: Discount factor ($0 \leq \gamma \leq 1$).
	- $R_{t+1}$: Reward received after taking action $a$ in state $s$.

- **SARSA (On-policy TD control) for estimating $Q \approx q_*$***
``` psuedo
Algorithm parameters: step size α∈(0,1], small ϵ>0
Initialize Q(s,a), for all s∈S+, a∈A(s), arbitrarily except that Q(terminal,⋅)=0

Loop for each episode: 
	Initialize S
	Choose A from S using a policy derived from Q (e.g., ϵ-greedy)
	Loop for each step of episode:
	    Take action A, observe R, S'
	    Choose A' from S' using a policy derived from Q (e.g., ϵ-greedy)
	    Q(S,A) ← Q(S,A) + α[R + γQ(S′,A′) − Q(S,A)]
	    S ← S′
	    A ← A′
	until S is terminal
```
## Expected SARSA:
- Expected SARSA is a hybrid of SARSA (on-policy) and [[Q-Learning]] (off-policy).
- Expected SARSA calculates the expected value of $Q(s', a')$ over all possible actions $a'$, weighted by the probabilities given by the current policy $\pi(a' | s')$: 
		$$
		\mathbb{E}_{a' \sim \pi}[Q(s', a')] = \sum_{a'} \pi(a'|s') Q(s', a')
		$$
	- Expected SARSA averages over all possible actions in $s_{t+1}$​, weighted by the policy $\pi(a | s_{t+1})$.
- Expected value creates smother update unlike the hardmax (fluctuate a lot).
	- Therefore expected SARSA can be seen as generalized version of Q-Learning.
	-  If $\pi$ is greedy Expected SARSA becomes Q-Learning
- The update rule is: 
		$$
		Q(s, a) \gets Q(s, a) + \alpha \left[R_{t+1} + \gamma \mathbb{E}_{a' \sim \pi}[Q(s', a')] - Q(s, a) \right]
		$$
	- $R_{t+1}$: Reward after taking action $a$ in state $s$. 
	- $Q(s, a)$: Current action-value estimate. 
	- $\alpha$: Learning rate. 
	- $\gamma$: Discount factor. 
	- $\mathbb{E}_{a' \sim \pi}[Q(s', a')]$: Expected value under the policy.
## Advantages & Disadvantages:
- **Advantages:**
	- **Exploration-Sensitive**:
		- Because SARSA updates values based on the actions taken by the current policy, it accounts for the actual exploratory behavior of the agent.
	- **Safer in Risky Environments**:
		- In environments where certain actions might lead to catastrophic outcomes, SARSA’s updates are constrained by the policy, reducing the likelihood of choosing harmful actions.
- **Disadvantages**
	- **Policy Dependence**:
		- SARSA is tied to the behavior policy being followed, which can lead to slower convergence compared to off-policy methods like Q-Learning.
	- **Suboptimal Updates**:
		- Because it updates based on the current policy (and not the optimal policy), SARSA may converge to a suboptimal policy if the exploration strategy is insufficient.
## Applications
- **Robotics**:
	- Learning policies for safe navigation while considering exploration behavior.
- **Games**:
	- Scenarios where safe exploration and gradual improvement are critical.
- **Dynamic Systems**:
	- Tasks where following the current policy helps avoid catastrophic failures.
