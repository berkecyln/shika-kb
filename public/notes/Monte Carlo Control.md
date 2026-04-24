#ReinforcementLearning 
## Definition
- Monte Carlo (MC) prediction is a method used in [[Reinforcement Learning]]
- It is part of the broader [[Monte Carlo Methods]], which rely on averaging sample returns to compute value estimates without requiring model. (model-free)
- Monte Carlo (MC) Control extends [[Monte Carlo Prediction]] by finding an **optimal policy** $\pi^*$ that maximizes the expected return.
- It uses sampled episodes to estimate the action-value function $q_\pi(s, a)$, and improves the policy iteratively based on these estimates.
- **Goal:**
    - Find the optimal policy $\pi^*$, which maximizes the return for all states:
		$$
		\pi^*(s) = \arg\max_a q_*(s, a),
		$$
     -  where $q_*(s, a)$ is the optimal action-value function:
	$$
	q_*(s, a) = \mathbb{E}[G_t \mid S_t = s, A_t = a, \pi^*].
	$$
- We have to make sure that each state-action pair is visited a sufficient (infinite) number of times.
	- One simple method: $\text{soft }\epsilon - \text{greedy}$ 
	- All actions have non-zero probability
	- With probability $\epsilon$ choose a random action, with probability $1-\epsilon$ take the greedy action
		$$ 
		\pi(a|s) = \begin{cases} \frac{\epsilon}{|A|} + 1 - \epsilon & \text{if } a = \arg\max_{a' \in \mathcal{A}} Q(s, a') \\ \frac{\epsilon}{|A|} & \text{otherwise} \end{cases} 
		$$
		- The term $\frac{\epsilon}{|A|}$ represents the probability of selecting any action uniformly at random. 
		- Here, $|A|$ denotes the total number of actions available in the action space.
	 - This policy balances exploration  and exploitation  by tuning the value of $\epsilon$.
		 - As $\epsilon \to 0$, the policy becomes greedy (pure exploitation).
		 - As $\epsilon \to 1$, the policy becomes purely random (pure exploration).
## Algorithm (with on-policy learning):
``` psuedo
# On-policy First-Visit Monte Carlo Control (for ε-soft policies)

Algorithm parameter: small ε > 0

Initialize: π ← an arbitrary ε-soft policy 
Q(s, a) ∈ ℝ arbitrarily, for all s ∈ 𝒮, a ∈ 𝒜(s) 
Returns(s, a) ← empty list, for all s ∈ 𝒮, a ∈ 𝒜(s)

Repeat forever (for each episode): 
	Generate an episode following π: S₀, A₀, R₁, S₁, A₁, R₂, ..., Sₜ₋₁, Aₜ₋₁, Rₜ 
	G ← 0 
	Loop for each step of episode, t = T-1, T-2, ..., 0: 
		G ← G + Rₜ₊₁ 
		Unless the pair (Sₜ, Aₜ) appears in S₀, A₀, ..., Sₜ₋₁, Aₜ₋₁:
			Append G to Returns(Sₜ, Aₜ) 
			Q(Sₜ, Aₜ) ← average(Returns(Sₜ, Aₜ)) 
			A* ← argmaxₐ Q(Sₜ, a)                       (with ties broken arbitrarily) 
			For all a ∈ 𝒜(Sₜ): 
				π(a|Sₜ) ← 1 - ε + ε / |𝒜(Sₜ)| if a = A* 
				π(a|Sₜ) ← ε / |𝒜(Sₜ)| otherwise 

```
## Algorithm (with [[Off-Policy Learning]]):
- The key difference is: 
	- The behavior policy $(b)$ is used to generate episodes, while the target policy $(\pi)$ is learned and improved iteratively. 
	- Importance weighting is used to adjust for the difference between the behavior and target policies.
``` psuedo
# Off-policy Monte Carlo Control

Initialize, for all s ∈ S, a ∈ A(s):
Q(s, a) ← arbitrary (e.g., 0) 
C(s, a) ← 0 (cumulative sum of returns) 
π(s) ← argmax_a Q(s, a)                                   (ties broken consistently)

Loop forever (for each episode): 
	b ← any soft policy (exploratory behavior policy) 
	Generate an episode using b: S₀, A₀, R₁, S₁, A₁, R₂, ..., Sₜ₋₁, Aₜ₋₁, Rₜ 
	G ← 0 (initialize return) 
	W ← 1 (initialize importance sampling weight)
	Loop for each step of the episode, t = T-1, T-2, ..., 0:
	    G ← G + Rₜ₊₁
	    C(Sₜ, Aₜ) ← C(Sₜ, Aₜ) + W
	    Q(Sₜ, Aₜ) ← Q(Sₜ, Aₜ) + (W / C(Sₜ, Aₜ)) * [G - Q(Sₜ, Aₜ)]
	    π(Sₜ) ← argmax_a Q(Sₜ, a)                          (ties broken consistently)
	    If Aₜ ≠ π(Sₜ), then exit inner loop (proceed to next episode)
	    W ← W * (1 / b(Aₜ | Sₜ))
```
