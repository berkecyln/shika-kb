#DeepLearning #AdvancedDeepLearning
## Definition
- Fundamental method that used in [[Convolutional Neural Networks]]
- Very good representation and explanation is can be seen [here](https://cs231n.github.io/convolutional-networks/#conv)
- In ConvNet these convolutional layers are stacked up each other with additional [[Pooling]] layers
- Convolution is applied to extract features from input data (e.g., images).
- It involves sliding a filter (kernel) across the input data to compute dot products at each position.
- The result is a feature map that highlights specific patterns (e.g. edges) in features.
![[Attachments/convolution_layer.png]]
- The depth of the filter always equal to depth of channel.
- Amount of filter give us depth of feature (activation) map.
	- In this image if we had a **5** filter the activation map size become 28 x28 x **5**
- **Mathematical representation of Convolution:**
$$
S(i,j) = (K*I)(i,j)\sum_m \sum_n I(i-m,j-n)K(m,n)
$$
 * **Implementation as Cross-correlation:**
$$
S(i,j) = (K*I)(i,j)\sum_m \sum_n I(i+m,j+n)K(m,n)
$$
	- Where:
		- $S(i,j) \rightarrow$ The value of the output (feature map) at position $(i,j)$.
		- $K \rightarrow$ The kernel (or filter), which is a small matrix of weights.
		- $I \rightarrow$ The input matrix (e.g., an image).
	- ![[cross-correlation.png|400]]
- Only difference Convolution goes backward in input matrix but cross-correlation goes forward in practical sense they don't differ but in mathematical sense they differ in formulation.
	- Flipped kernel + cross validation = convolution
## Process:
![[Attachments/propagation_in_cnn.png]]
- **Forward Propagation:**
	- Use similar formula that we used in [[Forward Propagation]] in [[Multi-Layer Perceptrons (MLPs)]]
	- However in here we use [[Parameter Sharing & Tying|parameter sharing]] thats why we don't need different weight for each input.
	- Out parameter size is smaller than classic feed forward neural networks.
$$
y_i = \sum_j w_jx_{i+j}+b
$$
- **Backpropagation in Convolutions:**
	- Similar to [[Backward Propagation]] but effect size is reduced due to parameter sharing
$$
\frac{\partial C}{\partial x_j} = \sum_k w_k  \frac{\partial C}{\partial y_{y-k}}
$$
$$
\frac{\partial C}{\partial w_j} =   \sum_i \frac{\partial C}{\partial y_{i}} x_{i+j}
$$
- **Padding:**
	- Increasing the size of input matrix by adding 0 row and columns to all sides.
	- Valid Convolution = No padding
	- Same Convolution = Padding to keep size of input constant,
		- Padding amount = $\large \frac{F-1}{2}$
	- ![[Attachments/padding.png]]
- **Stride:**
	- Stride refers to the step size by which a convolutional filter (kernel) moves across the input during the convolution operation.
	- Larger strides-> Smaller output dimensions (spatial loss) + faster computation
	- Smaller strides-> Larger output dimensions (detailed feature extraction) + slower computation
- **Output calculation formula:**
	![[Attachments/conv_layer_dimension_calculation.png]]
- Input Size: $W_I \times H_I \times D$
- Filter Size: $W_F \times H_F \times D \rightarrow \text{number of filters: } K$
- Output Size: $W_O \times H_O \times K$
- Padding: $P$, Stride: $S$
- Any extend of filter (e.g. $W_F,H_F$) = $F$
- Calculation of output size from input and filter:
	- $W_O =  \huge \frac{W_I -W_F +2P}{S}+1$
	- $H_O = \huge \frac{H_I -H_F +2P}{S}+1$
	- Dimension of output -> number of filters $(K)$
- Number of weights: $F \times F \times D \times K$
- Number of biases: $K$
## [[Pooling]]
- Pooling layers are commonly inserted between successive convolution layers to progressively reduce the spatial dimensions of the feature maps.  
- This reduces the number of parameters and computations, helping to control overfitting and improving computational efficiency.  
![[Attachments/pooling_layer_cnn.png]]
## Advantages:
- **Sparse Interactions:**
	- CNNs use local regions of the input, rather than connecting every input to every output as in fully connected layers.
		- Sparse interactions -> achieved via making kernel smaller than input
	- Reduces the number of parameters and computations significantly.
	- ![[Attachments/sparse_interaction.png]]
- **Parameter Sharing:**
	- CNNs  use each member of the kernel at every position of the input.
	- Reduces the number of unique parameters to train, improving memory efficiency.
	- Does not reduce the time complexity.
	- ![[Attachments/parameter_sharing.png]]
- **Equivariant Representations:**
	- Saying a function is equivariant means that if the input changes, the output changes in the same way.
	- A function $f(x)$ equivariant to function $g$ if $f(g(x)) = g(f(x))$
	- CNNs produce outputs that are equivariant to translations in the input, meaning a shift in the input results in a proportionate shift in the output.
## Types:
- Until now all explanations given based on 2D Convolutions, however there are different types.
- [[3D Convolution]]: 
	- Extends 2D convolution to 3D.
	- Commonly used for processing volumetric data or videos with depth or time components.
- [[1x1 Convolution]]
	- Applies convolution using a single-pixel kernel to reduce or combine feature dimensions without affecting spatial resolution.
- [[Transposed Convolution]]
	- A type of convolution that increases spatial resolution.
	- Used in upsampling and image generation tasks.
- [[Dilated Convolution]]
	- Expands the receptive field of convolution filters by inserting spaces between kernel elements, capturing more contextual information.
- [[Grouped Convolution]]
	- Divides input channels into groups and performs separate convolutions.
	- Reduce computational cost and enabling model parallelism.
- [[Spatially Separable Convolution]]
	- Breaks down standard convolution into separate spatial operations along rows and columns.
	- Improve efficiency.
	- May led to suboptimal outputs.
- [[Depthwise Separable Convolutions]]
	- Factorizes standard convolution into depthwise (per-channel) and pointwise (1x1) convolutions
	- Reduce computation and parameters.
	- May led to suboptimal outputs.
- [[3D Voxel Convolutions]]
    - Applies 3D convolutions on dense voxel grids.
    - Memory-intensive but straightforward for structured 3D data like CT scans.
- [[Hierarchical 3D Voxel Convolutions]]
    - Uses multi-resolution voxel representations to reduce computation and capture coarse-to-fine structure.
- [[Sparse Convolutions]]
    - Operate only on non-empty (occupied) voxel regions using sparse tensors.
    - Greatly reduces memory and computation cost.
- [[Point-based Convolutions]]
    - Work directly on point cloud data.
    - Use MLPs or local aggregation (e.g., PointNet, PointNet++) instead of traditional convolutions.
- [[Projection-based Convolutions]]
    - Project 3D shape into 2D views.
    - Apply standard 2D CNNs on multiple views, then fuse the features.
## SOTA for Convolutions:
| Task                      | Method                                 | Type of Network                       |
| ------------------------- | -------------------------------------- | ------------------------------------- |
| 3D Semantic Segmentation  | Point Transformer v3 (Wu et al., 2023) | Point-based Transformer               |
| 3D Object Detection       | BEVFusion4D (Cai et al., 2023)         | Sparse CNN                            |
| Semantic Scene Completion | SCPNet (Xia et al., 2023)              | Dense & Sparse CNN                    |
| 2D Image Classification   | ConvNeXt (Liu et al., 2022)            | Convolutional CNN (modernized ResNet) |
| 2D Image Segmentation     | SegFormer (Xie et al., 2021)           | Transformer-based                     |
| 2D Object Detection       | YOLOv8 (Jocher et al., 2023)           | CNN-based Detector                    |
| 2D Semantic Segmentation  | DeepLabV3+ (Chen et al., 2018)         | CNN with Dilated Convolutions         |
