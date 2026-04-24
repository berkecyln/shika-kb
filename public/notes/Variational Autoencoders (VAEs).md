#DeepLearning 
## Definition:
- A **Variational Autoencoder (VAE)** is a type of [[Generative Models]] that extends traditional [[Autoencoders]] by incorporating **probabilistic latent variables**.
- It models the data distribution and generates new data by sampling from a continuous, structured latent space.
- **Key Objectives**:
	- Encode data into a latent representation $z$ that follows a **prior probability distribution** (e.g., Gaussian).
	- Decode $z$ to reconstruct the input data $x$.
	- Enable the generation of new, realistic data points by sampling $z$ from the latent space.
## Process:
![[VAEs.png]]
- **Encoding**:
	- The encoder maps input $x$ to a distribution in the latent space:
	$$
	q_\phi(z \mid x) = \mathcal{N}(z; \mu(x), \sigma^2(x))
	$$
	- Instead of compressing data into a single point (as in traditional autoencoders), VAEs represent $x$ as a **distribution**:
		- $\mu(x)$: The mean, representing the "center" of where $z$ should lie.
	    - $\sigma^2(x)$: The variance, capturing the uncertainty or spread in $z$.
	  - These parameters ($\mu, \sigma$) are outputs of neural networks, enabling the encoder to model complex data patterns.
- **Reparameterization Trick**:
	- Sampling $z$ directly introduces randomness, which prevents gradients from flowing through the model. 
	- The **reparameterization trick** reformulates $z$ as:
	$$
	z = \mu(x) + \sigma(x) \cdot \epsilon, \quad \epsilon \sim \mathcal{N}(0, I)
	$$
		- This separates the **randomness** (from $\epsilon$) and the **learnable parameters** ($\mu, \sigma$).
	- **Why is this important?**
		- By separating the stochastic component ($\epsilon$) from the deterministic components ($\mu, \sigma$), gradients can propagate through $\mu$ and $\sigma$, making training possible using backpropagation.
- **Decoding**:
	- The decoder reconstructs $x$ from the latent variable $z$ using:
	$$
	p_\theta(x \mid z)
	$$
	- The decoder learns to generate realistic data samples from points $z$ in the latent space.
	- **Why this is useful**:
	    - Sampling $z$ from a latent distribution allows VAEs to generate new, diverse data points in addition to reconstructing existing ones.
- **Loss Function: Evidence Lower Bound (ELBO)**: ^6fbb30
	- The training objective of the VAE is to maximize the **Evidence Lower Bound (ELBO)**, which balances two terms:
	- Underlaying method to approximate posterior is [[Variational Inference]]
	- **Reconstruction Loss**:
	     - Ensures the reconstructed $x$ closely matches the original input:
       $$
       \mathbb{E}_{q_\phi(z \mid x)}[\log p_\theta(x \mid z)]
       $$
	- **KL Divergence**:
	     - Regularizes the learned latent space distribution $q_\phi(z \mid x)$ to align with the prior $p(z)$ (typically $\mathcal{N}(0, I)$):
       $$
       -KL(q_\phi(z \mid x) \parallel p(z))
       $$

	- **Combined Loss**:
		- The ELBO is defined as:
       $$
       \mathcal{L}(\theta, \phi, x) = \mathbb{E}_{q_\phi(z \mid x)}[\log p_\theta(x \mid z)] - KL(q_\phi(z \mid x) \parallel p(z))
       $$
	- The ELBO combines reconstruction quality (how well the input is reconstructed) and regularization (how well the latent space aligns with the prior).
	- By maximizing ELBO, the VAE ensures the latent space is smooth and meaningful, while maintaining the ability to reconstruct data accurately.
	![[VAEs_backprop.png]]
- **Probabilistic Framework**:
	- VAEs assume a **joint distribution**:
	$$
	p(x, z) = p(z)p(x \mid z)
	$$
	- $p(z)$: The prior distribution over the latent variables $z$, typically modeled as a standard Gaussian $\mathcal{N}(0, I)$. 
		- This ensures the latent space is smooth and continuous.
	- $p(x \mid z)$: The likelihood function, modeling how $z$ generates $x$.
	- The true posterior $p(z \mid x)$, which describes the relationship between $x$ and $z$, is **intractable**.
	- Instead, it is approximated with $q_\phi(z \mid x)$, a simpler distribution learned by the encoder.
## Summary:
- **What is a VAE and Its Objective?**  
    - A **Variational Autoencoder (VAE)** is a type of **generative model** that extends traditional autoencoders by introducing **probabilistic latent variables**. 
    - Its primary goal is to learn a smooth and continuous latent space that models the underlying data distribution, enabling the generation of realistic new data points while maintaining the ability to reconstruct existing ones.
- **How Does It Work?**  
    - VAEs work by first encoding input data x into a **probabilistic latent space** rather than a fixed representation. 
    - The encoder outputs a distribution parameterized by a mean $\mu(x)$ and variance $\sigma^2(x)$, which capture the data's uncertainty and variability. 
	    - It outputs the posterior distribution over the latent variables.
    - To enable efficient training, the model applies the **reparameterization trick**, where a latent variable z is sampled as $z = \mu(x) + \sigma(x) \cdot \epsilon$, with $\epsilon$ being random noise from a standard Gaussian distribution. This ensures gradients flow smoothly for backpropagation. 
    - The sampled z is then passed through the decoder, which reconstructs x or generates new data. Training optimizes the **Evidence Lower Bound (ELBO)**, balancing two components: 
	    - (1) a reconstruction loss, which ensures the decoder accurately reconstructs x, and 
		- (2) a KL divergence term, which regularizes the latent space to align with a prior distribution (usually Gaussian). 
	- This framework ensures that the latent space is structured, smooth, and meaningful, allowing both accurate reconstruction and diverse data generation.