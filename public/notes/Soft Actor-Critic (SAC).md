#ReinforcementLearning 
## Definition

- **Soft Actor-Critic (SAC)** is an **off-policy, model-free** algorithm under the **[[Actor-Critic Methods]]** in **[[Reinforcement Learning]]** designed for continuous action spaces.
- It introduces **entropy regularization** to encourage exploration, optimizing a trade-off between expected return and entropy, where entropy measures randomness in the policy.
- Maximizes a modified objective to improve exploration and stability during training.
## Properties
- **Entropy-Augmented Objective**:
	- The policy is trained to maximize a trade-oﬀ between expected return and entropy $$\pi_* = \arg\max_{\pi} \mathbb{E}_\pi \left[ \sum_{t=0}^\infty \gamma^t \left( R_{t+1} + \alpha H(\pi(\cdot | S_t)) \right) \right]$$
    - $H(\pi)$ is the entropy term, defined as: $H(P) = \mathbb{E}_{x \sim P}[-\log P(x)]$
    - $\alpha$ is the temperature parameter that controls the trade-off between maximizing return and exploration.
- **Value Functions**:
	- State Value Function: $$v_\pi(s) = \mathbb{E}_\pi \left[ \sum_{t=0}^\infty \gamma^t \left( R_{t+1} + \alpha H(\pi(\cdot | S_t=s_t)) \right) | S_0 = s, A_0 =a \right]$$
	- Action Value Function: $$q_\pi(s, a) = \mathbb{E}_\pi \left[\sum^\infty_{t=0} \gamma^tR_{t+1} + \alpha \sum^\infty_{t=1}\gamma^t  H(\pi(\cdot | S_{t}=s_t))  | S_0 = s, A_0 = a \right]$$
	- Relationship between $v_\pi(s)$ and $q_\pi(s, a)$: $v_\pi(s) = \mathbb{E}_\pi \left[ q_\pi(s, a) \right] + \alpha H(\pi(\cdot | S_t =s))$
-  **Bellman Equation for SAC**
	- The Bellman equation for the Q-value function incorporates entropy: 
	$$
	\begin{aligned}
	q_\pi(s, a) =& \mathbb{E}_\pi \left[ R_{t+1} + \gamma \left( q_\pi(S_{t+1}, A_{t+1}) + \alpha H(\pi(\cdot | S_{t+1})) \right) \right]
	\\
	q_\pi(s, a) =& \mathbb{E}_\pi \left[ R_{t+1} + \gamma v_\pi(s,a)\right]
	\end{aligned}
	
	$$
	- The loss for the Q-network: $$L(w_i, D) = \mathbb{E}_{(s, a, r, s') \sim D} \left[ \left( Q(s, a, w_i) - y(r, s') \right)^2 \right]$$
    - The target: $$y(r, s') = r + \gamma \left( \min_{j \in \{1, 2\}} Q(s', \tilde{a}', w_j^-) - \alpha \log \pi_\theta(\tilde{a}' | s') \right)$$
        - $\tilde{a}' \sim \pi_\theta(\cdot | s')$.
- **Reparameterization Trick**
	- To optimize the policy directly, SAC uses a reparameterization trick for actions: $$\tilde{a}_\theta(s, \xi) = \tanh \left( \mu_\theta(s) + \sigma_\theta(s) \odot \xi \right), \quad \xi \sim \mathcal{N}(0, I)$$
- **Final Policy loss:** $$\max_\theta \mathbb{E}_{s, \xi} \left[ Q^\pi(s, \tilde{a}_\theta(s, \xi)) - \alpha \log \pi_\theta(\tilde{a}_\theta(s, \xi) | s) \right]$$
## Algorithm

```pseudo
Initialize actor policy πθ(s), two critics Qϕ1(s, a), Qϕ2(s, a)
Initialize target networks Qϕ1−, Qϕ2− with soft copies
Initialize replay buffer D

for each episode do:
    Initialize environment and receive initial state s0
    for each step in the episode do:
        Sample action a ∼ πθ(s) using reparameterization
        Execute action a, observe reward r and next state s'
        Store (s, a, r, s') in replay buffer D

        Sample a minibatch of transitions (s, a, r, s') from D

        Compute TD target with entropy:
            y = r + γ (min(Qϕ1−(s', a'), Qϕ2−(s', a')) - α log πθ(a' | s'))
            where a' ∼ πθ(s')

        Update critics:
            L(ϕi) = (Qϕi(s, a) - y)^2 for i ∈ {1, 2}

        Update policy using reparameterization:
            ∇θ J = ∇θ E [Qϕ1(s, a) - α log πθ(a | s)] with a = tanh(μθ(s) + σθ(s) ξ), ξ ∼ N(0, I)

        Soft update target networks:
            ϕi− ← τϕi + (1 - τ)ϕi− for i ∈ {1, 2}

        Update state s ← s'
```
