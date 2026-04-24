#ReinforcementLearning 
## Definition
- DDPG is an off-policy, model-free and one of the [[Actor-Critic Methods]] in [[Reinforcement Learning]] algorithms designed for **continuous action spaces**.
- It extends [[Deep Q-Networks (DQN)]] by introducing an actor-critic architecture with deterministic policy gradients.
- Uses target networks and experience replay to stabilize training.
- However, it can be quite unstable and sensitive to its hyperparameters.
## Properties
-  **Experience Replay**
	- Stores past experiences (s,a,r,s′) in a replay buffer.
	- Breaks correlation between consecutive updates, improving sample efficiency.
	- Use experience replay while sampling from replay buffer to improve efficiency.
	- Sample the highest TD error ones rather than randomly.
- **Actor (Policy Network)**:
    - Outputs **continuous actions** given a state:  $$a_t = \mu(s_t, \theta) + \epsilon$$
    - The actor is updated via the **deterministic policy gradient theorem**: $$\nabla_{\theta} J \gets \frac{1}{N} \sum_j \left[ \nabla_a Q(s, a, \mathbf{w}\mid_{a = \mu(s_j)}) \nabla_{\theta} \mu(s_j, \theta) \right]$$
	- Ensures gradient-based learning without relying on a probability distribution over actions.
- **Critic (Q-Network)**:
    - Estimates the **Q-value** of state-action pairs:  $Q(s, a)$
	- Uses the **Bellman equation** for Q-learning: $$y_j = r_j + \gamma Q(s_{j+1}, \mu(s_{j+1},\theta^-),\mathbf{w^-})$$
	- $w^-$ and $\theta^-$ represent fixed target parameters that are not updated via gradient descent in the current training step so to ensure it remains stable during training.
- **Soft Updates on Target Networks**:
	- The parameters of target networks $\mu(\cdot,\theta^-)$(Actor Target) and $Q(\cdot,\cdot,\mathbf{w}^−)$(Critic Target) are then adjusted with a soft update:$$\theta^- \leftarrow \tau \theta + (1 - \tau) \theta^-\quad \& \quad \mathbf{w}^- \leftarrow \tau \mathbf{w} + (1 - \tau) \mathbf{w}^-$$
	- Helps prevent **divergence** and **stabilizes learning**.
## Algorithm
```psuedo
Initialize actor network μθ(s) and critic network Qϕ(s, a)
Initialize target networks μθ−, Qϕ− with θ− ← θ, ϕ− ← ϕ
Initialize replay buffer D

for each episode do:
    Initialize environment and receive state s0
    for each step in the episode do:
        Select action a = μθ(s) + noise for exploration
        Execute action a, observe reward r and next state s'
        Store (s, a, r, s') in replay buffer D

        Sample a minibatch of (s, a, r, s') from replay buffer D
        
        Compute TD target:
            y = r + γ Q(s', μθ−(s'),w-)
        
        Update critic by minimizing:
		    y = TD target
            L(ϕ) = (Qϕ(s, a) - y)^2
        
        Update actor via policy gradient:
            ∇θ J ≈ E[∇a Qϕ(s, a) ∇θ μθ(s)]
        
        Soft update target networks:
            θ− ← τθ + (1 - τ)θ−
            ϕ− ← τϕ + (1 - τ)ϕ−

        Update state s ← s'
```
