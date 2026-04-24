#DeepLearning 
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]]
- Breaks down standard convolution into two separate 1D operations along rows and columns, improving computational efficiency.
![[Attachments/spatially_seperable_convolution.png]]
## Usage Areas:
- **Mobile Phone applications:** 
	- Reduces computational cost in networks like Inception.
- **Image Processing**: 
	- Speeds up convolution for high-resolution inputs.
## Pros & Cons:
- **Advantages**:
    - Reduces computation without significant accuracy loss.
    - Less parameters.
    - Lesser matrix multiplications.
- **Disadvantages**:
    - Does not reduce the number of channels.
    - May led to suboptimal training results.
