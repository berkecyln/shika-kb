#DeepLearning
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]].
- Operates on the depth (channel) dimension without affecting the spatial dimensions (height and width).
- Applies a kernel of size $1\times1$ to perform a linear combination of input channels at each spatial location, enabling dimension reduction and feature pooling.
- Applying non-linearity after $1\times1$ convolution enables the network to learn more complex functions
- Channel size D -> 1
## Usage Areas:
- **Dimensionality Reduction**: 
	- Reduces the depth of feature maps while preserving spatial information.
- **Feature Pooling**: 
	- Combines features across different channels to create richer representations.
- **Bottleneck Layers**: 
	- Used in architectures like ResNet to reduce computations.
## Pros & Cons:
- **Advantages**:
    - Computationally efficient for reducing channel dimensions.
    - Facilitates feature fusion across channels.
- **Disadvantages**:
    - Does not capture spatial information directly.