#MachineLearning #AutoML #DeepLearning
## Definition:
- Bayesian Optimization, also known as Sequential Model Based Optimization(SMBO) , is a method of [[Hyperparameter Optimization (HPO)]] for expensive [[Black-box Search]] functions.
- It is rooted form Bayes Theorem:
	$$
	p(x\mid y) = \frac{p(y\mid x)\times p(x)}{p(y)} \propto p(y\mid x) \times p(x)
	$$
	- where:
		- $p(x\mid y) =$ Posterior
		- $p(y\mid x) =$ Likelihood
		- $p(x) =$ Prior
		- $p(y) =$ Marginal Likelihood
- Bayesian Optimization applies Bayes’ Theorem to model uncertainty over the objective function $f(x)$ and update this belief with observed data, guiding the search for better solutions.
	$$
	p(f\mid \mathcal{D}) \propto p(\mathcal{D}\mid f) \times p(f)
	$$
	- where:
		- $p(f\mid D)=$ Posterior: Updated belief about the objective function after seeing data
		- $p(D\mid f)=$ Likelihood: How well the function $f$ explains the observed data $\mathcal{D}$
		- $p(f)=$ Prior over functions: Our belief about what objective function could look like before seen any data, it represents entire space of possible objective functions (input f is not $f(x)$)
- Bayesian Optimization has two main part:
	- **[[Surrogate Model]]:** approximate the objective function $f(x)$
	- **[[Acquisition Function]]**: suggest the next best points to evaluate
- Cost of BO primarily comes from **Surrogate fitting** and **Acquisition function optimization**
- General Loop of Bayesian Optimization:
	- Surrogate model $\approx$ learns the objective → Acquisition function $\approx$ decides the next point.
- The bayesian optimization process can be shown like this:![[bayesian_optimization_graph.png]]
- [[Tree of Parzen Estimators (TPE)]] is a variant of Bayesian optimization
	- It models $p(x\mid y)$ and $p(y)$ using kernel density estimators, instead of directly modeling $p(y | x)$ as in traditional Gaussian Process-based approaches
	- Also it uses a **custom acquisition function** based on maximizing a ratio $\frac{l(x)}{g(x)}$​ (where $l$ and $g$ are density models of good vs. bad observations). 
	- This makes TPE  particularly effective for discrete and hierarchical search spaces.
## Process:
- **Goal:** Minimize an expensive, black-box function $c(\pmb{\lambda})$, where $\pmb{\lambda} \in \Lambda$ is a configuration (e.g., hyperparameters).
1. **Initialize**
	- Sample a small number of configurations $\pmb{\lambda}_1, \dots, \pmb{\lambda}_n$ at random.
	- Evaluate the objective function: get $c(\pmb{\lambda}_1), \dots, c(\pmb{\lambda}_n)$.
	- Let $\mathcal{D}_n = \{(\pmb{\lambda}_i, c(\pmb{\lambda}_i))\}_{i=1}^n$.
2. **Fit the [[Surrogate Model]]**
	- Train a probabilistic model (e.g., Gaussian Process, Random Forest, or TPE) on the data $\mathcal{D}_n$.
	- The model estimates both the predicted value $c(\pmb{\lambda})$ and the uncertainty at new inputs.
3. **Define and Optimize the [[Acquisition Function]]**
	- Use the surrogate to construct an acquisition function (e.g., Expected Improvement, UCB).
	- The acquisition function scores each $\pmb{\lambda}$ based on how useful it would be to evaluate.
	- Optimize the acquisition function to select the next configuration:

$$
\pmb{\lambda}_{n+1} = \arg\max_{\pmb{\lambda} \in \Lambda} u(\pmb{\lambda}; \mathcal{D}_n)
$$
4. **Evaluate the Objective Function**
	- Compute the true function value: $c(\pmb{\lambda}_{n+1})$
5. **Update Data**
	- Add the new observation to the dataset:

$$
\mathcal{D}_{n+1} = \mathcal{D}_n \cup \{(\pmb{\lambda}_{n+1}, c(\pmb{\lambda}_{n+1}))\}
$$
6. **Repeat**
	- Go back to Step 2 and repeat until a stopping condition is met  
	
## Algorithm:
- **Bayesian Optimization**:
```psuedo
Input: Initial observation history H, surrogate model Ψ, acquisition function a
Result: Best hyperparameter configuration λ* = argmin_λ f(λ, D)

Initialize:
    H = { (λ₁, f(λ₁, D)), ..., (λₖ, f(λₖ, D)) }

For t = 1 to T do:
    Fit surrogate Ψ to H
    Compute the next configuration:
        λ_new = argmax_λ∈Λ a(λ, Ψ(λ))
    Evaluate:
        f(λ_new, D)
    Update history:
        H = H ∪ { (λ_new, f(λ_new, D)) }
return λ* = argmin_λ f(λ, D)
```
## Advantages & Disadvantages:

| Advantages                              | Disadvantages                                        |
| --------------------------------------- | ---------------------------------------------------- |
| Sample Efficent                         | Overhead because of model training in each iteration |
| Can handle non-convex, noisy objectives | Relies on robust surrogate function                  |
| No need for gradients                   |                                                      |
| Native incorporation of priors          |                                                      |
## Extensions to BO:
- Standard BO works best when we have :
	- Low-dimensional functions
	- Continuous, smooth functions
	- Sequential optimization
- But in most cases we don't satisfy those configurations so we add some extensions to standard BO to make it work in broader settings.
##### Categorical & Conditional Hyperparameters:
- Categorical parameters have:
	- A finite, discrete set of values
	- No natural order (e.g., optimizer ∈ {SGD, Adam, RMSProp})
	- Possibly non-uniform distances between values
- Conditional parameters:
	- Are only relevant when other parameters take specific values
	- Should be ignored when inactive
- **Solutions:**
	- **Random Forests** and **TPE** natively support these structured spaces
	- **One-hot encoding** provides a general workaround
	- **Hamming kernels** can be used with Gaussian Processes
	- **Neural networks** can learn **entity embeddings** for categorical inputs
##### High Dimensions:
- Standard GPs struggle in high-dimensional spaces:
	- Poor fit quality
	- Acquisition function becomes hard to optimize
- **Solutions:**
	- Many problems have **low effective dimensionality** (only a few important dimensions)
	- Use **dimensionality reduction or embeddings** 
	- Fit **additive models** on subsets of dimensions 
	- Use **alternative models** like Random Forests that scale better
##### Parallel Evaluations:
- In practice, we often have multiple CPUs/GPUs to evaluate several points in parallel
- Need to adapt acquisition functions to select **batches** of $q$ points
- **Solutions:**
	- Use **multi-point acquisition functions**, e.g., $q$-EI:
    $$
    q\text{-}EI(\lambda_1, \dots, \lambda_q) = \mathbb{E}\left[ c(\hat{\lambda}^{(t)}) - \min_{i=1,\dots,q} \hat{c}(\lambda_i) \right]
    $$
	- Approximate expensive calculations using **reparameterization** or **fantasy sampling**
##### Optimization with Constraints:
- Real-world problems often include:
	1. **Known constraints**: constraints known in advance (e.g., memory budget)
	2. **Hidden constraints**: failed runs with no output
	3. **Unknown constraints**: constraints that can be observed but are not known in advance
- **Solutions:**
	- Use **Expected Constrained Improvement (ECI)**:
    $$
    ECI(\lambda) = EI(\lambda) \cdot h(\lambda)
    $$
		- where $h(\lambda)$ estimates how likely $\lambda$ satisfies all the constraints
##### Multi-Fidelity BO:
- We want to combine [[Multi-Fidelity Optimization]] with [[Bayesian Optimization]] because evaluating all configurations at full cost is too expensive.
- Instead of modeling only $\hat{c}(\lambda)$, we extend BO to model $\hat{c}(\lambda, z)$, where $z$ represents the fidelity level (e.g., dataset size, number of epochs).
- **Motivation**:
	- Perform most evaluations at low fidelity to save resources.
	- Reserve high-fidelity evaluations only for the most promising configurations.
	- Achieve faster optimization without sacrificing final performance.
- **Goal**:
	- Predict final performance at **maximum fidelity** $z_\ast$ (full data, full epochs) while using cheaper evaluations at lower fidelities.
	- Find:
    $$
    \lambda^\ast = \arg\min_{\lambda \in \Lambda} f(\lambda) \approx \arg\min_{\lambda \in \Lambda} \hat{c}(\lambda, z_\ast)
    $$
- **Important changes**:
	- The surrogate model must **extrapolate** from small to large fidelities.
	- The acquisition function must now **select both**:
	    - Which hyperparameter configuration $\lambda$ to evaluate.
	    - At what fidelity $z$ to evaluate it (considering cost).
##### Multi-objective BO:
- In real-world scenarios, we often want to optimize **multiple objectives** (e.g., accuracy vs. inference time).
- Extensions of BO for such cases include:
	- **ParEGO**: scalarizes the objective using random weights and applies standard BO.
	- **SMS-EGO**: uses ideas from SMS-EMOA to approximate Pareto fronts in BO.
- See [[Multi-criteria Optimization in BO]] for intuition and algorithms.
