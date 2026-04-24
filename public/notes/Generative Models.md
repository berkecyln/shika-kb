#DeepLearning 
##  Definition:
- Generative Models are a class of machine learning models that use [[Neural Networks]] to learn the underlying data distribution and generate new, synthetic data samples similar to the training data.
- These models aim to model the joint probability distribution $p(x, z)$, where:
    - $x$: Observed data (e.g., images, text).
    - $z$: Latent variables (hidden features or random noise).
- The joint distribution can be factorized as:
    $$p(x, z) = p(x \mid z) p(z)$$
    - $p(z)$: Prior distribution over latent variables, representing underlying context or hidden factors.
	    - Prior distribution means initial assumption about the distribution of latent variables (z)
    - $p(x \mid z)$: Conditional distribution that explains how the observed data x is generated from z.
- **Marginalizing over Latent Variables**:
    - The marginal distribution p(x) is obtained by integrating over all possible values of z: 
    $$p(x) = \int p(x \mid z) p(z) dz$$
    - This step allows the model to represent the data distribution by considering all contributions from latent variables.
- **Data Generation**:
    - To generate new data:
        1. Sample z from the prior distribution $p(z)$.
        2. Sample x from the generating distribution $p(x \mid z)$.
    - This process ensures the generated data is similar to the original training data.
- Enable efficient representation learning and data generation by leveraging latent variables.
- [[Autoencoders]] are prior to generative models and pave the road for fundamental tasks of generative models
- **Objective:**
	- Generate new data samples that are indistinguishable from real data via maximizıng the (log-)likelihood.
	- Examples of generated data:
	    - New images resembling real photos.
	    - Synthetic audio or music.
	    - Text completion or synthesis.
## Models
#### Autoregressive Models:
- Can be used both text and  [[Image Generation]] tasks.
- Autoregressive models represent the joint distribution $p(\vec{x})$ as a product of conditional probabilities where each variable depends only on previous variables in a sequence.
![[Autoregressive_Models.png]]
- These models generate data step-by-step in a fixed order, predicting each element based on a subset of previous elements.
- Learns explicit representations: the model defines a tractable, exact likelihood function $p(x)$, enabling direct evaluation and training with maximum likelihood.
- There are 3 training schedules used in Autoaggresive models:
    - **Teacher Forcing:**
        - The standard schedule where context frames are taken directly from the ground truth sequence.
        - Allows for fast, parallel training because batches can be assembled from subsequences without waiting for generation.
        - A major downside is the distribution mismatch: at test time, the model receives imperfect generated frames (out-of-distribution) instead of the perfect ground truth it saw during training.
    - **Self Forcing:**
        - Trains using the model's own generated frames as the context.
        - Ensures that training and test time distributions match because the context includes the model's own generation errors.
        - Training is significantly slower because batches cannot be parallelized easily; multiple forward passes are necessary to create the training data.
        - Can be unstable at the beginning of training, so it is best used as a fine-tuning method after pretraining.
    - **Diffusion Forcing:**
        - An intermediate approach where context frames are taken from ground truth but with added noise.
        - The diffusion model need not only denoise the next frame but also the noisy context frames.
        - Combines fast training (like Teacher Forcing) with a noise-tolerant context.
        - It is designed to denoise not only the next frame but often several next frames at a time.
- **Chat[[GPT]]:**
    - GPT is an autoregressive language model that generates text by predicting the next token based on a fixed-length context of previous tokens using transformer architectures.
#### Latent Variable Models:
- Latent variable models introduce hidden variables $\vec{z}$ and define generation as a two-step process: sample $\vec{z} \sim p(\vec{z})$, then generate data $\vec{x} \sim p(\vec{x}|\vec{z})$.
- These models marginalize over latent variables to compute the data likelihood, often using approximate inference methods like variational inference.
![[Latent Variable Models.png]]
- **[[Variational Autoencoders (VAEs)]]:**
    - Variational Autoencoders are generative models that use a probabilistic latent space and a reconstruction framework to model data distributions and generate new samples with interpretable latent structures.
    - Learns explicit representations: the model defines an explicit likelihood and a structured latent space enabling inference and reconstruction.
    - **Applications**:
        - [[Image generation]].
        - Data interpolation.
        - Representation learning.
- **[[Generative Adversarial Networks (GANs)]]:**
    - Generative Adversarial Networks are generative models that train a generator and a discriminator in an adversarial setup to produce realistic data samples without an explicit probabilistic framework.
    - Learns implicit representations: the model does not define an explicit likelihood or posterior, relying instead on training through adversarial loss.
    - **Applications**:
        - Image synthesis (e.g., [[Generative Adversarial Networks (GANs)#Style GAN|StyleGAN]], DeepFake).
        - Super-resolution.
        - Text-to-[[image generation]].
- **[[Diffusion Models]]**
    - Diffusion models are generative models that learn to reverse a gradual noise-adding process to generate data by iteratively denoising random noise.
    - The core of diffusion models is learning a time-dependent score function that guides denoising across noise levels.
    - This training framework is grounded in [[Score Matching]] and Langevin sampling
    - Learns explicit representations: the model defines a well-specified probabilistic process with a likelihood approximated through a variational objective.
    - **Applications**:
        - High-quality [[image generation]] (e.g., DALL-E, [[Diffusion Models#Stable Diffusion|Stable Diffusion]]).
![[comparision_generative_models.png]]
#### Flow Based Models:
- Flow-based models learn a bijective transformation $f$ that maps a simple distribution $p_0(\vec{z})$ into the data distribution $p(\vec{x})$ using invertible functions.
	- $f$ needs to be invertable
![[Flow_Based_Models.png]]
- These models allow exact likelihood computation via the change-of-variable formula and are trained by maximizing likelihood directly.
- Learns explicit representations: each transformation is invertible, and the density of data can be computed exactly via Jacobian determinants.
- **Flow++**
    - Flow++ is a flow-based generative model that improves upon earlier flows by integrating variational dequantization and expressive coupling layers for better sample quality and likelihood.
#### Energy Based Models:
- Energy-based models define the probability $p(\vec{x})$ via an energy function $E(\vec{x})$, where low-energy configurations correspond to high probability.
	- They directly allow us to learn the energy function via a [[Neural Networks]]. 
	- The exponential function ensures positivity and the partition function the normalization.
- These models assign unnormalized scores to inputs and use the Boltzmann distribution to convert them into probabilities, but require approximations due to the intractable partition function $Z$.
	- Since partition function is intractable in practice we can use [[Score Matching]] based methods since they offer an elegant workaround by directly learning the gradient of the log-density instead of the density itself
- Learns explicit representations: although not normalized directly, the energy function encodes an explicit, interpretable structure of the data space.
- **RBMs**
    - Restricted Boltzmann Machines are energy-based models that model data through interactions between visible and hidden units, trained via contrastive divergence to learn useful representations.
## Applications:
- **Image Generation**:
    - Create synthetic images (GANs, VAEs, Diffusion Models).
- **Data Augmentation**:
    - Generate additional data for training models (e.g., medical images).
- **Anomaly Detection**:
    - Identify outliers based on reconstruction or likelihood errors.
- **Super-Resolution and Inpainting**:
    - Enhance image quality or fill in missing parts.
- **Text and Audio Generation**:
    - Generate realistic audio, music, or text (e.g., GPT, WaveNet).
## Comparisons

| **Model Type**       | **Advantages**                            | **Disadvantages**                 |
| -------------------- | ----------------------------------------- | --------------------------------- |
| **VAEs**             | Probabilistic, interpretable latent space | Blurry outputs, lower quality     |
| **GANs**             | High-quality outputs, sharp details       | Unstable training, model collapse |
| **Diffusion Models** | High-quality, stable generation           | Long training and inference times |
### Comparison of VAEs and GANs

|**Aspect**|**Variational Autoencoder (VAE)**|**Generative Adversarial Network (GAN)**|
|---|---|---|
|**Output Quality**|Produces blurry results, especially for images.|Generates visually sharper and more appealing results.|
|**Control over Output**|Allows control over the output by inference over the latent space.|No explicit control over the output, as the latent space is not structured.|
|**Convergence**|Has a probabilistic framework with better guarantees for convergence.|No guarantee for convergence; training can be unstable.|
|**Loss Function**|Based on **Evidence Lower Bound (ELBO)**: combines reconstruction loss and KL divergence.|Minimax game between generator and discriminator, leading to adversarial dynamics.|
|**Training Stability**|Relatively stable due to the probabilistic framework.|Training can be challenging and unstable due to adversarial setup.|
|**Latent Space**|Continuous and structured latent space, enabling meaningful interpolation.|Unstructured latent space; interpolation is not guaranteed to produce meaningful results.|
|**Applications**|Good for tasks requiring interpretable latent spaces (e.g., anomaly detection, image interpolation).|Good for generating realistic and visually appealing data (e.g., images, videos).|
