#DeepLearning 
## Definition:
- Diffusion models are a type of [[Generative Models]].
- They model the data generation process as a series of incremental denoising steps that transform random noise into a meaningful data sample.
	- Most common formulation: **Denoising Diffusion Probabilistic Models (DDPM)**
- In training, diffusion models gradually diffuse a data point with random noise, step-by-step, until it’s destroyed, then learn to reverse that diffusion process and reconstruct the original data distribution
- A trained diffusion model can then generate new data points that resemble the training data by simply _denoising_ a random initial sample of pure noise.
	- Similar to [[Autoencoders#Denoising Autoencoders (DAEs)]]
- Diffusion models produce high quality images but they are slow.
	- One Solution: **Latent Diffusion Models** apply diffusion on the latent space of [[Variational Autoencoders (VAEs)|VAE]]
	- Sampling is faster in a lower-dimensional latent space
	- Embeddings of arbitrary conditioning context can be integrated easily.
	![[latent_diffusion_models.png]]
- Two main process:
	- **Forward diffusion process**
	- **Reverse denoising process**
## Architecture
#### Forward Diffusion Process:
- **Goal:** 
	- Transform clean data from the training dataset, such as an image or audio sample, into pure noise. 
	- The most common method is iteratively injecting gaussian noise until the entire data distribution is gaussian.
![[forward_diffusion_process.png]]
- This process is a [[Markov Decision Problem|markov process]](i.e. the state at any time step t depends only on the state at the previous time step t-1, and not on any earlier states.)
$$
q(x_t\mid x_{t-1})= N(x_t; \sqrt{1-\beta_t}\cdot x_{t-1},\beta_t \cdot I)
$$
- $x_t;$ is current noisy version of the data after adding Gaussian noise to $x_{t-1}$​ (the previous step) 
- **Mean:** $\mu = \sqrt{1-\beta_t}\cdot x_{t-1}$
- **Variance:** $\sigma^2 = \beta_t \cdot I$
- $\beta_t$ controls the amount of noise added at each time step t
- Due to markov process it can be written as joint probability:
$$
q(x_{1:T}\mid x_0) = \prod^T_{t=1} q(x_t\mid x_{t-1})
$$
- where $q(x_t\mid x_{t-1})$ is given as above distribution. 
- **Diffusion Kernel:**
	- Using the Markov property, the forward process can also be expressed as a direct relationship between $x_t$ and $x_0$ without iterating through intermediate steps:
$$
q(x_t \mid x_0) = \mathcal{N}(x_t; \sqrt{\bar{\alpha}_t} \cdot x_0, (1 - \bar{\alpha}_t) \cdot I),
$$
    - $\bar{\alpha}_t = \prod_{i=1}^t (1 - \beta_i)$: Cumulative product of noise scaling factors.
	![[diffusion_kernel.png]]
	- The direct sampling formula for $x_t$ is:
$$
  x_t = \sqrt{\bar{\alpha}_t} \cdot x_0 + \sqrt{1 - \bar{\alpha}_t} \cdot \epsilon, \quad \epsilon \sim \mathcal{N}(0, I).
  $$
	- This equation shows that $x_t$ is a combination of:
		- The scaled clean data $\sqrt{\bar{\alpha}_t} \cdot x_0$.
	    - Random Gaussian noise $\sqrt{1 - \bar{\alpha}_t} \cdot \epsilon$.
- **Noise Schedule $\beta_t$:**
	- Designed such that, $\bar{\alpha}_t \to 0$ as $t \to T$ means that, by the final step T, the influence of the original data $x_0$​ on the noisy state $x_t$​ becomes negligible, and $x_T$​ becomes nearly pure Gaussian noise.
$$
    q(x_T \mid x_0) \approx \mathcal{N}(x_T; 0, I).
    $$
	  - Early in the process ($t$ small): $x_t$ retains much of $x_0$.
	  - Late in the process ($t$ large): $x_t$ is dominated by noise.
	  ![[data_distro_in_forward_diffusion.png]]
#### Reverse Denoising Process:
- **Goal:**
	- The goal of the reverse denoising process in diffusion models is to generate realistic data samples by progressively transforming pure noise $x_T \sim \mathcal{N}(0, I)$ into structured data $x_0$ that resembles the original data distribution.
- Starting point (ending point of forward diffusion): $x_T \sim q(x_T) \approx N(x_T;0,I)$ 
- Iteratively sample $x_{t-1} \sim q(x_{t-1 \mid x_t})$ until reaching $x_0$
	- This can be done if $\beta_t$ is small enough.
	- ==we cant use single direct sampling formula here it should be done step-by-step==
- To make the reverse process computationally feasible, the distribution $q(x_{t-1} \mid x_t)$ is approximated as a Gaussian:
$$
q(x_{t-1} \mid x_t) \approx N(x_{t-1};\underbrace{\mu_\theta(x_t,t)}_{\text{trainable network}},\sigma_t^2I)$$
- where:
	- $\mu(x_t, t)$: The **mean** of the distribution, predicted by a trainable [[Neural Networks]].
	- $\sigma_t^2$​: The **variance**, which is typically pre-defined or learned.
- **Trainable Network
	- It is similar to [[Variational Autoencoders (VAEs)]]
	- The training objective is derived as a variational lower bound ([[Variational Autoencoders (VAEs)#^6fbb30|ELBO]]), which leads to a [[KL divergence]] term to minimize:
$$
L_{t−1} = \text{KL}(q(x_{t−1} \mid x_t, x_0) \parallel p_\theta(x_{t−1} \mid x_t))
$$
	- Although this comes from a probabilistic formulation, in practice it simplifies to a much easier denoising loss:
$$
\mathcal{L}_{\text{DDPM}} = \mathbb{E}_{t, x_0, \epsilon} \left[ \| \epsilon - \epsilon_\theta(x_t, t) \|^2 \right]
$$
	- This makes training efficient and stable, while still respecting the underlying probabilistic model.
	- Using this parameterization, the model learns to predict the noise added during the forward process:
  $$
  \mu_\theta(x_t, t) = \frac{1}{\sqrt{1 - \beta_t}} \Big( x_t - \frac{\beta_t}{\sqrt{1 - \bar{\alpha}_t}} \epsilon_\theta(x_t, t) \Big),
  $$
	  - where $\epsilon_\theta(x_t, t)$ is the noise predicted by the network.
- The overall loss minimizes the mean squared error (MSE) between the true noise $\epsilon$ and the predicted noise $\epsilon_\theta(x_t, t)$:
$$
	  \mathcal{L} = \mathbb{E}_{t, x_0, \epsilon} \Big[ \lambda_t \| \epsilon - \epsilon_\theta(x_t, t) \|^2 \Big] + C
  $$
	- where $x_t = \sqrt{\bar{\alpha}_t} \cdot x_0 + \sqrt{1 - \bar{\alpha}_t} \cdot \epsilon$
- **[[Score Matching]]:**
	- Diffusion models, especially in the DDPM formulation, can be viewed as score-based models in disguise.
    - The network predicts noise $\epsilon_\theta(x_t, t)$, but this is equivalent to learning the score:
      $$
      s_\theta(x_t, t) = -\frac{\epsilon_\theta(x_t, t)}{\sqrt{1 - \bar{\alpha}_t}}
      $$
    - This aligns perfectly with denoising score matching, where the model learns to reverse corrupted samples using known noise distributions.

- **Training Diffusion Models** ![[training_diffusion_models.png]]
- **Sampling Diffusion Models**![[sampling_from_diffusion_models.png]]
- There are multiple sampling strategies used in diffusion models, each interpreting the reverse denoising process differently:
	- **DDPM:** The standard approach uses the predicted mean $\mu_\theta(x_t, t)$ and adds Gaussian noise at each step:
	  $$
	  x_{t-1} = \mu_\theta(x_t, t) + \sigma_t z, \quad z \sim \mathcal{N}(0, I)
	  $$
	- **Langevin Dynamics:** Instead of predicting $\mu_\theta$, this method directly follows the learned score function with added Gaussian noise:
	  $$
	  x_{t+1} = x_t + \delta s_\theta(x_t) + \sqrt{2\delta} \cdot \eta_t
	  $$
		- Often used in score-based models or energy-based formulations.
	- **SDE Solvers:** The entire process can be cast as a stochastic differential equation (SDE), allowing for continuous-time sampling:
	  $$
	  d\vec{x} = f(\vec{x}, t) dt + g(t) dw_t
	  $$
		- The time-reversed SDE also defines a valid generative process using the learned score.
	- **DDIM (Denoising Diffusion Implicit Models):** This reformulates DDPM sampling as a deterministic ODE rather than a stochastic process, enabling faster and noise-free generation by solving:
	  $$
	  \frac{d\vec{x}}{dt} = f(\vec{x}, t) - \frac{1}{2} g(t)^2 \nabla_x \log p_t(\vec{x})
	  $$
- **Classifier Guidance and Classifier-Free Guidance**
	- To steer the generative process toward a specific class or condition $c$, we apply Bayes' rule on the score:
	  $$
	  \nabla_x \log p(x \mid c) = \nabla_x \log p(x) + \nabla_x \log p(c \mid x)
	  $$
	- In **classifier guidance**, a separate classifier is trained to estimate $\nabla_x \log p(c \mid x)$, which is then added during sampling.
	- In **classifier-free guidance**, we instead train a conditional and unconditional model jointly and interpolate between them:
	  $$
	  \nabla_x \log p_\gamma(x \mid c) = (1 - \gamma) \nabla_x \log p(x) + \gamma \nabla_x \log p(x \mid c)
	  $$
	- This allows flexible guidance without a separate classifier and is now standard in models like **Stable Diffusion**.
## Models
#### Stable Diffusion:
- **Core Idea:**
	- One of the most used [[Image Generation]] model.
	- Instead of running the computationally expensive diffusion process directly on high-resolution pixels, the method shifts the diffusion process into a compressed, lower-dimensional **latent space**.
	- It utilizes a **[[Variational Autoencoders (VAEs)]]** to handle the compression (Pixel $\leftrightarrow$ Latent) and a **[[Convolutional Neural Networks#U-Net (2015)|U-Net]]** to perform the actual denoising/generation within that latent space.
- **Architecture:**
	![[latent-diffusion.png]]
	- **Encoder (VAE):** An encoder $\mathcal{E}$ compresses the input image $x$ from pixel space into a lower-dimensional latent representation $z$.
	- **Forward Diffusion:** Noise is iteratively added to the latent vector $z$ to produce a noisy latent $z_T$.
	- **Conditioning Mechanism:** External conditions (like text prompts) are processed by a domain-specific encoder $\tau_{\theta}$ and injected into the U-Net via **Cross-Attention** layers (where the condition acts as Keys/Values and the visual features act as Queries).
	- **Denoising U-Net:** A time-conditional U-Net $\epsilon_{\theta}$ learns to predict the noise (or reverse the flow) to map $z_T$ back to the clean latent $z$.
	- **Decoder (VAE):** Once the clean latent vector is generated, a decoder $\mathcal{D}$ maps it back to pixel space to produce the final image $\tilde{x}$.
- **Advantages:**
	- Computationally efficient than pixel-space diffusion.
	- Flexible conditioning allows for easy text-to-image or layout-to-image generation.



