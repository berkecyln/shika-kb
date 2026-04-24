#ReinforcementLearning 
## Definition
- **Twin Delayed Deep Deterministic Policy Gradient (TD3)** is an **off-policy, model-free** algorithm under the **[[Actor-Critic Methods]]** in **[[Reinforcement Learning]]** designed for continuous action spaces.
- It improves upon **[[Deep Deterministic Policy Gradient (DDPG)]]** by addressing its instability and overestimation bias.
- Introduces three key modifications: 
	- **Clipped Double Q-learning**:
		-  Uses two Q-networks and takes the minimum Q-value to prevent overestimation.
	- **Delayed Policy Updates**:
		- The actor (policy network) learns from the critic (Q-function).
		- If the critic is inaccurate or unstable, the actor might learn incorrect policies.
		- Frequent updates can cause the policy to exploit bad critic estimates, leading to divergent behavior.
		- Solution: Delay actor updates so that the critic has time to improve.
			- The actor updates less frequently than the critic (e.g., every **d** steps), ensuring a more stable gradient.
			- i.e critic policy updated in every step but actor policy updated in every d steps.
	- **Target Policy Smoothing**:
		- Adds **Gaussian noise**($\mathcal{N}(0,\sigma)$) to actions in the target network: $$y_j = r_j + \gamma \min_{(i \in 1,2)}Q(s_{j+1},\mu(s_{j+1})+clip(\epsilon,-c,c),\mathbf{w}^-)$$
		- The `clip` function limits the noise to a fixed range \[-c,c\].
		- Without clipping, the noise could push the action too far from its original value, leading to unstable training.
		- Clipping ensures that the modified action remains close to the original policy output.
	    - This reduces variance in action selection.
## Properties
- **Experience Replay**
	- Stores past experiences (s,a,r,s′) in a replay buffer.
	- Breaks correlation between consecutive updates and improves sample efficiency.
	- Ensures **more stable training** in **off-policy learning**.
-  **Actor (Policy Network)**
	- Outputs **continuous actions** given a state: $$a_t = \mu(s_t, \theta) + \epsilon$$
	- $\epsilon$ is the **exploration noise** for action exploration.
	- Updated via the **deterministic policy gradient theorem**: $$\nabla_{\theta} J \gets \frac{1}{N} \sum_j \left[ \nabla_a Q(s, a, \mathbf{w}\mid_{a = \mu(s_j)}) \nabla_{\theta} \mu(s_j, \theta) \right]$$
    - Uses the **first Q-network** to compute gradients.
- **Critic (Double Q-Networks)**
	- Uses two Q-functions to reduce overestimation bias
    - Each Q-network estimates the value function:$$ Q_{\phi_1}(s, a), \quad Q_{\phi_2}(s, a)$$
    - The target is computed using the **minimum of the two critics** (Clipped Double Q-learning): 
    $$
    \begin{aligned}
    y_j = r_j + \gamma \min&(Q_{\phi_1^-}(s', a'), Q_{\phi_2^-}(s', a'))
    \\
    \\
     \text{or it can be }&\text{ written as}
    \\
    \\
    y_j = r_j + \gamma \min_{(i \in 1,2)}&Q(s_{j+1},\mu(s_{j+1}),\mathbf{w}^-)
    \end{aligned}
    $$
    - $w^-$ represent fixed parameter which mean they are not used in gradient descent in this step.
    - This prevents **overestimation** in Q-values.
-  **Target Networks (Soft Updates)**
	- The parameters of target networks $\mu(\cdot,\theta^-)$(Actor Target) and $Q(\cdot,\cdot,\mathbf{w}^−)$(Critic Target) are then adjusted with a soft update:$$\theta^- \leftarrow \tau \theta + (1 - \tau) \theta^-\quad \& \quad \mathbf{w}^- \leftarrow \tau \mathbf{w} + (1 - \tau) \mathbf{w}^-$$
	- Helps prevent **divergence** and **stabilizes learning**.
## **Algorithm**

```pseudo
Initialize actor μθ(s), two critics Qϕ1(s, a), Qϕ2(s, a)
Initialize target networks μθ−, Qϕ1−, Qϕ2− with θ− ← θ, ϕ1− ← ϕ1, ϕ2− ← ϕ2
Initialize replay buffer D

for each episode do:
    Initialize environment and receive initial state s0
    for each step in the episode do:
        Select action a = μθ(s) + noise for exploration
        Execute action a, observe reward r and next state s'
        Store (s, a, r, s') in replay buffer D

        Sample a minibatch of (s, a, r, s') from replay buffer D
        
        Compute TD target using Clipped Double Q-learning:
            y = r + γ min(Qϕ1−(s', μθ−(s')), Qϕ2−(s', μθ−(s')))
        
        Update both critics by minimizing:
	        y = TD target
            L(ϕi) = (Qϕi(s, a) - y)^2 for i ∈ {1,2}
        
        if step mod policy_delay == 0:
            Update actor via policy gradient:
                ∇θ J ≈ E[∇a Qϕ1(s, a) ∇θ μθ(s)]
            
            Soft update target networks:
                θ− ← τθ + (1 - τ)θ−
                ϕ1− ← τϕ1 + (1 - τ)ϕ1−
                ϕ2− ← τϕ2 + (1 - τ)ϕ2−

        Update state s ← s'
```
