#ReinforcementLearning 
## Definition
- **Prioritized Sweeping** is an enhanced planning method used in [[Dyna]] that focuses computational resources on the **most important state-action pairs**.
- It prioritizes updates for transitions that have the **largest [[Temporal Difference Learning|TD]] error**, ensuring that impactful changes in the value function are propagated quickly.
- By "working backward" from states whose values have changed significantly, Prioritized Sweeping accelerates the convergence of the value function and policy.
## Algorithm:
- **Real Experience**:
	- After observing a real transition ($S, A, R, S'$), calculate its **priority** based on the temporal difference (TD) error:
     $$
     P = |R + \gamma \max_a Q(S', a) - Q(S, A)|.
     $$
	- Transitions with larger $P$ values are **more impactful** and should be prioritized for updates.
- **Priority Queue**:
	- A **priority queue** is used to store and process state-action pairs based on their TD error. 
	- The pair with the highest priority is updated first.
- **Backward Propagation**:
	- Once a state-action pair is updated, predecessors($\bar{S}, \bar{A}$) of that state are identified, and their priorities are recalculated and added to the queue if they exceed a threshold.
		- Imagine you have the following transitions stored in the model:
			- $Model(S_1, A_1) = (R_1, S_2)$
			- $Model(S_3, A_2) = (R_2, S_2)$
		- If $S = S_2$​, the predecessors are:
			- $(\bar{S} = S_1, \bar{A} = A_1)$
			- $(\bar{S} = S_3, \bar{A} = A_2)$
- **Efficient Planning**:
	- During the planning step, instead of sampling transitions randomly, prioritized sweeping focuses updates on transitions with the highest priority.
### **Steps**
-  Initialize $Q(s, a)$, $Model(s, a)$, and the priority queue $PQQueue$.
- For each real transition ($S, A, R, S'$):
	- Update the model with $(S, A) \to (R, S')$.
	- Compute the TD error:
     $$
     P = |R + \gamma \max_a Q(S', a) - Q(S, A)|.
     $$
	- Add the state-action pair $(S, A)$ to the priority queue if $P > \theta$ (a threshold).
- **Planning Steps**:
	- While the priority queue is not empty:
		 - Pop the highest-priority state-action pair $(S, A)$.
		 - Simulate the transition using the model to get $R$ and $S'$.
		 - Update $Q(S, A)$ using:
       $$
       Q(S, A) \gets Q(S, A) + \alpha \left[R + \gamma \max_a Q(S', a) - Q(S, A)\right].
       $$
		- For each predecessor $(\bar{S}, \bar{A})$ of $S$:
			- Recalculate its TD error:
         $$
         P_{\text{prev}} = |R_{\text{prev}} + \gamma \max_a Q(S, a) - Q(\bar{S}, \bar{A})|.
         $$
		- Add $(\bar{S}, \bar{A})$ to the queue if $P_{\text{prev}} > \theta$.
- **Pseudo code of Prioritized sweeping for a deterministic environment**
```plaintext
Initialize Q(s,a), Model(s,a), and PQQueue to empty

Loop forever:
    (a) S ← current (nonterminal) state
    (b) A ← policy(S, Q)
    (c) Take action A; observe resultant reward R, and state S'
    (d) Model(S, A) ← R, S'
    (e) P ← |R + γ max_a Q(S', a) − Q(S, A)|
    (f) If P > θ, then insert (S, A) into PQQueue with priority P

    Loop repeat n times, while PQQueue is not empty:
        S, A ← first(PQueue)
        R, S' ← Model(S, A)
        Q(S, A) ← Q(S, A) + α [R + γ max_a Q(S', a) − Q(S, A)]
        
        Loop for all Sₚ, Aₚ predicted to lead to S:
            Rₚ ← predicted reward for Sₚ, Aₚ
            Pₚ ← |Rₚ + γ max_a Q(S, a) − Q(Sₚ, Aₚ)|
            If Pₚ > θ, then insert (Sₚ, Aₚ) into PQQueue with priority Pₚ
````
## Advantages & Disadvantages
- **Advantages**
	- **Focused Updates**:
	    - Prioritizes updates for transitions that matter most, reducing wasted computation.
	- **Faster Convergence**:
	    - Important changes to the value function propagate quickly through the state space.
	- **Efficient Planning**:
	    - Uses a priority queue to manage updates, ensuring computational resources are used effectively.
- **Disadvantages**
	- **Increased Complexity**:
	    - Managing the priority queue and tracking predecessors adds overhead.
	- **Requires Predecessor Information**:
	    - The algorithm relies on identifying which state-action pairs lead to a given state, which may not always be straightforward.
## Applications
- **Robotics**:
    - Efficiently learning control policies in large, dynamic environments.
- **Games**:
    - Quickly propagating critical updates in strategic game-playing scenarios.
- **Dynamic Systems**:
    - Handling environments with sparse rewards or changes in dynamics.