#AutoML #DeepLearning
## Definition:
- TPE(Tree of Parzen Estimators) is a [[Bayesian Optimization]] method that uses non-parametric models to guide hyperparameter search.
- Normal Gaussian Process (which we use in BO as default) model, $p(y\mid x)$ which means:
	- "Given a configuration $x$, what result $y$ (like loss or accuracy) should I expect?"
- However TPE replaces modeling $p(y \mid x)$ with modeling $p(x \mid y)$ and $p(y)$ so it asks:
	- "Given that I want a good result $y$, what configurations $x$ tend to produce that?"
	- Also we can multiply the y here with a prior to get expert knowledge
- We could $x$ here as hyperparameter configuration $\lambda$
- Uses **Kernel Density Estimation (KDE)** instead of Gaussian Processes.
- Splits past observations into:
	- $l(x \mid y \leq \gamma)$: density of configurations with **good** (low) objective values.
	- $g(x \mid y > \gamma)$: density of configurations with **bad** (high) objective values.
	- By default $\gamma$ is set to 15% quantile of the observations
		- The performance depend on setting this $\gamma$
	- So we take best 15% as best in $l$ and rest in $g$
- Chooses the next configuration $x$ by maximizing the ratio:
  $$
  x^{\text{new}} = \arg\max_x \frac{l(x)}{g(x)}
  $$
- This focuses sampling on regions more likely to produce good results.
- Also this is equivalent to optimizing standard expected improvement in Bayesian optimization
## Advantages & Disadvantages:

| Advantages                                                                                       | Disadvantages                                                    |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| More efficient than Grid or Random Search: $O(N \cdot d)$                                        | Fitting the KDE models can be computationally expensive          |
| Handles complex, high-dimensional,  categorical, discrete, and conditional hyperparameter spaces | Less sample-efficient compared to Gaussian Process-based methods |
| KDE makes it flexible and less sensitive to individual data points                               | Performance bound to choosing good $\gamma$                      |
| Naturally parallelizable                                                                         |                                                                  |
| Adapts to observed performance for better exploration and exploitation                           |                                                                  |


