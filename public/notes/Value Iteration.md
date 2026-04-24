#ReinforcementLearning 
## Definition
- Value iteration is an algorithm used to compute the **optimal value function** $v^*(s)$ and derive the **optimal policy** $\pi^*$ for a [[Markov Decision Problem]] (MDP).
- It combines elements of **policy evaluation** and **policy improvement** in a single step of [[Policy Iteration]], eliminating the need for multiple sweeps of policy evaluation.

## Process:
- Instead of fully evaluating the policy at each iteration, it updates the value function by applying the [[Bellman Equation#Bellman Optimality Equations|Bellman Optimality Equations]] directly:
  $$
  v_{k+1}(s) = \max_a \sum_{s', r} p(s', r | s, a) \left[ r + \gamma v_k(s') \right]
  $$
- The update computes the maximum expected cumulative reward across all actions $a$ for each state $s$.
## Algorithm:
```Psuedo
Algorithm parameter: 
    - θ: A small threshold > 0, determining accuracy of estimation

Initialize:
    - V(s) arbitrarily for all s ∈ S+, except V(terminal) = 0

Loop:
    Δ ← 0
    For each state s ∈ S:
        v ← V(s)
        V(s) ← max_a Σ_{s', r} p(s', r | s, a) [r + γV(s')]
        Δ ← max(Δ, |v - V(s)|)
    Until Δ < θ

Output:
    A deterministic policy π ≈ π*, such that:
    π(s) = argmax_a Σ_{s', r} p(s', r | s, a) [r + γV(s')]

```

