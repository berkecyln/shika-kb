#DeepLearning 
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]]
- Divides input channels into groups and applies separate convolutions within each group, reducing computation and supporting parallelism.
- Each group is responsible for a standard 2D convolution with certain depth.
- First used in [[Convolutional Neural Networks#AlexNet (2012]])
![[Attachments/Grouped_convolution.png]]
### Pros & Cons:
- **Advantages**:
    - Reduces parameters and computations.
    - Supports parallelism in training.

