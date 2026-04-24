#AutoML #DeepLearning 
## Definition
- **Multi-fidelity optimization** speeds up [[Black-box Search]] in [[Hyperparameter Optimization (HPO)]].
- It evaluates configurations on **cheaper approximations** of the full expensive training process.
    - **Examples**: smaller datasets, fewer epochs, smaller images, shallower networks.
- **Goal**:
    - **Exploit cheap evaluations** to afford trying **more configurations**.
    - **Eliminate** poor configurations early.
    - **Allocate** more resources to promising ones.
- Performance with **small budgets** (low fidelity) must **predict** performance with **large budgets** (high fidelity).
- **Possible Resources (Fidelities)**:
    - Dataset subset size
    - Runtime / Number of epochs / Iterations
    - Image resolution (in object recognition)
    - Neural network depth/width
    - Number of trees (in random forests)
    - Number of features
    - Number of cross-validation folds
## Methods
#### Successive Halving
- Iteratively allocates resources to a set of configurations.
- **Poor performers** are eliminated early.
- **Promising configurations** receive more resources.
- Efficient way to **narrow down** the best options with **limited budget**.
#### Hyperband
- Extends Successive Halving by **randomly exploring** different resource budgets.
- Hyparband has performance guarantees, while Succesive Halving not.
- **Balances**:
    - **Exploration** (trying many configurations with little resource).
    - **Exploitation** (giving more resource to promising ones).
- **Pros**:
    - Strong **anytime performance** (finds good models fast).
    - Good **scalability**.
    - High **robustness**.
    - Strong **computational efficiency**.
    - Effective use of **parallel resources**.
- **Con**:
    - Final performance may not strongly improve over random search if resources are very large.
- Example of Hyperband in 4 different iterations:  
![[Hyperband.png|600]]
#### BOHB (Bayesian Optimization Hyperband)
- Combines the strengths of **Hyperband** and **[[Bayesian Optimization]]**.
- Uses a **Bayesian surrogate model** to guide the selection of configurations.
- **Fixes** Hyperband’s weak final performance problem.
- **Efficient** and **adaptive** over time.
- BOHB reduce redundant computation in HPO when we use epochs as fidelity.
- **Step-by-Step Process**:
    1. **Sample** new configurations using Bayesian Optimization (not random).
    2. **Run** configurations with small budgets (low fidelity).
    3. **Promote** the best ones to larger budgets, like Successive Halving.
    4. **Update** the surrogate model with new results.
    5. **Repeat** to refine search over time.
#### Entropy Search for Multi-Fidelity Optimization
- **Background**:
    - In normal [[Bayesian Optimization]], **Entropy Search** chooses the next hyperparameter by **maximizing information gain** about the best configuration.
- **Key Concepts**:
    - Define $p_{\text{min}}$, the distribution of where the true best $\lambda^*$ could be.
    - **Entropy Search** minimizes the uncertainty (entropy) about $\lambda^*$
- **Acquisition Function** for Entropy Search: $$u_{ES}(\lambda) := \mathcal{H}[p_{\text{min}}(\cdot | D)] - \mathbb{E}_{p(\hat{c}|\lambda,D)}[\mathcal{H}[p_{\text{min}}(\cdot | D \cup \{(\lambda, \hat{c})\})]]$$
    - Choose $\lambda$ that reduces the entropy the most after evaluation.
- **Multi-fidelity extension**:
    - Select not just the configuration $\lambda$, but also the **fidelity level** z (resource budget).
    - New acquisition function: $$u_{ES}(\lambda, z) := \mathbb{E}_{p(\hat{c} | \lambda, z, D)} \left[ \frac{\mathcal{H}[p_{\text{min}}(\cdot | D)] - \mathcal{H}[p_{\text{min}}(\cdot | D \cup \{(\lambda, z, \hat{c})\})]}{c(\lambda, z)} \right]$$
	- $c(\lambda, z)$ = cost of evaluating $\lambda$ at fidelity $z$.
    - **Idea**: Get **maximum information per unit cost**.
- **Advantages**:
    - Very **conceptually beautiful**.
    - Achieved **1000x speedups** on some benchmarks (e.g., SVM on MNIST).
- **Disadvantages**:
	- **Scalability of Gaussian Processes (GPs)** is limited (hard for large-scale problems).
    - GP-based methods have **limited applicability** on very large datasets.
- **Example Algorithm**:
    - **FABOLAS**: Fast Bayesian Optimization on Large Datasets (an application of entropy search with multi-fidelity).