#AdvancedDeepLearning 
## Definition:
- **What is Score Function ?**
	![[score_function.png]]
    - The score function is the gradient of the log-probability with respect to the input:
      $$
      \nabla_{\vec{x}} \log p(\vec{x})
      $$
    - It tells us the direction in which the data distribution increases the most—effectively pointing back to higher-density regions in data space.
    - Instead of modeling the full probability distribution, score-based methods focus on learning this directional signal.
    - Mainly used in [[Generative Models]]
- **Why we need this in [[Diffusion Models]] and [[Generative Models#Energy Based Models]]?**
    - In Energy Based Models, the score function provides a way to train the model without computing the intractable partition function (energy function)—since it cancels out when taking the gradient.
    - In Diffusion Models, the training goal is to learn how to denoise data step-by-step. This is equivalent to learning the score function of the noisy data distribution at each time step.
    - Score-based training allows these models to focus on modeling changes in probability, not the full density, which makes learning and sampling more efficient in complex high-dimensional spaces.
- **Optimizing the Score:**
    - Directly matching the model’s score with the true data score is done through minimizing the **Fisher Divergence**:
      $$
    \begin{aligned}
    \mathcal{D}_F (p,p_\theta) &= \frac{1}{2}\int p(\vec{x}) \| \nabla_{\vec{x}} \log p_\theta(\vec{x}) - \nabla_{\vec{x}} \log p(\vec{x}) \|^2_2 \; d\vec{x}
    \\
    &= \mathbb{E}_{\vec{x} \sim p(\vec{x})} \left[ \| \nabla_{\vec{x}} \log p_\theta(\vec{x}) - \nabla_{\vec{x}} \log p(\vec{x}) \|^2_2 \right]
    \\
    &= \mathbb{E}_{\vec{x} \sim p(\vec{x})} \left[ \| \underbrace{s_\theta(\vec{x})}_\text{Predicted scores} - \underbrace{s(\vec{x})}_\text{Ground truth scores} \|^2_2 \right]
    \end{aligned}
      $$
    - Since the true score is unknown, we use **Denoising Score Matching**, where the model learns to predict the direction from noisy samples back to clean data.
    - This turns score learning into a practical, supervised problem—replacing hard-to-compute gradients with a known target derived from synthetic noise.
## Training = Denoising Score Matching (DSM)
- **Problem:**
    - To train a score-based model, we need the true score function $\nabla_{\vec{x}} \log p(\vec{x})$, but this is unknown because the true data distribution $p(\vec{x})$ is intractable.
    - This makes direct optimization via Fisher Divergence infeasible in practice.
- **Solution Idea:**
    - Instead of using the true score, we generate noisy versions of real data and learn to reverse the noise.
    - By adding Gaussian noise $\varepsilon \sim \mathcal{N}(0, \sigma^2 I)$ to clean samples $\vec{x}$, we create perturbed samples $\tilde{\vec{x}} = \vec{x} + \varepsilon$.
    - The direction from $\tilde{\vec{x}}$ back to $\vec{x}$ gives an analytically known target for the score:
      $$
      \nabla_{\tilde{\vec{x}}} \log p_\sigma(\tilde{\vec{x}} \mid \vec{x}) = \frac{1}{\sigma^2} (\vec{x} - \tilde{\vec{x}})
      $$
- **Process:**
    - The model is trained to predict this direction (the score) for each noisy input.
    - The DSM objective compares the model's output with the known conditional score:
      $$
      \mathcal{L}_{\text{DSM}}(\theta) = \frac{1}{2} \mathbb{E}_{\vec{x}, \tilde{\vec{x}}} \left[ \| s_\theta(\tilde{\vec{x}}) - \frac{1}{\sigma^2}(\vec{x} - \tilde{\vec{x}}) \|^2 \right]
      $$
    - Samples $\vec{x}$ are drawn from the dataset, noise is added to create $\tilde{\vec{x}}$, and the model learns to map noisy inputs back toward clean data.
    - This turns score estimation into a supervised regression problem, sidestepping the need to know or model the full data distribution.
## Sampling = Langevin Dynamics
- **How do we generate new data after training via DSM?**
    - Once the model has learned the score function using denoising score matching, we can use that score to generate new data.
    - A naive idea would be to start from a random input $\vec{x}_0 \sim \mathcal{N}(0, I)$ and move in the direction of increasing probability by repeatedly updating:
      $$
      \vec{x}_{t+1} = \vec{x}_t + \delta \cdot s_\theta(\vec{x}_t)
      $$
    - This is similar to gradient ascent on the log-probability surface.
- **Problem with naive idea:**
    - Pure gradient ascent causes samples to collapse to sharp local modes and lacks diversity.
    - The sampling process becomes deterministic and overconfident, which fails to reflect the uncertainty present in real data distributions.
- **Solution: random Gaussian noise $\eta_t \sim \mathcal{N}(0, I)$ at each step = Langevin Dynamics**
    - To fix the issues of mode collapse and determinism, we inject noise at every step of the update.
    - This is known as **Langevin Dynamics**—a stochastic process that simulates sampling from the model’s learned distribution.
- **What is Langevin Dynamics?**
    - Langevin Dynamics is a [[Markov Chain Monte Carlo (MCMC)]] method for sampling from a distribution using both gradient ascent and noise.
    - It models the evolution of a particle in a potential field with thermal noise and converges (in theory) to the target distribution $p(\vec{x})$.
    $$
     \vec{x}_{t+1} = \vec{x}_t + \delta \cdot s_\theta(\vec{x}_t) + \sqrt{2\delta} \cdot \eta_t
    $$
    - where
	    - $s_\theta(\vec{x}_t) \rightarrow$ Small step following the **SCORE**
	    - $\sqrt{2\delta} \cdot \eta_t \rightarrow$ add small **NOISE**
    - The score function $s_\theta(\vec{x})$ acts like a force field pulling samples toward high-density regions, while the noise prevents the process from getting stuck in local peaks.
    - By running this update rule for many iterations with a small step size $\delta$, the sequence of samples gradually evolves into realistic data drawn from the model.
## Noise Conditional Score Networks (NCSN)
- **Problem:**
    - Denoising Score Matching works well in dense regions of the data distribution but fails in low-density areas.
    - In regions where clean data is sparse, the model receives little guidance, leading to poor generalization and unstable score estimates.
    ![[ncsn.png]]
- **Solution:**
    - To address this, we artificially enlarge the support of the data distribution by adding noise at various scales—not just a fixed one.
    - Instead of learning a single score function, we condition the score model on the noise level, training it to generalize across a range of noise magnitudes:
      $$
      s_\theta(\vec{x}, \sigma)
      $$
     ![[ncsn_solution.png]]
    - This enables the model to smoothly transition from denoising heavily corrupted data to refining fine-grained details.
- **Training:**
    - For each noise level $\sigma_i$, the model is trained to predict the score of noisy inputs $\tilde{\vec{x}} = \vec{x} + \varepsilon$, where $\varepsilon \sim \mathcal{N}(0, \sigma_i^2 I)$.
    - The loss across noise levels is combined as:
      $$
      \mathcal{L}_{\text{NCSN}}(\theta) = \sum_i \lambda_i \cdot \mathbb{E}_{(\vec{x}, \tilde{\vec{x}}) \sim q_{\sigma_i}} \left[ \left\| s_\theta(\tilde{\vec{x}}, \sigma_i) - \frac{1}{\sigma_i^2}(\vec{x} - \tilde{\vec{x}}) \right\|^2 \right]
      $$
    - Each term in the sum trains the model to denoise at a specific noise level $\sigma_i$, and $\lambda_i$ controls the weight of each level.
- **Sampling via annealed Langevin dynamics:**
    - **Idea:** Start from pure noise and apply Langevin sampling in stages, gradually reducing the noise scale to refine the sample.
    1. Initialize $\vec{x}_{L, 0}$ randomly from a standard normal distribution.
    2. For each noise level $\sigma_i$, from largest to smallest:
        - Run Langevin updates for $T$ steps using:
          $$
          \vec{x}_{i, t+1} \leftarrow \vec{x}_{i, t} + \alpha_i \cdot s_\theta(\vec{x}_{i, t}, \sigma_i) + \sqrt{2\alpha_i} \cdot \eta_t,\quad \eta_t \sim \mathcal{N}(0, I)
          $$
        - Use the output of this stage as the starting point for the next lower noise level.
    3. After all noise levels are processed, the final output $\vec{x}_{1, T}$ is a high-quality data sample drawn from the learned distribution.


