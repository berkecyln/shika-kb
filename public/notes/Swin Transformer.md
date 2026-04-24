#AdvancedDeepLearning
## Definition
- Swin Transformer is a hierarchical [[Vision Transformers|vision transformer]] that uses shifted window-based self-attention.
- It merges the strengths of [[Convolutional Neural Networks|CNNs]] (locality, hierarchy) and [[Transformers]] (global modeling, scalability).
- Designed for high efficiency and flexibility across image, detection, and segmentation tasks.
## Architecture
- The Swin Transformer introduces a hierarchical and efficient architecture via local windows and patch merging, visualized in the diagrams below.
-  The architecture has 4 stages:
	- Each stage consists of multiple Swin Transformer blocks.
	- Each stage reduces spatial resolution while increasing channel dimensions.

![[swin-transformer.png]]
1. **Input & Patch Partition**
	- The input image $H \times W \times 3$ is divided into non-overlapping patches.
	- Typically, patches are $4 \times 4$, reducing spatial size to $\frac{H}{4} \times \frac{W}{4}$ with dimension 48.
2. **Linear Embedding**
	- Each flattened patch is passed through linear projection to create initial embedding vector.
	- This gives a tensor of shape $\frac{H}{4} \times \frac{W}{4} \times C$.
3. **Swin Transformer Block**
	- Each block contains:
	    - **Window-based Multi-Head Self-Attention (W-MSA)**:  
		    - Self-attention computed locally within each $M \times M$ window.
		    ![[W-MSA.png|500]]
	    - **Shifted Window-based Multi-Head Self-Attention (SW-MSA)**:  
		    - In alternating layers, windows are shifted by $\lfloor M/2 \rfloor$ pixels to allow cross-window communication.
		    - This operation handle the capturing general context.
		    ![[SW-MSA.png|500]]
	- These attention schemes reduce computational complexity from quadratic to linear in patch count when window size is fixed.
	- They used alternatively:![[alternating-wondows.png|500]]
4. **Patch Merging**
	- After each stage, groups of $2 \times 2$ neighboring patches are **concatenated along the channel dimension** and linearly projected.
	- This reduces spatial resolution and increases feature dimension:
	    - E.g., from $\frac{H}{4} \times \frac{W}{4} \times C$ to $\frac{H}{8} \times \frac{W}{8} \times 2C$
	    ![[patch-mergening.png]]
	- This mechanism resembles **downsampling in CNNs**, building a **hierarchical feature pyramid**.
## Applications
- **Image Classification**: 
	- Competes or outperforms [[ViT]] and [[Convolutional Neural Networks|CNNs]] baselines with better efficiency.
- **Object Detection & Segmentation**:
    - Used in models like **Swin-Transformer Mask R-CNN** or **Swin-UNet**.
- **Representation Learning**: 
	- Effective in self-supervised frameworks.
- **General Vision Tasks**: 
	- The hierarchical structure and local/global mixing make Swin highly versatile.
## Advantages & Disadvantages
| **Advantages**                                                                 | **Disadvantages**                                              |
| ------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| Efficient local self-attention with linear complexity per window               | More complex architecture than plain ViT                       |
| Shifted windows enable **cross-window interaction** with low cost              | Implementation and tuning are more involved                    |
| Hierarchical structure resembles CNNs, allowing multi-scale feature extraction | Somewhat reduced global receptive field in early layers        |
| Scales well to high-resolution inputs                                          | Requires careful design of window size and shift strategy      |
| Performs strongly across vision tasks with fewer resources                     | Slightly less interpretable than ViT (due to window structure) |
