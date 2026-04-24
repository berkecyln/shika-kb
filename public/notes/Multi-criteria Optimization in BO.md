#AutoML  
## Definition:
- [[Bayesian Optimization]] is traditionally applied to problems with a **single black-box objective function**. 
- However, many practical problems involve **multiple, conflicting objectives**, requiring an extension to [[Multi-criteria Optimization]].
- The optimization goal becomes:

$$
\min_{\lambda \in \Lambda} c(\lambda) = \min_{\lambda \in \Lambda} \left(c_1(\lambda), c_2(\lambda), \dots, c_m(\lambda)\right)
$$

- Two main strategies are commonly used:
	- **Scalarization**: 
		- Aggregate multiple objectives into a single one using weighted combinations. 
		- This allows direct reuse of standard BO pipelines.
	- **Multi-objective acquisition**: 
		- Design acquisition functions that explicitly model and balance multiple objectives.
## Methods
#### ParEGO (Pareto Efficient Global Optimization):
- ParEGO scalarizes the objectives using a Tchebycheff norm and applies BO as if it were optimizing a single function.
	  $$
	  c(\lambda) = \max_i w_i c_i(\lambda) + \rho \sum_{i=1}^m w_i c_i(\lambda)
	  $$

	- **Weights**: $w = (w_1, ..., w_m)$ are randomly sampled for each iteration, with $w_i \geq 0$ and $\sum w_i = 1$
	- **Exploration Parameter**: $\rho$ is a small constant (e.g., 0.05) to maintain numerical stability and encourage trade-offs.
- **Why Tchebycheff?**:
	- The max term emphasizes the worst-performing objective.
	- The sum term smooths the transition between trade-off regions.
- **Outcome**:
	- Different weights generate different trade-offs.
	- The set of optimized solutions over time approximates the Pareto front.
- **Strengths**:
	- Simple and efficient.
	- No changes needed in the BO algorithm itself.
	- Use **ParEGO** for simple integration with existing BO frameworks and lightweight approximations.
### SMS-EGO (S-Metric Selection-based Efficient Global Optimization)
- SMS-EGO directly targets the improvement of the **hypervolume** dominated by the current Pareto set.
- **Acquisition Function**:
	  $$
	  \max(0, S(\mathcal{P} \cup \{\lambda\}, R) - S(\mathcal{P}, R))
	  $$
	- where $S(\cdot, R)$ is the hypervolume with respect to a reference point $R$.
- **Modeling**:
	- Fit $m$ Gaussian Process models: $\hat{c}_1, \dots, \hat{c}_m$.
	- Use these to calculate **Expected Hypervolume Improvement (EHVI)**.
- **Uncertainty Handling**:
	- Use **lower confidence bounds** $u_{\text{LCB},i}(\lambda)$ for each objective to estimate conservative improvements.
	- Encourages exploration in uncertain, but promising regions.
- **Limitations**:
	- Hypervolume surfaces can have flat regions (plateaus), slowing down optimization.
- **Mitigation**:
	- Apply **adaptive penalties** in dominated regions to reintroduce progress.
- **Strengths**:
	- Directly optimizes for Pareto diversity and spread.
	- More sample-efficient than scalarization-based methods.
	- Use **SMS-EGO** for high-stakes, expensive evaluations where **sample efficiency** and **Pareto front coverage** matter most.
## Summary of Both Methods
- **ParEGO**
	- Uses scalarization (Tchebycheff norm).
	- Compatible with standard BO workflows.
	- Approximates Pareto front through repeated scalarized optimization.
- **SMS-EGO**
	- Uses EHVI and hypervolume contribution.
	- Requires multiple surrogate models and more computation.
	- Provides better diversity and convergence in practice.
