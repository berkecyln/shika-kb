#ReinforcementLearning 
## Definition
- Monte Carlo (MC) prediction is a method used in [[Reinforcement Learning]] to estimate the value function of a policy based on sampled episodes. 
- It is part of the broader [[Monte Carlo Methods]], which rely on averaging sample returns to compute value estimates without requiring model. (model-free)
- **Goal:**
	- Estimate the **state-value function** $V_\pi$ for a given policy $\pi$, defined as:
		$$
	v_\pi = \mathbb{E}_\pi[G_t | S_t = s]
	$$
	- where  $G_t$ is the return -> total discounted reward:
		$$
	G_t = R_{t+1}+ \gamma R_{t+2} + \dots + \gamma^{T-1}R_{T}
	$$
	- where $\gamma \in [0,1]$ discount factor
- The main Idea is we try to estimate $V_\pi$ from experience by average the returns observed after visits to that state.
- As we see in the first formula MC policy prediction uses the empirical mean return instead of expected return. 
	- **Empirical Return:** Calculated based on actual rewards obtained during an episode.
	- **Expected Return ($v_\pi(s)$ or $q_\pi(s,a)$):** Theoretically expected return, computed as the average return over all possible trajectories starting from a state (or state-action pair), assuming the agent follows a policy $\pi$.
## First-Visit vs. Every-Visit MC
- Monte Carlo prediction can update value estimates using either **first-visit** or **every-visit** sampling.
- **First-Visit Monte Carlo**:
    - Only the first occurrence of a state $s$ in an episode is considered.
    - For each state $s$, update $V(s)$ based on the return observed on its **first visit** in the episode.
    - Unbiassed but it require a bookkeeping to see weather a state is visited before.
- **Every-Visit Monte Carlo**:
    - Every occurrence of a state $s$ in an episode is considered.
    - For each state $s$, update $V(s)$ based on all returns observed for $s$ in the episode.
    - Visiting single state several time creates a bias but it does not require a bookkeeping.
## Incremental Monte Carlo Prediction
- Instead of storing all returns and calculating the average explicitly, we can use an **incremental formula** to update value estimates dynamically:
$$
	V(s)\leftarrow V(s)+ \frac{1}{N(s)} (G_t−V(s))
$$
$$
V(s)\leftarrow V(s)+\alpha(G_t−V(s))
$$
- where:
	- $\alpha$ is a step-size parameter (a small positive number that controls the rate of learning)
		- $\alpha = \frac{1}{N(s)} \rightarrow$ step visitation counter.
		- Small $\alpha$: Updates are slower, but estimates are more stable.
	    - Large $\alpha$: Updates are faster, but estimates may oscillate or become unstable.
	- $G_t$ is the empirical return observed for the state $s$.
- This approach avoids the need to store all returns and is computationally efficient.
## Algorithm:
```psuedo
First-visit MC prediction, for estimating V ≈ vπ

Input: a policy π to be evaluated

Initialize:
    V(s) ∈ ℝ, arbitrarily, for all s ∈ S
    Returns(s) ← an empty list, for all s ∈ S

Loop forever (for each episode):
    Generate an episode following π: S0, A0, R1, S1, A1, R2, ..., ST-1, AT-1, RT
    G ← 0
    Loop for each step of episode, t = T-1, T-2, ..., 0:
        G ← γG + Rt+1
        Unless St appears in S0, S1, ..., St-1:
            Append G to Returns(St)
        V(St) ← average(Returns(St))
```
