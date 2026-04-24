#DeepLearning 
## Definition:
- A learning rate, denoted as $\alpha$, is a hyperparameter that controls the step size at each iteration of the training process. 
- Used in [[Gradient Descent]] which is crucial hyperparameter for [[Backward Propagation]]
- If $\alpha$ is too large, the algorithm may overshoot the optimal position, failing to converge.
- If $\alpha$ is too small, the algorithm may converge very slowly to the optimal position.
- Choosing a constant $\alpha$ is not ideal; instead, the learning rate $\alpha$ should be adjusted as the model progresses through iterations.
## Standard Learning Rate Schedules:
### Linear Decay:
- In linear decay, the learning rate decreases linearly with each iteration up to a specified point $\tau$
- After that point it remains constant
	$$
\alpha_k = (1 - b) \alpha_0 + b \alpha_{\tau}
$$
	- where $b = \frac{k}{\tau}$
![[linear_decay.png|400]]
### Exponential Decay:
- In exponential decay, the learning rate decreases exponentially based on a decay factor $b$:
$$
\alpha_k = b \alpha_{k-1} = b^k \alpha_0
$$
- This approach results in a rapid decrease in learning rate over time.
![[exponantial_decay.png|400]]
### Step Decay:
- In step decay, the learning rate decreases by a fixed multiplicative factor after a certain number of epochs (n) or when no further progress is observed. 
- For example, it may decay by a factor of 10 every n epochs.
![[step_decay.png|400]]
### Cosine Decay:
- Cosine decay gradually reduces the learning rate following a cosine curve:
$$
\alpha_k = \frac{1}{2} \left(1 + \cos\left(\frac{k \pi}{n}\right)\right) \times \alpha_0
$$
	- where $n$ is the total number of epochs planned for the training. 
- This approach allows for a smoother decay with oscillations.
![[cosaine_decay.png|400]]
## Adaptive Learning Rate Schedules:
- These algorithms more advanced they are not solely tune the $\alpha$ but also use [[Gradient Descent]] results to tune $\alpha$ per iteration.
### AdaGrad
- **Overview**: 
	- AdaGrad adapts the learning rate for each parameter by scaling it inversely proportional to the square root of the cumulative gradient sum. 
	- This approach is beneficial for dealing with sparse data as it allows larger updates for infrequent features.
		- Sparse data: Where most of the the values in data close to zero or zero
- **Characteristics**:
	- Initial gradient history has long-term influence, resulting in a progressive decrease in the effective learning rate for each dimension.
	- Effective in cases with sparse data or features, and provides desirable theoretical properties for convex optimization.
- **Limitation**: 
	- In practice, it can cause the learning rate to decrease too quickly, resulting in premature convergence.
- **Pseudocode**:
  ```pseudo
  Initialize r = 0  # Accumulated squared gradient
  for each iteration do
      r ← r + g ⊙ g  # Accumulate squared gradient element-wise
      Δθ ← - (α / √(r + δ)) ⊙ g  # Scale α by root of cumulative squared gradient
      θ ← θ + Δθ  # Update parameters
  end for
  ```
  - Here, $g$ is the gradient, $\alpha$ is the initial learning rate, $\delta$ is a small constant to avoid division by zero, and $\odot$ denotes element-wise multiplication.
### RMSprop
- **Overview**: 
	- RMSprop improves upon AdaGrad by using an exponential moving average of the squared gradients instead of a cumulative sum, which helps prevent the learning rate from decaying too rapidly.
- **Characteristics**:
	- Introduces a new hyperparameter, $\rho$, which controls the rate of "forgetting" the previous gradient history.
	- Effective for deep learning, especially with recurrent neural networks (RNNs).
	- Can be combined with [[Momentum]] to further stabilize updates.
- **Pseudocode**:
  ```pseudo
  Initialize r = 0  # Exponential moving average of squared gradient
  for each iteration do
      r ← ρ * r + (1 - ρ) * g ⊙ g  # Update moving average of squared gradient
      Δθ ← - (α / √(r + δ)) ⊙ g  # Scale α by moving average of squared gradient
      θ ← θ + Δθ  # Update parameters
  end for
  ```
  - Here, $\rho$ is the decay rate (e.g., 0.9), and the rest of the symbols are as defined in AdaGrad.
### Adam
- **Overview**: 
	- Adam (Adaptive Moment Estimation) combines the advantages of both RMSprop and momentum. 
	- It adapts the learning rate based on both the first moment (mean) and second moment (uncentered variance) of the gradients, with bias corrections applied.
- **Characteristics**:
	- Includes bias corrections to adjust for initialization effects in the first few iterations.
	- Extends RMSprop with momentum and bias correction, making it widely effective for deep learning tasks.
- Adam is often the default choice for deep learning due to its adaptability and stable convergence properties.
- **Pseudocode**:
  ```pseudo
  Initialize t = 0, m = 0, v = 0  # First and second moment estimates
  for each iteration do
      t ← t + 1  # Time step
      m ← β1 * m + (1 - β1) * g  # Update biased first moment estimate
      v ← β2 * v + (1 - β2) * g ⊙ g  # Update biased second moment estimate
      m̂ ← m / (1 - β1^t)  # Bias-corrected first moment
      v̂ ← v / (1 - β2^t)  # Bias-corrected second moment
      Δθ ← - (α / (√(v̂) + δ)) ⊙ m̂  # Scale α by corrected moments
      θ ← θ + Δθ  # Update parameters
  end for
  ```
  - Here, $\beta_1$ and $\beta_2$ are decay rates for the first and second moments, $\delta$ is a small constant to avoid division by zero, and $\alpha$ is the initial learning rate.