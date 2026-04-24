#ReinforcementLearning 
## Definition:
 - The **lambda return** in [[Reinforcement Learning]] is a way to combine [[n-Step Bootstrapping|multistep returns]]  into a single return value to update value functions. 
 - It is parameterized by $\lambda \in [0, 1]$, which determines how much weight to give to shorter versus longer returns.
- **Goal:**
	- To create a smooth trade-off between **bias** and **variance** by combining the benefits of both [[Monte Carlo Methods]] (high variance, low bias) and [[Temporal Difference Learning|TD Methods]] (low variance, high bias).
- **Formula** for infinite control tasks: $$G_t^\lambda = (1-\lambda) \sum_{n=1}^{\infty} (\lambda^{n-1} G_{t:t+n})$$
- **Formula** for episodic control tasks: $$G_t^\lambda = (1-\lambda) \sum_{n=1}^{T-t-1} (\lambda^{n-1} G_{t:t+n})+\lambda^{T-t-1}G_t$$

- where:
    - $G_{t:t+n}$: The $n$-step return: $G_{t:t+n} = R_{t+1} + \gamma R_{t+2} +\dots +\gamma^{n-1} R_{t+n}+\gamma^n V(S_{t+n})$
      where:
    - $\lambda$: Weighting parameter ($0 \leq \lambda \leq 1$), which determines:
        - How heavily shorter vs. longer returns are weighted in the $\lambda$-return.
        - $\lambda = 0$: Fully TD (1-step return).
        - $\lambda = 1$: Fully Monte Carlo (complete trajectory return)
- The lambda return aims to strike a balance between:
	- Using **shorter returns** (low variance but high bias) -> using smaller $\lambda$
	- Using **longer returns** (low bias but high variance) -> using larger $\lambda$
	![[lambda_return.png]]
## Algorithm for TD(λ):
- **Offline TD($\lambda$) Update Rule**:
	$$
	V(S_t) \gets V(S_t) + \alpha(G^\lambda_t-V(S_t))
	$$
	- This update method is offline since we need to wait all feature rewards for $G_t^\lambda$​, we combine all possible n-step returns from n=1 to T−t−1, which requires knowing all rewards up to the end of the episode. 
	- Essentially, we are constructing one big “forward‐view” of what happens to the process from $S_t$ until the end of the episode.
		- Then update $V(S_t)$ only **after** you know all these future rewards.
	- But this can be written as online with TD error.
- **Online TD($\lambda$) Update Rule:**
	$$
	V(S_t) \gets V(S_t) + \alpha\sum^\infty_{i=0}\lambda^i \delta_{t+i+1}
	$$
	- where:
		- $\delta_{t+i+1} =R_{t+i+2}+\gamma V(S_{t+i+2})- V(S_{t+i+1}) \rightarrow$ TD error
	- This TD-form expresses the same $\lambda$-return in terms of TD error $\delta_t$, showing that the update can be done iteratively without requiring the entire episode upfront. 
	- Which leads to online TD($\lambda$) and SARSA($\lambda$) with [[Eligibility Traces]] 
		- Eligibility traces act like a short term memory.
## Forward View:
- **Definition**:
	- Calculates $G_t^\lambda$ directly by looking **into the future**.
	- Combines observed rewards and bootstrapped values up to T, (T is the end of the episode)
- **Properties**:
	- Requires the entire episode to compute $G_t^\lambda$​.
	- Similar to MC methods in that it uses complete episode data but with intermediate bootstrapping.
	- Like MC, the forward view accumulates rewards step-by-step but decays their contribution via $\lambda$.
	![[forward_view.png]]
## Backward View:
- **Definition**:
	- Uses [[Eligibility Traces]] to update states backward in time as TD errors ($\delta_t$​) occur.
	- Each state-action pair’s contribution decays as time passes, with their importance determined by $\lambda$.
- **Properties**:
	- Operates incrementally.
	- Doesn’t need the full episode to compute updates, enabling real-time learning (online).
	- As the agent moves forward in time, TD errors propagate backward to update previous states using eligibility traces.
	![[backward_view.png]]

==Note:== Earlier stages have less influence in the backward view (due to eligibility trace decay), while earlier stages have more influence in the forward view (as they contribute more to the cumulative return). These two views are mathematically equivalent in their results but differ in how they distribute credit and compute returns.