#DeepLearning 
## Definition:
 - Way of measuring [[Uncertainty in Deep Learning]]
 - Alternative method (non-bayesian method) compared to [[Markov Chain Monte Carlo (MCMC)]] and [[Variational Inference]]
 - PFNs incorporates prior information directly into the learning process by using simulated or precomputed distributions.
 - PFNs are designed to make predictions using knowledge they have learned from a general prior during their training phase.
 - PFNs are trained on a prior over datasets
 - PFNs predict the posterior predictive distribution.
 - Performance depend on how good we chose our prior. 
## Process:
- In prior-fitted networks, we will directly approximate $p(y_{\text{test}} \mid x_{\text{test}}, \mathcal{D}_{\text{train}})$.
- We will assume that we can sample datasets $\mathcal{D}^{(i)} \sim p(\mathcal{D})$.
- We will draw many datasets $\mathcal{D}^{(i)}$ and split each into $\mathcal{D}^{(i)}_{\text{train}}$ and $\mathcal{D}^{(i)}_{\text{test}} = \{x^{(i)}_{\text{test}}, y^{(i)}_{\text{test}}\}$.
- We will then learn a model that predicts $y^{(i)}_{\text{test}}$ from $\langle x^{(i)}_{\text{test}}, \mathcal{D}^{(i)}_{\text{train}} \rangle$.
- This model has then learned to predict $p(y_{\text{test}} \mid x_{\text{test}}, \mathcal{D})$ in a single forward pass.
![[PFN_process.png]]
![[PFN_process_detailed.png]]
- The model we use for PFNs, which learns what datasets typically are expected to look like, is: **Permutation-Invariant Transformer**
	- It is similar to traditional [[Transformers]], but **we do not use positional embeddings** since the model must remain **permutation-invariant** to the order of the training dataset $\mathcal{D}_{\text{train}}$. 
  - We do not want the model to learn correlations between outputs because:
    - In many tasks, individual outputs (e.g., predictions for test points) should be conditionally independent given the input data.
    - This independence helps maintain robustness when generalizing to unseen datasets.

## Advantages and Disadvantages:
| **Advantages**                             | **Disadvantages**                                    |
| ------------------------------------------ | ---------------------------------------------------- |
| Fast inference with a single forward pass. | Limited to tasks aligned with the prior.             |
| No need for task-specific retraining.      | Cannot explicitly quantify uncertainty.              |
| Encodes prior knowledge effectively.       | Sensitive to poorly chosen priors.                   |
| Handles small datasets well.               | Requires large computational effort for pretraining. |
| Generalizes across tasks efficiently.      | Struggles with tasks outside prior scope.            |
