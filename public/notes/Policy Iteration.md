#ReinforcementLearning 
## Definition:
- Policy Iteration algorithm is a [[Reinforcement Learning]] algorithm that used [[Bellman Equation]].
- Policy Iteration is a method used to find the optimal policy and optimal value function for a given [[Markov Decision Problem]] (MDP). 
- It alternates between two main steps: 
	- **Policy Evaluation** and **Policy Improvement**, iterating until the policy converges to the optimal solution.
	- The two steps are repeated iteratively until the policy converges, meaning it stops changing.
	- At this point, 
		- The policy $\pi$ is optimal ($\pi = \pi^*$)
		- The value function $v_\pi(s)$ is the optimal value function $v_*(s)$.
- Guarantees convergence to the **optimal policy**.
- Often converges in a small number of iterations (due to the monotonic improvement of the policy).
- The value function and policy improve at each step, leading to progressively better solutions.
			$$
		\huge \pi_0 \xrightarrow{E} v_{\pi_0} \xrightarrow{I} \pi_1 \xrightarrow{E} v_{\pi_1} \xrightarrow{I} \pi_2 \xrightarrow{E} \cdots \xrightarrow{I} \pi_* \xrightarrow{E} v_*
		$$
	- $E \rightarrow$ Policy Evaluation
	- $I \rightarrow$ Policy Improvement
## Policy Evaluation
- The goal of policy evaluation is to calculate the **value function** $v_\pi(s)$ for a given policy $\pi$. 
- This represents the **expected cumulative reward** starting from state $s$ and following policy $\pi$.
- It iteratively update the initial approximation $v_0=0$ and converge $v_{k+1}$
	- Using this method since directly solving the equation is infeasible.
- **Formula:**
	- The Bellman equation for policy evaluation is:
	    $$
	v_{k+1}(s) = \sum_a \pi(a | s) \sum_{s'} p(s',r | s, a) \left[ r + \gamma v_k(s') \right]
	$$
- **$v_{k+1}(s)$**: The updated value estimate of state $s$ at the $(k+1)$-th iteration.
	- Represents the expected cumulative reward starting from state $s$ and following policy $\pi$.
- **$\pi(a | s)$**: The probability of taking action $a$ in state $s$ under policy $\pi$.
	- Reflects the agent’s strategy for selecting actions.
- **$p(s',r | s, a)$**: The transition probability of moving to state $s'$ after taking action $a$ in state $s$.
- **$r$**: The immediate reward
- **$\gamma$**: The discount factor ($0 \leq \gamma \leq 1$).
	- Determines the importance of future rewards relative to immediate rewards.
- **$v_k(s')$**: The value of the next state $s'$ at the $k$-th iteration.
	- Represents the agent’s current estimate of the cumulative reward for reaching $s'$ and continuing to follow policy $\pi$.
``` Psuedo
Input: π (policy to be evaluated), θ (small threshold > 0 for accuracy), γ (discount factor)
Initialize V(s) arbitrarily for all s ∈ S, except V(terminal) = 0

Loop:
    Δ ← 0
    For each s ∈ S:
        v ← V(s)
        V(s) ← Σ_a π(a | s) Σ_{s',r} p(s', r | s, a) [r + γV(s')]
        Δ ← max(Δ, |v - V(s)|)
    Until Δ < θ
Return V(s)

```
## Policy Improvement
- The goal is to update the policy $\pi$ to make it greedy with respect to the current value function $v_\pi(s)$
- This ensures policy chooses actions that maximize the expected cumulative reward at each state.
- The updated policy $\pi'(s)$ selects actions that maximize the **Q-value** for state-action pairs.
- **Formula**:
	- The policy improvement formula is:
	    $$
	\pi'(s) = \arg\max_a \sum_{s'} p(s',r | s, a) \left[ r + \gamma v_\pi(s') \right]
	$$
	- **$\pi'(s)$**: The improved policy for state $s$.
	- **$p(s' | s, a)$**: The transition probability of moving to state $s'$ after taking action $a$ in state $s$.
	- **$r$**: The immediate reward 
	- **$\gamma$**: The discount factor ($0 \leq \gamma \leq 1$).
	- **$v_\pi(s')$**: The value of the next state $s'$ under the current policy $\pi$.
- ==Important Reminder:==
	- The inclusion of $v_\pi(s')$ prevent policy becoming short-sided. 
	- It ensures that decisions are optimized for the long-term cumulative reward, making it fundamentally different from shortsighted approaches.
```Psuedo
Input: V(s) (value function from policy evaluation), γ (discount factor)
Output: Updated policy π

policy-stable ← true
For each s ∈ S:
    old-action ← π(s)
    π(s) ← argmax_a Σ_{s',r} p(s', r | s, a) [r + γV(s')]
    If old-action ≠ π(s):
        policy-stable ← false
Return π, policy-stable

```
## Full Algorithm
```Psuedo
Input: θ (small threshold > 0 for accuracy), γ (discount factor)
Output: Optimal value function V(s) and optimal policy π

1. Initialization:
    Initialize V(s) arbitrarily for all s ∈ S
    Initialize π(s) arbitrarily for all s ∈ S

2. Loop:
    Policy Evaluation:
        Δ ← 0
        For each s ∈ S:
            v ← V(s)
            V(s) ← Σ_a π(a | s) Σ_{s',r} p(s', r | s, a) [r + γV(s')]
            Δ ← max(Δ, |v - V(s)|)
        Until Δ < θ

    Policy Improvement:
        policy-stable ← true
        For each s ∈ S:
            old-action ← π(s)
            π(s) ← argmax_a Σ_{s',r} p(s', r | s, a) [r + γV(s')]
            If old-action ≠ π(s):
                policy-stable ← false

    If policy-stable:
        Return V(s), π

```
