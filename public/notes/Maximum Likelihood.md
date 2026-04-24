## Definition: 
- MLE = Maximum Likelihood Estimation
- MLE is a method for estimating the parameters of a probabilistic model by maximizing the likelihood function, which represents the probability of observing the data given certain parameters.
- Used to optimize [[Backward Propagation]] step in [[Neural Networks]]
## Formula:
For:
- dataset $X = \{x_1, x_2, \dots, x_n\}$ 
- parameterized probability distribution $p(x | \theta)$
The likelihood $L(\theta)$ is:
$$
L(\theta) = \prod_{i=1}^{n} p(x_i | \theta)
$$
MLE aims to maximize $L(\theta)$ or, equivalently, the log-likelihood:
$$
\log L(\theta) = \sum_{i=1}^{n} \log p(x_i | \theta)
$$

