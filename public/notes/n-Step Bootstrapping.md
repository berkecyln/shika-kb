#ReinforcementLearning 
## Definition:  
- n-step bootstrapping is a combined method in [[Reinforcement Learning]] by using updates based on the cumulative rewards over multiple time steps (n-steps) instead of just one. 
- It combines ideas from:
	- [[Monte Carlo Methods]]:
		- which wait until the end of the episode to update
		- MC-target: $G_t = R_{t+1}+ \gamma R_{t+2} + \dots + \gamma^{T-1}R_{T}$
		- Unbiassed, high variance.
	- [[Temporal Difference Learning|TD Methods]] 
		- which update based on single-step rewards
		- TD-Target: $R_{t+1} + \gamma V(S_{t+1})$ 
		- Biassed, low variance
- **Goal:**
	- Balance the trade-off between bias and variance in value function estimation. 
	- n-step return:
	$$
	G_{t:t+n} = R_{t+1} + \gamma R_{t+2} +\dots +\gamma^{n-1} R_{t+n}+\gamma^n V(S_{t+n})
	$$
	- $n \rightarrow \infty$: Becomes all Monte Carlo -> reduce bias
	- $n \rightarrow 0$: Becomes all TD -> reduce variance
- We roll out and use bootstrapped estimation at n steps away to update the value for step t, aiming to balance bias and variance. If we roll out until the end of the episode (Monte Carlo), we achieve low bias since it relies only on observed rewards, but the variance is high due to the stochastic nature of long trajectories. On the other hand, if we directly predict using the next step (1-step TD prediction), we have low variance but higher bias because it relies heavily on bootstrapped estimates. By choosing an intermediate n-step, we find a "sweet spot" that balances bias and variance effectively.
## Types:
- **n-Step [[TD Prediction]]**:
    - **Objective**: Estimate the state-value function $V_\pi(s)$ for a given policy $\pi$.
    - **Update Rule**: $$V(S_t) \gets V(S_t) + \alpha \left[ G_{t:t+n} - V(S_t) \right]$$
    - where:
        - $G_t^{(n)}$ is the **n-step return**: $G_{t:t+n} = R_{t+1} + \gamma R_{t+2} + \dots + \gamma^{n-1} R_{t+n} + \gamma^n V(S_{t+n})$
        - $V(S_{t+n})$ is the bootstrapped value of the state $S_{t+n}$.
    - **Characteristics**:
        - Combines short-term rewards (via the $n$ rewards) with long-term value (via bootstrapping).
        - Used in **prediction tasks**.
- **n-Step SARSA (On-Policy n-Step TD Control)**:
    - **Objective**: Learn the action-value function $Q_\pi(s, a)$ for a policy $\pi$.
    - **Update Rule**: $$Q_{t+n} (S_t, A_t) \gets Q_{t+n-1}(S_t, A_t) + \alpha \left[ G_{t:t+n} - Q_{t+n-1}(S_t, A_t) \right]$$
    - where:
        - $G_{t:t+n}$ is the n-step return: $G_t^{(n)} = R_{t+1} + \gamma R_{t+2} + \dots + \gamma^{n-1} R_{t+n} + \gamma^n Q_{t+n-1}(S_{t+n}, A_{t+n})$
        - Actions $A_{t+n}$ are selected using the same policy $\pi$ (e.g., $\epsilon$-greedy).
        - $t+n-1 \rightarrow$ current estimation
        - $t+n \rightarrow$ next estimation
    - **Characteristics**:
        - An on-policy control method where actions are selected and evaluated under the same policy.
        - Balances exploration and exploitation.
-  **n-Step Off-Policy Learning**:
    - **Objective**: Learn the action-value function $Q_\pi(s, a)$ for a **target policy** $\pi$ while following a **behavior policy** $b$.
    - **Update Rule** (with importance sampling): $$Q_{t+n} (S_t, A_t) \gets Q_{t+n-1}(S_t, A_t) + \alpha \left[ \rho_{t+1:t+n} \left( G_{t:t+n} - Q_{t+n-1}(S_t, A_t) \right) \right]$$
	- where:
        - $G_{t:t+n}$ is the n-step return: $G_{t:t+n} = R_{t+1} + \gamma R_{t+2} + \dots + \gamma^{n-1} R_{t+n} + \gamma^n Q(S_{t+n}, A_{t+n})$
        - $\rho_{t+1:t+n}$ is the **importance sampling ratio**: $\rho_{t+1:t+n} = \prod_{k=t}^{t+n-1} \frac{\pi(A_k \mid S_k)}{b(A_k \mid S_k)}$
	- Importance sampling ratio $\rho_{t+1:t+n}$ is applied only to the observed rewards portion ($R_{t+1}$ to $R_{t+n}$) of the n-step return because these rewards come from the behavior policy b and need correction to reflect the target policy $\pi$. The bootstrapped value $(Q(S_{t+n}, A_{t+n}))$ already uses the target policy directly, so no importance sampling is needed for this part.
    - **Characteristics**:
        - Useful for learning an optimal policy (target) while following a different behavior policy.
        - Requires importance sampling to correct for discrepancies between the target and behavior policies.
## Comparison:

|**Aspect**|**n-Step TD Prediction**|**n-Step SARSA**|**n-Step Off-Policy Learning**|
|---|---|---|---|
|**Objective**|Predict state values $V(s)$|Control action values $Q(s, a)$|Control action values $Q(s, a)$ for a target policy $\pi$|
|**Policy Type**|Evaluation only|On-policy control|Off-policy control|
|**Return**|$G_t^{(n)}$|$G_t^{(n)}$ (bootstrapped on-policy)|$G_t^{(n)}$ (bootstrapped off-policy)|
|**Importance Sampling**|Not required|Not required|Required to account for behavior-target policy mismatch|
|**Bootstrapping**|Uses $V(S_{t+n})$|Uses $Q(S_{t+n}, A_{t+n})$|Uses $Q(S_{t+n}, A_{t+n})$|

## Advantages and Disadvantages:
- **Aaadvantages:**
	- **Flexibility**: Can balance bias and variance by choosing $n$.
	- **Generalization**: Extends both Monte Carlo and TD methods.
	- **Improved Stability**: Intermediate values of $n$ can lead to better stability than purely one-step or full-episode updates.
- **Disadvantages**
	- **Choice of $n$**: Requires careful tuning to balance bias-variance tradeoff.
	- **Off-Policy Correction**: Importance sampling in off-policy learning can lead to high variance, especially for large $n$.