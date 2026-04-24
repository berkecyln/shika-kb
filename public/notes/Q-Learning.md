#ReinforcementLearning 
## Definition
- **Q-Learning** is an **off-policy [[TD Control]] algorithm** used to learn the optimal action-value function $Q^*(s, a)$, independent of the agent's behavior policy.
- It updates the action-value function based on the current state-action pair $(s, a)$, the reward $R$, and the **optimal action** in the next state $(s', a^*)$.
- Q-Learning is an off-policy update algorithm because:
	- Learns action-value function $Q(s, a)$ assuming agent always takes best action ($\max_a Q(s, a)$) in the next state.
	- Updates the $Q(s, a)$ values based on the **optimal action**, not the action actually taken by the policy.
	- Does not depend on the agent’s current behavior for updates.
- The usage of $\max_a Q(s_{t+1}, a)$ can overestimate the values even when they are inaccurate, since $Q(s_{t+1}, a)$ is not perfect. 
	- This leads to **Overestimation Bias**.
	$$
	\max_a Q(s', a) = \overbrace{Q(s',  \underbrace{\arg\max_a Q(s', a)}_{\text{values comes from Q}})}^{\text{values comes from Q}}
	$$
	- These overestimated values compound over time, resulting in higher and inaccurate estimates of action values.
	- To solve this problem, we can use [[Double Q-Learning]], which decorrelates Q-values from each other.
## Algorithm
- Q-Learning follows the following update rule:
$$
Q(s, a) \gets Q(s, a) + \alpha \left[R_{t+1} + \gamma \max_a Q(s', a) - Q(s, a)\right],
$$
- where:
	- $s, a$: Current state-action pair.
	- $s'$: Next state.
	- $a^* = \arg\max_a Q(s', a)$: The action that maximizes the $Q$-value in the next state.
		- This makes Q-Learning **off-policy**.
	- $\alpha$: Learning rate ($0 < \alpha \leq 1$).
	- $\gamma$: Discount factor ($0 \leq \gamma \leq 1$).
	- $R_{t+1}$: Reward received after taking action $a$ in state $s$.

- **Q-Learning (Off-policy TD control) for estimating $Q \approx q_*$:**
``` psuedo
Algorithm parameters: step size α ∈ (0, 1], small ϵ > 0
Initialize Q(s, a), for all s ∈ S+, a ∈ A(s), arbitrarily except that Q(terminal, ⋅) = 0

Loop for each episode: 
	Initialize S
	Loop for each step of episode:
	    Choose A from S using a policy derived from Q (e.g., ϵ-greedy)
	    Take action A, observe R, S'
	    Q(S, A) ← Q(S, A) + α [R + γ max_a Q(S', a) − Q(S, A)]
	    S ← S'
	until S is terminal
````
## Advantages & Disadvantages:
- **Advantages:**
    - **Optimal Policy Learning**:
        - Q-Learning directly learns the optimal action-value function $Q^*(s, a)$, leading to faster convergence to the best policy.
    - **Exploration-Insensitive**:
        - Updates are based on the best possible action ($\max_a Q$) rather than the action actually taken, making it more robust to exploratory behavior.
- **Disadvantages:**
    - **High Variance**:
        - Taking the $\max_a Q(s', a)$ during updates can lead to overestimation of Q-values, resulting in high variance and instability.
    - **Less Safe**:
        - Since Q-Learning assumes optimal actions, it might ignore potential risks associated with exploratory actions in dangerous environments.
## Applications
- **Games**:
    - Learning optimal strategies for games like chess, backgammon, and Atari, where the goal is to maximize rewards.
- **Robotics**:
    - Control tasks where the agent must learn an optimal policy for navigating or manipulating objects.
- **Recommendation Systems**:
    - Optimizing recommendations by learning policies that maximize user engagement or revenue.
- **Finance**:
    - Learning trading strategies to maximize returns in financial markets.