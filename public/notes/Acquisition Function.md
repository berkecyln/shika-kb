#AutoML #DeepLearning #MachineLearning 
## Definition:
- The acquisition function $u(\lambda, \Psi(\lambda))$ decides where to query next by balancing exploration and exploitation.
	- Exploration $\rightarrow$ searching less-visited regions
	- Exploitation $\rightarrow$ searching near high-performing regions
- A new hyperparameter configuration $\lambda^{\text{new}}$ is suggested by: $\lambda^{\text{new}} = \arg \max_{\lambda \in \Lambda} u(\lambda, \Psi(\lambda))$
- Used in [[Bayesian Optimization]]
## Acquisition Function Methods:
- All acquisition functions below are unified under the general form $u$, which is used to select the next configuration:$$\lambda^{\text{new}} = \arg \max_{\lambda \in \Lambda} u(\lambda, \Psi(\lambda))$$
### Probability of Improvement (PI):
- **Definition:** Measures the probability that a candidate point will outperform the current best.
- Existence of improvement-based search
- Require incumbent (current best)
- Works by computing the chance that $c(\lambda)$ is better than the best seen value $f^{min}$ (incumbent).
	- Cheap to compute and intuitive.
	- Favors exploitation if uncertainty is low.
- Formula:
  $$
  PI(\lambda) = \Phi\left(\frac{f^{min} - \mu(\Psi(\lambda)) -\xi}{\sigma(\Psi(\lambda))}\right)
  $$
	- $\Phi$ is the standard normal CDF
	- $\xi$ is optional exploration parameter  (explore if it is bigger than $\xi$)
### Expected Improvement (EI)
- **Definition:** Measures the expected gain from evaluating a candidate point over the current best.
- Magnitude of  improvement-based search
- Require incumbent (current best)
- Balances exploration (via $\sigma$) and exploitation (via $\mu$).
	- Encourages points with high uncertainty or promising predictions.
	- Uses the improvement margin: $\max(0, f^{min}-\mu(\Psi(\lambda)))$
- Compute standardized improvement:
    $$
    Z(\lambda) = \frac{f^{min}- \mu(\Psi(\lambda))}{\sigma(\Psi(\lambda))}
    $$
- EI favors:
	- **Exploration** if $\sigma(\Psi(\lambda))$ is large (large std).
	- **Exploitation** if $\mu(\Psi(\lambda))$ is much smaller than $f^{min}$ (small mean).
- Final formula:
	$$
	  EI(\lambda) = 
	  \begin{cases} 
	  \sigma(\Psi(\lambda)) \cdot \left[ Z(\lambda) \Phi(Z(\lambda)) + \phi(Z(\lambda)) \right], & \text{if } \sigma(\Psi(\lambda)) > 0 \\
	  0, & \text{otherwise} 
	  \end{cases}
	  $$
	- $\Phi$ is the CDF, $\phi$ is the PDF of the standard normal distribution.

### Lower/Upper Confidence Bounds (LCB/UCB)
- **Definition:** Quantifies uncertainty by combining predicted mean and standard deviation.
- Both are simple, fast, and tunable via a confidence parameter $\beta$.
- Performance bound search
- **Lower Confidence Bound (LCB):**
	- Used for minimizing the objective function.
	- Encourages **exploration** by penalizing low uncertainty.
	- Formula:
    $$
    \text{LCB}(\lambda) = \mu(\Psi(\lambda)) - \beta \sigma(\Psi(\lambda))
    $$
- **Upper Confidence Bound (UCB):**
	- Used for maximizing the objective function.
	- Encourages **exploitation** by favoring high predicted values.
	- Formula:
	$$
    \text{UCB}(\lambda) = \mu(\Psi(\lambda)) + \beta \sigma(\Psi(\lambda))
    $$

### Thompson Sampling (TS):
- **Definition:** Randomly samples a function from the surrogate's posterior and picks the best point under that sample.
- Model based search
- Simple, parallelizable, and good for balancing exploration and exploitation over time.
	- Injects natural randomness into the search process.
- Encourages exploration through posterior sampling rather than fixed acquisition.
### Knowledge Gradient (KG):
- **Definition:** Measures the expected value of information gained by evaluating a candidate.
$$
KG(\lambda) = \text{const} - \mathbb{E}_{\tilde{c} \sim \hat{c}(\Psi(\lambda))} \left[ \min_{\lambda' \in \Lambda} \mu^{(t+1)}\left(\Psi(\lambda') \mid \mathcal{D}^{(t)} \cup \{(\lambda, \tilde{c})\} \right) \right]
$$
- Considers how the evaluation will affect future decisions.
	- One-step lookahead strategy.
	- Often **more accurate**, but computationally **expensive**.
- Suitable for expensive objective functions and limited evaluation budgets.
### Entropy Search:
- **Definition:** Reduces uncertainty about the location of the global optimum.
$$
ES(\lambda) = \text{const} - \mathbb{E}_{\tilde{c} \sim \hat{c}(\Psi(\lambda))} \left[ \mathbb{H}[p(\lambda^* \mid \mathcal{D}^{(t)} \cup \{(\lambda, \tilde{c})\})] \right]
$$
- Focuses on learning **where** the minimum is rather than just improving the value.
	- One-step lookahead strategy.
	- Optimizes information gain (entropy reduction).
- Computationally **expensive** and often used in high-stakes tuning tasks.
- **Extensions:**
	- Predictive Entropy Search
	- Max-Value Entropy Search
	- Joint Entropy Search
