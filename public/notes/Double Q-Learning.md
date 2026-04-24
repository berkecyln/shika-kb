#ReinforcementLearning 
## Definition
- **Double Q-Learning** is a modification of [[Q-Learning]] designed to reduce **overestimation bias**.
- In standard Q-Learning, the $\max_a Q(s_{t+1}, a)$ operator selects the highest estimated $Q$-value for the next state. However, this can lead to overestimation when the $Q$-values are noisy or inaccurate.
- **Double Q-Learning** solves this by maintaining two separate $Q$-value functions ($Q_1$ and $Q_2$) and decoupling **action selection** from **action evaluation**.
## Algorithm
- In Double Q-Learning, two $Q$-value functions ($Q_1$ and $Q_2$) are maintained and updated alternately. 
- Each function is used for a separate purpose:
	- One function selects the best action ($\arg\max$).
	- The other function evaluates the selected action.
- The two $Q$-value functions alternate their roles during updates.
- **Update Rules**
	- For $Q_1$:$$
			   Q_1(s, a) \gets Q_1(s, a) + \alpha \left[R_{t+1} + \gamma Q_2(s', \arg\max_a Q_1(s', a)) - Q_1(s, a)\right]
			   $$
		- The action is chosen using $Q_1$, and its value is evaluated using $Q_2$.
	- For $Q_2$:$$
			   Q_2(s, a) \gets Q_2(s, a) + \alpha \left[R_{t+1} + \gamma Q_1(s', \arg\max_a Q_2(s', a)) - Q_2(s, a)\right]
			   $$
		- The action is chosen using $Q_2$, and its value is evaluated using $Q_1$.
- **Double Q-Learning, for estimating $Q_1 \approx Q_2 \approx q$**
```psuedo
Algorithm paramters: step size α ∈ (0,1], small ϵ > 0
Initialize Q1(s,a) and Q2(s,a), for all s ∈ S+, a ∈ A(s), s.t. Q(terminal, ⋅) = 0

Loop for each episode:
    Initialize S
    Loop for each step of the episode:
        Choose A from S using a policy derived from Q1 + Q2 (e.g., ϵ-greedy)
        Take action A, observe R and S'
        With 0.5 probability:
            Update Q1:
                Q1(S, A) ← Q1(S, A) + α [R + γ Q2(S', argmax_a Q1(S', a)) − Q1(S, A)]
		else:
            Update Q2:
                Q2(S, A) ← Q2(S, A) + α [R + γ Q1(S', argmax_a Q2(S', a)) − Q2(S, A)]
        S ← S'
    until S is terminal
````
## Advantages & Disadvantages
![[Attachments/double_q_learning_vs_q_learning.png]]
- **Advantages:**
    - **Reduced Overestimation Bias**: 
	    - By decoupling action selection and evaluation, Double Q-Learning provides more accurate Q-value estimates.
    - **Improved Stability**: 
	    - Reduces noise and variance in updates, leading to more stable learning.
    - **Better Policy Quality**: 
	    - Learns more reliable policies by avoiding optimistic estimates.
- **Disadvantages:**
    - **Increased Complexity**:
	    - Maintaining and updating two Q-value functions doubles computational and memory requirements.
## Applications
- **Games**:
    - Environments with high stochasticity, such as board games or video games, where overestimation can degrade performance.
- **Robotics**:
    - Navigation and control tasks where stability in learning is critical.
- **Dynamic Environments**:
    - Scenarios where the environment is noisy, and overestimation can lead to suboptimal decision-making.