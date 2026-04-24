#AdvancedDeepLearning
## Definition
- Multimodal fusion in [[Multimodal Deep Learning]] refers to the process of combining information from multiple modalities into a unified representation to capture cross-modal interactions that cannot be modeled when modalities are processed independently.
- Fusion might have different effects depending on the **redundancy or complementarity** of the modalities involved, leading to outcomes such as **equivalence**, **enhancement**, **modulation**, or even **emergence**. ![[fusion-effects.png]]
	- **Equivalence:** The combined input produces the same response as each modality alone — they are interchangeable.
	- **Enhancement:** The combined input strengthens the response beyond what each modality produces alone.
	- **Independence:** Each modality contributes its own separate response; the outputs coexist without interaction.
	- **Dominance:** One modality overrides the other, determining the response entirely.
	- **Modulation:** One modality alters the influence of the other, changing how it affects the outcome.
	- **Emergence:** The combination produces a novel response that neither modality can elicit on its own.
- Fusion can be performed at different stages of the model pipeline depending on the compatibility and structure of the modalities.
## Where to Fuse?
- Fusion can be applied at various stages depending on how the data modalities are processed and integrated.
- **Raw/Early Fusion:**
	- Directly combines raw input data from multiple modalities before any feature extraction.
	![[early-fusion.png]]
	- Examples: RGB-D data (RGB + Depth), skeletal joint data combined with RGB images.
	- Cons: Requires homogeneous data formats across modalities.
	- Pros: Allows early cross-modal interaction.
- **Output/Late Fusion**:
	- Each modality is processed independently; predictions are then combined.
	![[output-fusion.png]]
	- Examples: Averaging predictions, voting schemes, selecting maximum probability, or using learning-based fusion models.
	- Cons: Limited ability to model fine-grained interactions between modalities.
	- Pros: Supports highly heterogeneous modalities.
- **Intermediate Fusion**
	- Independent feature extraction is performed first, followed by fusion at the feature level before prediction.
	![[intermadiate-fusion.png]]
	- Examples: Deep networks where extracted embeddings from each modality are fused.
	- Cons: Still requires some level of modality compatibility for feature representations.
	- Pros: Supports heterogeneous modalities and enables interaction between learned features.
	- Often used in transformer architectures by transforming one modality into another's latent space for fusion.
- **Hybrid Fusion**
	- Combines fusion at multiple levels within the network architecture.
	![[hybrid-fusion.png]]
	- Examples: Action recognition models fusing image, motion, and audio at both feature and decision levels.
	- Pros: Allows flexibility to capture both low-level and high-level cross-modal interactions.
## Feature Fusion:
- Feature fusion focuses on how to combine modality-specific feature representations into joint embeddings.
- **Additive Fusion:**
	- Combines features through weighted summation: 
		$$
		z = w_1 x_A + w_2 x_B
		$$
	- Can be viewed as a 1-layer neural network or ensemble-like approach.
- **Multiplication (Bilinear) Fusion:**
	- Combines features through element-wise or bilinear products:
		$$
		z = w (x_A \times x_B)
		$$
		or
		$$
		Z = W (x_A^T \cdot x_B)
		$$
	- Useful when modeling pairwise feature interactions across modalities.
- **Tensor Fusion:**
	- Constructs high-dimensional tensor product of modalities:
		$$
		Z = w \left( [x_A \ 1]^T \cdot [x_B \ 1] \right)
		$$
	- Allows modeling multiple interaction orders but can be computationally expensive due to large weight tensors.
- **Higher-Order Fusion:**
	- Extends tensor fusion to higher-order interactions, including unimodal, bimodal, and trimodal terms:
		$$
		\begin{aligned}
		z = &\underbrace{w_1x_A + w_2x_B + w_3x_C}_\text{Unimodel terms} + \underbrace{w_4(x_A x_B) + w_5(x_A x_C) + w_6(x_B x_C)}_\text{Bimodal terms}
		\\
		&+ \underbrace{w_7(x_A x_B x_C)}_\text{Trimodal terms} + w_8(x_A^2 x_B^2 x_C^2) + w_9(x_A^3 x_B^3 x_C^3) + \dots
		\end{aligned}
		$$
	- Useful for complex multimodal setups (e.g. trimodal fusion).
- **Nonlinear Fusion:**
	- Concatenates features and lets a neural network learn the fusion function:
		$$
		\hat{y} = f([x_A, x_B])
		$$
	- Suitable for highly nonlinear interactions between modalities.
	- [[Neural Networks]] are well-suited for learning complex fusion functions automatically.
