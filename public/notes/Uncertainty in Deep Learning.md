#DeepLearning 
## Defintion:
- Uncertainty in [[Deep Learning]] refers to the model's lack of confidence in its predictions or its inability to provide precise estimates due to variability or unknown factors in the data or the model itself. 
- Understanding and quantifying uncertainty is critical in areas where decision-making involves significant consequences, such as healthcare, autonomous systems, or financial predictions.
- **Importance of Understanding Uncertainty**
	- Essential to asses risk in high-stakes environments (e.g., medical diagnosis, self-driving cars).
	- Helps identify when a model is operating outside its training domain.
	- Pinpoints areas where additional data collection or model refinement is needed.
	- Ensures that decisions are made with a clear understanding of confidence levels.
- Decision theory = probability theory + utility theory.
- Standart neural nets do output a probability distribution. (softmax)
	- But this probability is often not reliable, because softmax provides only a point estimate, with no representation of epistemic uncertainty. 
	- Therefore it can even assign high probabilities to correct predictions.
## Types of Uncertainty:
- **Aleatoric Uncertainty** (Data Uncertainty)
	- Arises from inherent noise or randomness in the data.
	- Cannot be reduced by collecting more data.
- **Epistemic Uncertainty** (Model Uncertainty)
    - Due to limited knowledge about the model or the data used for training.
    - Can be reduced by collecting more data or using a better model.
- We can express uncertainty about different quantities:
	- Uncertainty about **true state** of the world -> epistemic
	- Uncertainty about what we will measure -> epistemic + aleatoric
## Measuring Uncertainty
- Deep learning models can estimate uncertainty using various methods:
	- Bayesian Neural Networks
	- Prior Fitted Networks
	- Ensembling Methods
	- Parametric Output Distributions
- **[[Bayesian Neural Networks (BNNs)]]** 
    - Introduce probabilistic parameters to estimate distributions over weights.
    - Capture epistemic uncertainty by sampling from these distributions.
    - To estimate posterior [[Variational Inference]] or [[Markov Chain Monte Carlo (MCMC)]] is used
- **[[Prior-Fitted Networks (PFNs)]]**:
    - Learn to approximate predictive distributions directly.
    - Efficient alternative to old posterior estimation methods like MCMC or Variational Inference.
- **Empirical Uncertainty Estimates via Ensembling**:
	- Try to measure empirical uncertainty (model disagreement)
	- Construct an ensemble of M neural networks on the training data
		- Some poplular methods:
			- **MC-DropOut**
				- Very popular, since training does not change at all
				- To obtain M networks, simply sample M random dropout masks in also test time
				- No overhead at training time; of course, still M-fold cost at test time
			- **[[Markov Chain Monte Carlo (MCMC)]]**
			- **[[Ensemble Methods#Deep Ensemble|Deep Ensemble]]**
				- Only disadvantage: M-fold overhead at training time
			- **[[Ensemble Methods#Snapshot Ensembles|Snapshot Ensembles]]**
				- No overhead at training time; of course, still M-fold cost at test time
			- **Hyperdeep Ensembles**
			- **Neural Ensemble Search**
				- Different architectures often yield very different predictions
	- For each test data point x, predict with each of the M networks
		- Let $f_i(x)$ denote the output of the i-th network.
	- Combine outputs of the M networks to obtain probabilistic predictions:
		- **For classification**: Average probabilistic (softmax) outputs:
	     $$f(x) = \frac{1}{M} \sum_{i=1}^M f_i(x)$$
		- **For regression**: Compute empirical mean and variance across the point predictions $f_i(x)$:
	     $$\mu_x = \frac{1}{M} \sum_{i=1}^M f_i(x)$$
	     $$\sigma_x^2 = \frac{1}{M} \sum_{i=1}^M \left(f_i(x) - \mu_x\right)^2$$
	
	    - **Advantage**: Effective for capturing both **epistemic uncertainty** (disagreement among models) and **aleatoric uncertainty** (noise in data).
- **Predictive Uncertainty Estimates via Parametric Output Distributions**:
	- Mainly used for regression tasks.
	- Learns how _inherently noisy_ the output is (aleatoric uncertainty).
	- We can train a network (with weights $\theta$) to output the parameters $w$ of a parametric model $p(y \mid x, w)$:
		- Most common: Gaussian $\mathcal{N}(\mu, \sigma^2)$ (where $w$ parameterizes $\mu$ and $\sigma^2$).
		- For robustness: Rather have the network output $\mu$ and $\log(\sigma^2)$.
	- Simply maximize the log-likelihood with respect to network weights $\theta$:**
  $$\log p(\mathcal{D} \mid \theta) = \frac{1}{N} \sum_{i=1}^N \log p(y_i \mid w(x_i, \theta))$$
	- The predictive distribution for an input $x$ is then defined as:**
  $$p(y \mid x, \theta) \equiv p(y \mid w(x, \theta))$$
- **Combining Predictive and Empirical Uncertainty Estimates**
	- This captures _both_ model and data uncertainty.
	- We can combine predictive uncertainties with ensembling
	- Each network i with weights $\theta_i$ predicts a probability distribution
	$$
	p(y \mid x, \theta_i) \equiv p(y \mid w(x,\theta_i))
	$$

	- with mean $\mu_{x,i}$and variance $\sigma^2_{x,i}$

- We can combine these predictions in a mixture distribution
	- Intuitively, we need to combine the uncertainty of each network and the disagreement between networks
	- We use the law of total variance to compute the mean $\mu_x$ and variance $\sigma^2_x$ of the mixture distribution as:
	$$
	\mu_x =\frac{1}{M} \sum^M_{i=1} \mu_{x,i} \quad \quad \sigma^2_x =\frac{1}{M} \sum^M_{i=1} (\mu_{x,i} -\mu_x)^2 + \sigma^2_{x,i}
	$$
	- Application: optical flow (thus the name FlowNet)
	- ![[flownet.png]]