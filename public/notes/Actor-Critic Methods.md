#ReinforcementLearning 
## Definition:
- Actor-Critic (AC) methods in [[Reinforcement Learning]], combines **[[Policy Gradient Methods|policy-based]] (actor)** and **value-based (critic)** approaches to optimize decision-making in an environment.
 - It introduces two components: 
	 - **Actor**: Optimizes the policy $\pi_\theta$ directly (policy gradient). 
		 - Learned policy
	 - **Critic**: Estimates the value function $V(s)$ or $Q(s, a)$ to provide feedback to the actor. 
		 - Learned value function
 - Since it works like [[Temporal Difference Learning]] it reduces the variance.
 - ==Note:== REINFORCE-with-baseline does not considered as an actor-critic method since we don use any bootstrapping in REINFORCE.
## Process:
 - We replace the full return of REINFORCE ($G_t$) with one step return: 
 - **Critic evaluate TD error:**
 $$
 \delta_t = R_{t+1}+\gamma V(S_{t+1},\mathbf{w})- V(S_t,\mathbf{w}) 
 $$
 - **Actor (Policy)**:
	- Learns to optimize actions based on the TD-error and updates using: $$\theta_{t+1} = \theta_t + \alpha \delta_t \nabla_\theta \log \pi(A_t \mid S_t, \theta_t)$$
- **Critic (Value)**:
	- Evaluates actions using $V(S_t)$ and reduces the TD-error by updating: $$\mathbf{w} \gets \mathbf{w} + \alpha \delta_t \nabla_\mathbf{w} \hat{v}(s, \mathbf{w})$$
## Base Algorithm:
- One-step Actor-Critic (episodic) for estimating π_θ ≈ π*
```Psuedo
	Inputs:
		A differentiable policy parameterization π(a|s, θ)
		A differentiable state-value function parameterization v̂(s, w)
	Parameters: step sizes α^θ > 0, α^w > 0
	Initialize policy parameter θ ∈ R^d and state-value weights w ∈ R^d (e.g., to 0)
	Loop forever (for each episode):
	    Initialize S (starting state of the episode)
	    Loop while S is not terminal:
	        A ~ π(A | S, θ) # Action selection
	        Take action A, observe S', R
	        # Calculate TD error
	        if S' is terminal:
	            δ = R - v̂(S, w)
	        else:
	            δ = R + γ * v̂(S', w) - v̂(S, w)
	        # Update value function weights (Critic update)
	        w ← w + α^w * δ * ∇_w v̂(S, w)
	        # Update policy parameters (Actor update)
	        θ ← θ + α^θ * δ * ∇_θ log π(A | S, θ)
	        # Move to the next state
	        S ← S'
```

## Algorithm Types:
- **Prioritized Experience Replay (PER) in Actor-Critic** ==(This is a technique not algorithm type)==
	- **Problem:** 
		- In many tasks, the number of ”unimportant” samples grows faster than the number of ”interesting” transitions, which guide the agent towards the goal
	- PER is a technique used in **off-policy actor-critic methods** to improve sample efficiency by prioritizing transitions with high learning potential.
	- It measures the importance of transition $(s,a,r,s')$ by magnitude of TD-Error: $$p_i \gets \mid r + \gamma Q(s',a',\mathbf{w}) - Q(s,a, \mathbf{w}) \mid$$
	-  Instead of uniformly sampling from the replay buffer, PER assigns higher probability to transitions with large [[TD Prediction#^635175| TD-Error]]: $$P(i) = \frac{p_i^\alpha}{\sum_kp_i^\alpha}$$
	- Can be implemented efficiently in a priority queue using a binary heap ($O(1)$ sampling, $O(log(n))$ for updating priorities)
	- **How PER is Used in Actor-Critic Methods:**
		- PER ensures that the agent focuses on high-value experiences rather than treating all past transitions equally. This helps overcome the limited exploration in deterministic policies.
		- PER improves **sample efficiency**, allowing the critic to learn from the most informative experiences. This is particularly useful in deep reinforcement learning, where sample complexity is high.
		- PER stabilizes function approximation by revisiting crucial transitions more often. This reduces instability in off-policy learning.
### Deep Deterministic Policy Gradient (DDPG)
-  [[Deep Deterministic Policy Gradient (DDPG)]] is a **off-policy actor-critic** algorithm designed for continuous action spaces (Continuous [[Deep Q-Networks (DQN)|DQN]]).
- It uses a deterministic policy with target networks with soft updates and experience replay to stabilize training. 
### Twin Delayed Deep Deterministic Policy Gradient (TD3)
- [[TD3]] is an off-policy actor-critic algorithm designed for continuous action spaces, improving on DDPG by addressing its instability and overestimation bias.
- Like DDPG, TD3 uses deterministic policy gradients and target networks with soft updates.
- Introduces three key improvements over DDPG: 
	- Twin Q-Networks
	- Delayed Policy Updates
	- Target-Policy Smoothing
### Soft Actor-Critic (SAC):
- [[Soft Actor-Critic (SAC)]] is an off-policy, entropy-regularized actor-critic algorithm designed for continuous action spaces.
- SAC optimizes a trade-off between expected return and exploration by incorporating an entropy term into the objective function.
- It uses stochastic policy gradients, target networks with soft updates, and experience replay for stable and efficient training.
- SAC encourages exploration by maximizing a modified objective that balances the cumulative reward with policy randomness (entropy).
## Comparison Table

| Algorithm | Type | Key Features | Strengths | Weaknesses |
|-----------|------|-------------|-----------|------------|
| **DDPG**  | Off-policy Actor-Critic | Deterministic policy, Target networks | Simple, works in continuous spaces | Overestimation bias, unstable |
| **TD3**   | Off-policy Actor-Critic | Double Q-learning, Delayed updates | Reduces overestimation, stable | Still requires careful tuning |
| **SAC**   | Off-policy Actor-Critic | Entropy regularization, Soft Q-learning | Stable, good exploration, high performance | Slightly more complex |
