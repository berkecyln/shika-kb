#AutoML #DeepLearning #MachineLearning 
### Definition:
- A **surrogate model** $\Psi(\lambda)$ approximates the true objective function $f(\lambda, D)$ and is used to reduce the number of expensive evaluations.
- Used in [[Bayesian Optimization]]
- Built using the evaluation history ($\mathcal{H}$):
	- $\mathcal{H}$ is simply the **list of all inputs tried and their outputs**, up to iteration $N$
  $$
  \mathcal{H} = \{ (\lambda_1, f(\lambda_1, D)), \dots, (\lambda_N, f(\lambda_N, D)) \}
  $$
- Trained by minimizing the prediction error and a regularization term:
  $$
  \arg \min_\theta \sum_{n=1}^N \mathcal{L}_\Psi(\Psi(\lambda_n; \theta), f(\lambda_n, D)) + \mathcal{R}(\theta)
  $$
- After training, $\Psi(\lambda)$ is used by [[Acquisition Function]] to guide the selection of new configurations.
- **Types of Surrogate Models**:
	- [[Prior-Fitted Networks (PFNs)]]
	- [[Bayesian Neural Networks (BNNs)]]
	- [[Support Vector Machines]]
	- XGBoost
	- Deep Neural Networks
	- Gaussian Process
## Types of Surrogate Models:

### Gaussian Processes (GP)
- Defines a distribution over functions: $\Psi(\lambda) \sim \mathcal{GP}(\mu(\lambda), k(\lambda, \lambda'))$
- **Covariance Function (RBF Kernel):**
  $$
  k(\lambda, \lambda') = \exp\left( -\frac{\|\lambda - \lambda'\|^2}{2\sigma^2} \right)
  $$
- **Posterior Predictions:**
	- Predicted mean: $\mu(\Psi(\lambda)) = k_\ast^T K^{-1} f(\lambda)$
	- Predicted variance: $\sigma^2(\Psi(\lambda)) = k_{\ast \ast} - k_\ast K^{-1} k_\ast^T$
- **Usage:**
	- Provides uncertainty estimates for $\lambda$.
	- Enables exploration via acquisition functions like UCB, EI, PI.
- **Advantages & Disadvantages:**

| Advantages                                        | Disadvantages                                                                               |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Smooth and reliable uncertainty estimates         | Sensitive to the choice of kernel                                                           |
| High sample efficiency (needs fewer evaluations)  | Expensive: cost grows cubically with data size                                              |
| Can include expert knowledge via kernel functions | Struggles with high-dimensional input spaces                                                |
|                                                   | Hard to use in discrete or conditional search spaces                                        |
|                                                   | Sensitive to its own hyperparameters (MCMC can be used and perform better but it is costly) |
### Random Forests:
- A collection of randomized regression trees trained on bootstrapped data.
- Good for high-dimensional or categorical spaces.
- Uncertainty emerge from variability introduced by bootstrapping and randomization across trees.
- **Training:**
	- Fit a set of randomized regression trees.
	- Randomization via:
		- Bootstrapped sampling of data.
		- Random choice of split variables and split points.
	- Each tree gives a different explanation of the data (variation).
- **Prediction:**
	- Predict using each tree individually.
	- Final prediction is the average of all tree outputs.
	- Uncertainty is estimated using the empirical variance across tree predictions.
- **Advantages & Disadvantages:**

| Advantages                                                                 | Disadvantages                                                       |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Cheap to train                                                             | Poor uncertainty estimates                                          |
| Scales well with number of observations $n$: $O(n \log n)$ for fitting     | Poor extrapolation (predictions tend to be flat outside data range) |
| Fast prediction: $O(\log n)$                                               | Cannot easily include expert priors                                 |
| Scales well with number of dimensions                                      |                                                                     |
| Supports parallel training                                                 |                                                                     |
| Handles conditional, categorical, continuous, and discrete parameters well |                                                                     |
| Robust to its own hyperparameters                                          |                                                                     |
### [[Bayesian Neural Networks (BNNs)]]
- Neural networks with probabilistic weights.
- Can model complex, non-smooth functions.
- Provide uncertainty but are harder to train and calibrate.
- **Advantages & Disadvantages:**

| Advantages                                                   | Disadvantages                                           |
| ------------------------------------------------------------ | ------------------------------------------------------- |
| Scales linearly with number of observations                  | Need more data than Gaussian Process                    |
| Nice and Smooth uncertainty estimation                       | Uncertainty estimates often worst than Gaussian Process |
| Flexible, handle categorical, continuous and discrete spaces | Many meta-design decisions                              |
|                                                              | No roboust off-the-shelf implementation                 |

