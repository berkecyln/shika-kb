#DeepLearning 
## Definition:
- A **tool** to approximate the posterior $p(\theta | D)$ in [[Bayesian Neural Networks (BNNs)]].
- It is also used in [[Variational Autoencoders (VAEs)]] to appox. posteriors
- It uses full data set during the approximation.
- Instead of directly sampling from the posterior, it replaces the intractable posterior with a simpler, parameterized distribution $q(\theta | \phi)$ and optimizes it using the Evidence Lower Bound (ELBO).
- **Goal:** approximate an intractable posterior distribution $p(\theta \mid D)$ by a simpler distribution $q_\phi(\theta)$
## Process:
- **Approach:** Pick a model family $q_\phi(\theta)$ and optimize it parameters $\phi$ to make $q_\phi(\theta)$ as close as possible to $p(\theta \mid D)$
	- Mainly we try to close gap between chosen distribution and real posterior distribution. 
	- Since $p(\theta \mid D)$ is intractable we cannot compute $KL(q_\phi(\theta) \mid \mid p(\theta\mid D))$.
	- Therefore we will implicitly minimize this [[KL Divergence]] by rewiring it.
	$$
	\begin{aligned}
	KL(q_\phi(\theta) \mid \mid p(\theta \mid D)) &= \int q_\phi(\theta) \log \frac{q_\phi(\theta)}{p(\theta \mid D)} \ d \theta
	\\
	\\
	&= KL(q_\phi(\theta) \mid \mid p(\theta)) - E_{q_\phi(\theta)}(\log p(D \mid \theta))+\log p(D)
	\\
	\\
	KL(q_\phi(\theta) \mid \mid p(\theta \mid D))& + \underbrace{E_{q_\phi(\theta)}(\log p(D \mid \theta))-KL(q_\phi(\theta) \mid \mid p(\theta))}_{ELBO} = \log p(D)
	\end{aligned}
	$$
	- In order to minimize $KL(q_\phi(\theta) \mid \mid p(\theta \mid D))$ w.r.t $\theta$, we only need to maximize ELBO (evidence lower bound) since $p(D)$ is constant (i.e it does not depend on $\theta$)
	- ELBO embodies a trade-oﬀ between satisfying the complexity of the data and satisfying the simplicity of the prior:
		- $E_{q_\phi(\theta)}(\log p(D \mid \theta)) \rightarrow$ data likelihood: data dependent (maximize)
		- $KL(q_\phi(\theta) \mid \mid p(\theta)) \rightarrow$ difference from true prior: prior dependent (minimize)
			- behave as a regulariser since it keep the chosen variational distribution close to prior.
		- Since $KL(q_\phi(\theta) \mid \mid p(\theta \mid D)) \geq 0$, ELBO is a lower bound on $\log p(D)$
		- i.e. $KL(q_\phi(\theta) \mid \mid p(\theta)) - E_{q_\phi(\theta)}(\log p(D \mid \theta)) \leq \log p(D)$
	- ELBO is very popular and has wide range of applications but,
		- ELBO requires calculates over whole dataset and the choice of $q_\phi(\theta)$ is important.
##  Advantages and Disadvantages:

| Advantages                      | Disadvantages                    |
| ------------------------------- | -------------------------------- |
| Faster than MCMC for inference. | May miss complex posteriors.     |
| Works well with large datasets. | Limits flexibility.              |
| Avoids sampling noise.          | Can be challenging to implement. |
| Integrates with deep learning.  | Optimization may get stuck.      |
