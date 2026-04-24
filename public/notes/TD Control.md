#ReinforcementLearning 
## Definition: 
- TD Control is optimization method in [[Temporal Difference Learning]] for policies.
- While [[TD Prediction]] focuses on evaluating a given policy by estimating its value function $V(s)$ or $Q(s, a)$
- **TD Control** aims to find the **optimal policy** that maximizes the expected cumulative reward.
- The main idea is to combine **TD Learning** (bootstrapping updates) with a  [[Policy Iteration#Policy Improvement]] strategy, iteratively improving the policy until it converges to the optimal policy.
## Process:
- **Action-Value Function**:
    - The action-value function Q(s, a) is used instead of the state-value function V(s).
    - Q(s, a) estimates the expected return of taking action $a$ in state $s$, followed by the current policy.
- **Policy Iteration**: 
	- Same idea in policy iteration evaluate and improve.
- **Online and Model-Free**:
    - TD Control updates the policy incrementally, after each step.
    - Does not require knowledge of the environment's transition dynamics.
- This policy improvment strategy can be changed based on the used algortihm.
- Most used algorithm for TD contorl is:
	- [[SARSA]]: 
		- **On-policy** TD control algorithm, meaning it learns the action-value function Q(s,a) for the **current policy**.
	- [[Q-Learning]]:
		- **Off-policy** TD control algorithm, meaning it learns the **optimal action-value function** regardless of the policy being followed.
	- [[SARSA#Expected SARSA]]:
		-  Hybrid between SARSA and Q-Learning
### **On-Policy vs. Off-Policy TD Control**

| **Aspect**      | **On-Policy (SARSA)**                                                         | **Off-Policy (Q-Learning)**                                          |
| --------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Policy**      | Learns the action-value function for the current policy.                      | Learns the optimal action-value function directly.                   |
| **Exploration** | Balances exploration and exploitation by updating based on the chosen action. | Explores but updates based on the greedy action ($Q\max_a Q$).       |
| **Stability**   | More stable, but may converge slower.                                         | Converges faster but can be less stable due to reliance on $\max_a$. |
