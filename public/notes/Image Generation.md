#ComputerVision 

==Important:== This note is specialized version of [[Generative Models]] note, which covers more model details. If you want to see details please refer that note. This note will be consider topics in the Computer Vision context.
## Definition
- Image generation in [[Computer Vision]] changed by deep learning a lot by combining [[Convolution]] method with  [[Autoencoders]] and [[Diffusion Models]].
- Early works focused on generating multi view from single view or prediction of 3D scene from singe image ([[Hierarchical 3D Voxel Convolutions#Octree Generating Networks (OGN)|Octree Generating Networks (OGN)]]).
- There is 4 main methods to generate a image.
	- Variational Autoencoders (VAEs)
	- Generative Adversarial Networks (GANs)
	- Diffusion Models
	- Autoregressive Models
	![[image-generation-comparison.png|300]]
## Methods
- **[[Variational Autoencoders (VAEs)]]**
	- Core Idea:
		- Probabilistic generative model designed to model a data distribution.
		- Instead of a deterministic mapping, it maps complex input distributions to a simpler latent space (typically Gaussian) and reconstructs them.
	- Architecture:
		- **Encoder:** Maps the input $x$ to a latent distribution $q_{\phi}(z|x)$.
		- **Latent Space:** The encoder outputs parameters (mean $\mu_x$ and variance $\sigma_x$) for a Gaussian distribution.
		- **Sampling:** A latent vector $z$ is sampled from this distribution: $z \sim \mathcal{N}(\mu_x, \sigma_x)$.
		- **Decoder:** Maps the latent vector $z$ back to the data space $p_{\theta}(x|z)$ to produce the reconstruction $\hat{x}$.
		- **Optimization:** Learned by optimizing the evidence lower bound (ELBO), which balances reconstruction quality with how close the latent distribution is to the prior.
		$$\mathcal{L}_{\theta,\phi}(x)=\mathbb{E}_{q_{\phi}(z|x)}[\log~p_{\theta}(x,z)-\log~q_{\phi}(z|x)]$$
	- Advantages:
		- True generative model allowing sampling from the latent Gaussian distribution.
		- Good mode coverage (diversity) compared to GANs.
	- Disadvantages:
		- Generated samples tend to be blurry compared to GANs.
		- Optimization can be complex due to the probabilistic nature.
- **[[Generative Adversarial Networks (GANs)]]**
	- Core Idea:
		- Models a data distribution via a game between two networks: a generator and a discriminator.
		- The generator tries to fool the discriminator, while the discriminator tries to distinguish real data from generated data.
	- Architecture:
		- **Generator:** Maps samples from a base distribution (e.g., random noise) to the target distribution (images).
		- **Discriminator:** A classifier that takes an image as input and outputs a probability of it being "Real" or "Fake".
		- **Training:** Jointly trained where the generator minimizes the discriminator's success, and the discriminator maximizes its own accuracy.
		- **Style Integration:** Advanced architectures like [[Generative Adversarial Networks (GANs)#Style GAN|StyleGAN]] map latent vectors to style parameters (via AdaIN) to control generation at different scales.
	- Advantages:
		- Produces very high-quality, sharp samples.
		- Very fast sampling speed (single forward pass).
	- Disadvantages:
		- Training is very tricky and unstable (requires balancing two networks).
		- Suffers from **Mode Collapse** (generator produces only a limited subset of samples).
- **[[Diffusion Models]]**
	- Core Idea:
		- **Flow Matching:** Models generation as a deterministic path (flow) from a simple distribution (noise) to the data distribution.
		- Generally involves learning to reverse a fixed forward process that gradually adds noise to data.
	- Architecture:
		- **ODE/SDE Formulation:** Ideally described by an Ordinary Differential Equation (ODE) where a vector field $u_t$ guides the path from noise to data.
		$$\frac{d}{d_{t}}\psi_{t}(x_{0})=u_{t}(\psi_{t}(x_{0}))$$
		- **Network:** A deep network (typically U-Net) predicts the noise or the vector field at each time step $t$.
		- **Inference:** Starts with pure noise and iteratively applies the network to take small steps "denoising" the image back to the clean state.
		- **Flow Matching vs Diffusion:** Modern implementations often use Flow Matching (ODE-based, smoother paths) but are still called diffusion.
	- Example Model: [[Diffusion Models#Stable Diffusion|Stable Diffusion]]
	- Advantages:
		- Excellent mode coverage (high diversity) and sample quality.
		- Training is generally more stable than GANs (no mode collapse).
	- Disadvantages:
		- Slow sampling speed due to the need for many iterative steps (10-50+).
		- High computational cost during inference.
- **[[Generative Models#Autoregressive Models|Autoregressive Models]]**
	- Core Idea:
		- Generates data sequentially (pixel-by-pixel or token-by-token) like [[GPT]] language models.
		- Models the joint distribution as a product of conditional distributions based on previous context.
	- Architecture:
		- **Context:** Takes previous outputs as a context input.
		- **Transformer:** A decoder-only transformer maps the context to a probability distribution for the *next* output.
		- **Sampling:** The next token/pixel is sampled from this distribution and added to the context for the next step.
		- **Continuous Data:** Can be combined with flow matching (e.g., for video) where the "next token" is a full frame generated via denoising steps.
	- Advantages:
		- Can model very complex dependencies and distributions.
		- Naturally handles sequential data (like video or audio).
	- Disadvantages:
		- Sequential generation is inherently slow.
## Conditioning the generation process
- Conditioning is required to control *what* the model generates (e.g., "a dog" vs "a cat").
- In diffusion models, instead of learning just $p(x)$, the network learns a conditional distribution $p(x|y)$ where $y$ is the condition (class, text, layout).
$$\underbrace{\nabla_x\log p(x|y)}_\text{conditional diffusion step} = \underbrace{\nabla_x\log p(y|x)}_\text{predictive distribution} + \underbrace{\nabla_x\log p(x)}_\text{unconditional diffusion ste}$$
- This is often implemented using **Classifier-Free Guidance**, which combines conditional and unconditional gradients to emphasize the condition: $$\Delta_{CFG}=\alpha\Delta_{cond}+(1-\alpha)\Delta_{uncond}$$
	- mostly $\alpha$ is selcted as & not between 0 and 1
- **[[Diffusion Models#Stable Diffusion|Stable Diffusion]]** is a prime example:
	- It performs the diffusion process in a compressed latent space to save compute.
	- It injects conditioning (like text) via **cross-attention** layers directly into the U-Net architecture.
- **[[Generative Adversarial Networks (GANs)#Style GAN|StyleGAN]]** was one of the pioneers in conditioning:
	- It introduced the concept of injecting "style" information (derived from a latent vector) into multiple layers of the generator using Adaptive Instance Normalization (AdaIN).
- Posthoc-adaptation example: [[Transfer Learning#^50c4d0|ControlNet]]