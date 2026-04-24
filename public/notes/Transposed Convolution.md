#DeepLearning 
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]]
- Transposed convolution is a type of convolution that increases the spatial dimensions of a feature map, effectively performing upsampling by "reversing" the downsampling effect of standard convolutions.
- **How it Works**:
    - First it decides the output dimension via $(input -1)\times stride + kernel$
    - Then it takes the one cell in input and multiply with kernel and put the zero filled output matrix.
    - based on on stride move output location and do this for the every cell in input
![[Attachments/transposed_convolution_1.png]]
### Usage Areas:
- **Image Segmentation**: 
	- Upsamples feature maps to match input resolution.
- **Generative Models**: 
	- Used in [[Generative Adversarial Networks (GANs)]] to generate high-resolution images.
### Pros & Cons:
- **Advantages**:
    - Learnable upsampling method preserving spatial relationships.