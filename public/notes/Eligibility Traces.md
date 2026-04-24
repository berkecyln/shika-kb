#ReinforcementLearning 
## Definition:
- Eligibility traces are a mechanism in [[Reinforcement Learning]] that assigns credit to past states and actions proportionally to how recently they were visited. 
- They provide a way to efficiently and online way to implement [[λ-Return]]
- **Goal:** 
	- To propagate updates backward in time to states and actions that influenced the current state, enabling faster credit assignment and improving learning efficiency.
- **Formula:** An eligibility trace $z_t(s)$ for a state s at time t is defined as: $$z_t(s) = \gamma \lambda z_{t-1}(s) + \nabla \hat{v}(S_t,\textbf{w}_t)$$
- where:
	- $\gamma$: Discount factor.
	- $\lambda$: Trace decay parameter ($\lambda \in [0, 1]$).
	- $\nabla \hat{v}(S_t, \textbf{w}_t)$: ensures trace is updated based on the influence of the $S_t$​ on the value function
- **How It Works:**
	- Each time a state s is visited, its trace is incremented.
	- Over time, the trace decays for states that are no longer visited, controlled by $\lambda$.
## Algorithms:
### TD(λ) with Eligibility Traces
- TD(λ) updates the weight vector on **every step** of an episode rather than at the end.
- **TD Error**: $$\delta_t = R_{t+1} + \gamma \hat{v}(S_{t+1}, \mathbf{w}_t) - \hat{v}(S_t, \mathbf{w}_t)$$
- **Weight Update**: $$\mathbf{w}_{t+1} = \mathbf{w}_t + \alpha \delta_t \mathbf{z}_t$$
- **Eligibility Trace Update**: $$\mathbf{z}_t = \gamma \lambda \mathbf{z}_{t-1} + \nabla \hat{v}(S_t, \mathbf{w}_t)$$
	- Starts with $\mathbf{z}_{t-1} = 0$.
	- Gradually decays with the trace decay parameter $\lambda$.
```Psuedo
Input: 
  Policy π to be evaluated
  A differentiable function for value approximation: v̂(S, w)
  Algorithm parameters: step size α > 0, trace decay rate λ ∈ [0, 1]
  Initialize value-function weights w arbitrarily (e.g., w = 0)
  Initialize eligibility trace vector z = 0

Loop for each episode:
  Initialize state S
  z ← 0
  Loop for each step of the episode:
    Take action A ∼ π(S) (e.g., ε-greedy)
    Observe reward R and next state S'
    z ← γλz + ∇v̂(S, w)              // Update eligibility trace
    δ ← R + γ v̂(S', w) - v̂(S, w)   // Compute TD error
    w ← w + αδz                   // Update weights
    S ← S'                       // Move to the next state
  Until S is terminal
```
### SARSA(λ) with Eligibility Traces
- Extends eligibility traces to **action-value functions**.
- The [[n-Step Bootstrapping]] changes to:
	$$
	G_{t:t+n} = R_{t+1} + \gamma R_{t+2} +\dots +\gamma^{n-1} R_{t+n}+\gamma^n \hat{q}(S_{t+n},A_{t+n},\mathbf{w}_{t+n-1})
	$$
- **TD Error**: $$\delta_t = R_{t+1} + \gamma \hat{q}(S_{t+1},A_{t+1}, \mathbf{w}_t) - \hat{q}(S_t,A_t, \mathbf{w}_t)$$
- **Eligibility Trace Update**: $$\mathbf{z}_t = \gamma \lambda \mathbf{z}_{t-1} + \nabla \hat{q}(S_t,A_t, \mathbf{w}_t)$$
	- Starts with $\mathbf{z}_{-1} = 0$.
	- Gradually decays with the trace decay parameter $\lambda$.
- **Weight Update**: $$\mathbf{w}_{t+1} = \mathbf{w}_t + \alpha \delta_t \mathbf{z}_t$$

