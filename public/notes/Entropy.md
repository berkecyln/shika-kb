#MachineLearning 
## Definition:
- Entropy is a measure of uncertainty or randomness in a probability distribution.
- It quantifies the average amount of information needed to describe the outcome of a random variable.
- Used in classification tasks to measure impurity or disorder in a dataset.
- Higher entropy means greater uncertainty -> more disorder or randomness
- Lower entropy means less uncertainty -> more certainty or purity in the distribution
- Commonly used in classification to evaluate splits in [[Decision Trees]].
## Formula:
The formula for entropy $H(p)$ of a probability distribution $p$ is:
$$
H(p) = -\sum_x p(x) \log p(x)
$$
where:
- $p(x)$ is the probability of a specific outcome $x$,
- $H(p)$ represents the average uncertainty or information content in the distribution.

