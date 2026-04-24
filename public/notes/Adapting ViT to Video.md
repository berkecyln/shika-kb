#AdvancedDeepLearning
## Definition
- One of the models type of [[Vision Transformers]].
- Extends [[ViT]] to model pairwise interactions among all spatio-temporal tokens.
- High computational complexity due to multi-headed self-attention across all tokens.
- Application: Video
## Solutions
- **Solution 1: Spatio-temporal Attention**
	- **Intuition**: 
		- Sample a few key frames from the video and treat all patches from these frames as a single sequence. 
		- Let attention connect any patch to any other, across both space and time.
		- Allows global attention across sampled spatio-temporal tokens — captures full frame-to-frame and within-frame relationships.
		![[spatial-temporal-attention.png|500]]
	- **Implementation:**
		- Uniformly sample $n_t$ frames.
		- Extract $n_h \times n_w$ patches per frame.
		- Total tokens: $n_t \cdot n_h \cdot n_w$ → all go into the transformer.
- **Solution 2: Factorised Encoder**
	- **Intuition**: 
		- Split the workload — first understand each frame individually, then look across time.
		- Processes spatial and temporal dimensions using two separate transformer encoders.
		- Efficient but may lose fine-grained space-time interactions.
		![[factorized-encoder.png|500]]
	- **Implementation**:
		- Apply a spatial transformer to each frame.
		- Use global average pooling or \[CLS\] token.
		- Feed these into a temporal transformer for cross-frame reasoning.
- **Solution 3: Factorised Self-Attention**
	- **Intuition**: 
		- In each layer, first look at relationships within a frame, then across frames.
		- More efficient than full attention, but still allows both spatial and temporal modeling.
		![[factorized-self-attention.png|500]]
	- **Implementation:**
		- Within each transformer block:
		- First compute spatial self-attention.
		- Then compute temporal self-attention across frames.
- **Solution 4: Factorised Dot-Product Attention**
	- **Intuition**: 
		- Let some attention heads focus on space, others on time, then combine their outputs.
		- Extremely efficient and parallel.
		![[factorized-dot-product-attention.png|500]]
	- **Implementation**:
		- Modify dot-product attention:
			- Use different heads for spatial vs. temporal attention.
		- Concatenate outputs and project via linear layer.
## Comparison
| Model                        | Performance in Kinetics Dataset | Performance in Epic Kinetics Dataset | Efficiency      |
| ---------------------------- | ------------------------------- | ------------------------------------ | --------------- |
| Spatio-temporal Attention    | Best                            | Second                               | Least efficient |
| Factorised Encoder           | Second                          | Best                                 | High            |
| Factorised Self-Attention    | Third                           | Third                                | Moderate        |
| Factorised Dot-Product Attn. | Fourth                          | Fourth                               | Highest         |


