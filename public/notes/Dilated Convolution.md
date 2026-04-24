#DeepLearning 
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]]
- See [Chapter 5](https://arxiv.org/pdf/1603.07285) of this paper for more information.
- Also called atrous convolutions or convolutions with holes.
- Expands the receptive field by inserting gaps between kernel elements, capturing larger context without increasing computation.
- Increases the size of receptive field relative to the kernel size.
- Effective size of kernel in dilated convolutions:
	- $k \rightarrow$ kernel size
	- $d \rightarrow$ dilation amount
	- $\hat{k} \rightarrow$ new size of kernel
	- $\hat{k}= k +(k-1)(d-1)$
		- $(d-1)$ here is space between two kernel point
		- $d =1$ is normal convolution
		- $d>1$ is dilated convolution
![[Attachments/dialeted_convolutions.png]]
### Usage Areas:
- [[Semantic Segmentation]]: 
	- Captures global context without downsampling the input.
- **Time-Series Analysis**: 
	- Models long-range dependencies in sequential data.
### Pros & Cons:
- **Advantages**:
    - Captures larger context without additional computation.
    - Maintains resolution for fine-grained tasks.
