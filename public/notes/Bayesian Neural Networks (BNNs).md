#DeepLearning #AutoML 
## Definition:
-  Way of measuring [[Uncertainty in Deep Learning]]
- Instead of learning fixed weights, BNNs learn probability distributions over the weights, allowing the network to express uncertainty about the model parameters and predictions.
- Try to reflect epistemic (model) uncertanity.
- BNNs learn probability distributions over weights by approximating the posterior distribution.
	- Posterior distribution is approximated by two main methods:
		- [[Variational Inference]]:
			- Approximates the posterior $p(\theta | \mathcal{D})$ using a simpler variational distribution $q(\theta)$ by minimizing their divergence: $\text{KL}(q(\theta) \mid \mid p(\theta | \mathcal{D}))$
		- [[Markov Chain Monte Carlo (MCMC)]]:
			- Samples from the posterior using iterative methods like Metropolis-Hastings or Gibbs Sampling.
- There is a slightly less computationally intensive method called Bayesian optimization(BLR).
	- The DNGO model which use Bayesian Linear Regression in their last layer
	- This approach involves applying Bayesian principles only in the output layer, using the representations from the last hidden layer as basis functions $\phi(x)$ of the input x
	
![[NN_vs_BNN.png]]
## Process:
- **Data**: $\mathcal{D} = \{(x_i, y_i)\}_{i=1}^N = (X, y)$
- **Parameters**: $\theta$ (weights of the neural network)
- **Prior**: $p(\theta)$
    - Represents prior beliefs about the model parameters before observing any data.
- **Likelihood**: $p(y \mid X, \theta)$
    - The probability of the data given the model parameters.
- **Posterior**: $p(\theta \mid \mathcal{D}) \equiv p(\theta \mid X, y)$
    - Updated beliefs about $\theta$ after observing data 
    $$
    \mathcal{D}: p(\theta \mid \mathcal{D}) \equiv p(\theta \mid X,y) = \frac{p(y \mid X, \theta) p(\theta)}{p(y \mid X)}
    $$
	- **Frequentist Approach:**
		- **MLE** (maximum likelihood estimation) focuses solely on maximizing the likelihood $p(\mathcal{D} \mid \theta)$ without considering prior beliefs. Therefore it can become likely to overfitting when data is scarce or noisy.
		- **MAP** (maximum a priori) incorporates prior information $p(\theta)$, but it still provides only a **point estimate** of the posterior (i.e., the most probable value of $\theta$).
		- Both of these methods do not add uncertainty to posterior distribution.
	- Problem: $p(y \mid X, \theta)$ is not as simple as in linear models.
		- Its mean is not a linear function of $\theta$ so posterior is not a Gaussian anymore:
		- Thats why we are using [[Variational Inference]] or [[Markov Chain Monte Carlo (MCMC)]]
- **Prediction (Inference)**:
	- Equivalent to averaging predictions from an ensemble of an infinite number of NNs 
		- weighted by the posterior probabilities of $\theta$
    - Normalizing constant in the posterior: $p(y' \mid D,x') = \int p(y' \mid x', \theta) p(\theta \mid D) \, d\theta$