  #DeepLearning
## Definition:
- Normalization layers are techniques applied to [[Neural Networks]] [[Activation Function]]s or inputs to stabilize the learning process by maintaining consistent mean and variance. 
- They improve gradient flow, allow higher learning rates, and reduce sensitivity to initialization.
## How it works:
- Computes mean $\mu$ and variance $\sigma^2$ for a batch of activations.
- Consider an input $x$ of shape $N \times D$
- Normalizes: 
$$\hat{x}^{(k)} = \frac{x^{(k)} - E[x^{(k)}]}{\sqrt{Var[x^{(k)}]}}$$
- $N = i$ indexes over the batch size (different data samples in the batch).
- $D = j$ indexes over the features (dimensions of the data).
$$x_{i,j} \gets \frac{x_{i,j} -\mu_j}{\sqrt{\sigma_j^2 +\epsilon}} $$
- Scales and shifts using learnable parameters $\gamma$ (scale) and $\beta$ (shift): $y_i = \gamma \hat{y}_i + \beta$.
$$x_{i,j} \gets \frac{x_{i,j} -\mu_j}{\sqrt{\sigma_j^2 +\epsilon}}\odot\gamma_j+\beta_j$$
- If $\gamma_j = \sigma_j$​ and $\beta_j = \mu_j$​, the scaling and shifting revert the normalized values $\hat{x}_{i,j}$​ back to their original input $x_{i,j}$
## Batch Normalization:
- **Purpose**: 
	- Normalizes inputs across the batch.
-  Calculation of $\mu \text{ and } \sigma^2$: Computes mean $\mu$ and variance $\sigma^2$ for a ==batch== of activations.
- For **fully connected layers**, normalization and parameters are applied **per feature** ($D$).
- For **convolutional layers**, normalization and parameters are applied **per channel** ($C$), keeping spatial dimensions H and W the same. 
	- This ensures spatial consistency in the feature maps.
- **Usage**: 
	- Typically used in [[Convolution]] and [[Multi-Layer Perceptrons (MLPs)|fully connected]] layers, inserted before non-linearities.
- **Advantages**:
	- Improves gradient flow.
	- Allows larger learning rates.
	- Acts as a regularizer.
- **Limitations**:
	- Performance drops with small batch sizes.
	- Less suitable for recurrent architectures.
## Layer Normalization:
- **Purpose**: 
	- Normalizes across the feature dimension for each sample.
- Calculation of $\mu \text{ and } \sigma^2$: Computes mean $\mu$ and variance $\sigma^2$ for each ==feature== vector.
	- For **fully connected layers**, normalization is applied **per feature** (D), but **independently for each sample in the batch**.
	- For **convolutional layers**, normalization is applied **across all channels and spatial dimensions** $(C \times H \times W)$, but **independently for each sample in the batch**.
- **Usage**: 
	- Commonly used in [[Recurrent Neural Networks|RNNs]] and [[Transformers]].
- **Advantages**:
	- Works well with sequential data.
	- Independent of batch size.
- **Limitations**:
	- Slightly higher computational cost compared to Batch Normalization.
## Instance Normalization:
- **Purpose**: 
	- Normalizes across spatial dimensions for each channel of an input.
- Calculation of $\mu \text{ and } \sigma^2$: Computes mean $\mu$ and variance $\sigma^2$ for each ==instance and channel==.
	- For **fully connected layers**, this is typically not used.
	- For **convolutional layers**, normalization is applied **per channel** (C) and **independently for each sample in the batch** (N), with the mean and variance computed **over the spatial dimensions** $(H \times W)$.
- **Usage**: 
	- Commonly applied in style [[Transfer Learning|transfer]] tasks.
- **Advantages**:
	- Effective for tasks like style transfer where global context is less critical.
- **Limitations**:
	- May not capture global information.
## Group Normalization:
- **Purpose**: 
	- Divides channels into groups and normalizes within each group.
-  Calculation of $\mu \text{ and } \sigma^2$: ==Groups channels==, computes $\mu$ and $\sigma^2$ for each ==group==.
	- For **fully connected layers**, this is typically not used.
	- For **convolutional layers**, normalization is applied **within groups of channels** (e.g., dividing C into groups of size G), keeping **spatial dimensions $(H \times W)$ consistent** and applying normalization **independently for each sample in the batch**.
- **Usage**: 
	- Effective with small batch sizes and in object detection tasks.
- **Advantages**:
	- Robust with varying batch sizes.
	- Can be seen as a middle ground between Instance and Layer Normalization.
- **Limitations**:
	- Requires group size as an additional hyperparameter.
## Comparison:
![[Attachments/layer_normalization_comparision.png]]

| Method                | Normalization Dimension         | Common Usage             | Advantages                           | Limitations                      |
|-----------------------|----------------------------------|--------------------------|--------------------------------------|----------------------------------|
| **Batch Norm**        | Across batch                   | CNNs, FCNs               | Stabilizes training, regularization  | Ineffective for small batches    |
| **Layer Norm**        | Across features                | RNNs, Transformers       | Independent of batch size            | Higher computation cost          |
| **Instance Norm**     | Per instance, per channel       | Style transfer           | Effective for style transfer         | Limited global context           |
| **Group Norm**        | Per group of channels           | Small batch, object det. | Robust to small batches              | Hyperparameter tuning required   |
