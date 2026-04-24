#DeepLearning 
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]]
- Decomposes standard convolution into a depthwise step (channel-wise convolution) followed by a pointwise step ([[1x1 Convolution]]), drastically reducing parameters and computation.
![[Attachments/depthwise_seperable_convolutions.png]]
### Usage Areas:
- **Mobile and Embedded Systems**: 
	- Used in lightweight architectures like MobileNet.
- **Feature Extraction**: 
	- Improves efficiency in deep networks.
### Pros & Cons:
- **Advantages**:
    - Greatly reduces parameters and computation. (%12)
    - Optimized for resource-constrained environments.
    - Lesser parameters.
    - Lesser matrix multiplications.
- **Disadvantages**:
    - May slightly reduce accuracy compared to standard convolutions.
    - May led to suboptimal model.
