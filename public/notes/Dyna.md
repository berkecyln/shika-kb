#ReinforcementLearning 
## Definition
- **Dyna** is a hybrid approach to [[Reinforcement Learning]] that combines **model-free** and **model-based** methods.
	- It uses **direct interactions** with the environment (like model-free RL)
	- It uses **learned model** of the environment (like model-based RL) to enhance learning.
- The **model-based part** provides **simulated experiences** for efficient exploration and planning.
- The **model-free part** refines the value function through real and imagined transitions, gradually converging to the optimal policy.
- By integrating planning, learning, and acting, Dyna can achieve faster convergence by leveraging both real and simulated experiences.
![[Attachments/Dyna.png]]
## Algorithm:
- **Model-Free Learning**:
	- Dyna uses model-free algorithms such as [[Q-Learning]] or [[SARSA]] to update value functions based on real experiences.
- **Model Building**:
	- From real experiences, Dyna learns a model of the environment $(P(s', r | s, a)$) that predicts:
	     - The next state $s'$,
	     - The reward $r$, given the current state $s$ and action $a$.
- **Planning**:
	- The learned model is used to generate **simulated experiences**. 
	- These simulated experiences are then used to perform additional updates to the value function or policy, accelerating the learning process.
- **Pseudo code of Tabular Dyna-Q** 
```pseudo
Initialize Q(s,a) and Model(s,a) for all s ∈ S and a ∈ A(s)

Loop forever:
    S ← current (non-terminal) state
    A ← ϵ-greedy(S, Q)
    Take action A; observe reward R, and state S'
    Q(S, A) ← Q(S, A) + α [R + γ max_a Q(S', a) − Q(S, A)]
    Model(S, A) ← R, S' (assuming deterministic environment)
    Loop repeat n times:
        S_p, A_p ← random previously observed state-action pair
        R_p, S'_p ← Model(S_p, A_p)
        Q(S_p, A_p) ← Q(S_p, A_p) + α [R_p + γ max_a Q(S'_p, a) − Q(S_p, A_p)]
````
- **Update $Q(s, a)$ with Real Experience**:
	- Use the observed transition to update $Q(S, A)$ using the following rule:$$
	  Q(S, A) \gets Q(S, A) + \alpha \left[R + \gamma \max_a Q(S', a) - Q(S, A)\right].
	  $$
-  **Model Update**:
	- Update the model $Model(S, A)$ with the observed transition:
	- $Model(S, A) \gets (R, S')$.
-  **Planning (Simulated Experiences)**:
	- Repeat $n$ times:
		- Sample a previously observed state-action pair $(S_p, A_p)$ from the model.
			- This sample is chosen randomly so it is actually inefficient.
			- Therefore we are using [[Prioritized Sweeping]]
		- Use the model to simulate the next state $S'_p$ and reward $R_p$: 
			- $S'_p, R_p \gets Model(S_p, A_p)$.
		- Update $Q(S_p, A_p)$ using the simulated transition:$$
		   Q(S_p, A_p) \gets Q(S_p, A_p) + \alpha \left[R_p + \gamma \max_a Q(S'_p, a) - Q(S_p, A_p)\right].
		   $$
## Advantages & Disadvantages
- **Advantages**
	- **Efficiency**:
	    - By using simulated experiences, Dyna reduces the number of real interactions required, making it computationally efficient.
	- **Faster Learning**:
	    - The use of planning steps accelerates the convergence of the value function or policy.
	- **Flexibility**:
	    - Works with various model-free algorithms (e.g., Q-Learning, SARSA).
- **Disadvantages:**
	- **Model Accuracy**:
	    - The performance of Dyna depends heavily on the accuracy of the learned model. 
	    - A poor model can degrade performance.
		- Solution **Dyna-Q+**: Add an exploration bonus for transitions that have not been visited recently.
			- Internal reward function becomes:  $r + k\sqrt{\tau}$
			- Similar to [[Upper Confidence Bound (UCB)]]
		![[Attachments/dyna_Q_plus_vs_dyna_q.png]]
	- **Increased Complexity**:
	    - Maintaining and using a model adds computational and memory overhead.
## Applications
- **Robotics**:
    - Learning control policies with fewer real-world interactions by leveraging simulated experiences.
- **Games**:
    - Faster strategy learning in games with known or learnable transition dynamics.
- **Dynamic Systems**:
    - Systems where environmental interaction is costly, and simulations can reduce resource usage.