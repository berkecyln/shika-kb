#DeepLearning 
## Definition:
- Parameter initialization refers to the process of assigning initial values to the weights and biases of a [[Neural Networks]] before training.
- Proper initialization is critical as it influences:
	- Convergence speed during training.
	- The likelihood of achieving a lower loss minimum.
	- Gradient stability, avoiding vanishing or exploding gradients.
- **Challenges with Initialization**:
	- **Symmetry Breaking**:
		- If all weights are initialized to the same value, hidden units compute identical updates and remain symmetric.
		- Solution: Use **random initialization** to ensure units compute different functions.
	- **Vanishing or Exploding Gradients**:
		- Improper scaling of weights can lead to gradients becoming extremely small (vanishing) or very large (exploding) as they propagate through the network.
		- Solution: Use carefully scaled initialization strategies.
## Initialization Strategies:
### Random Initialization:
- Initialize weights with small random values drawn from a uniform or normal distribution.
- Breaks symmetry but can still lead to gradient instability if not scaled properly.
### Scaled Initialization:
- Weights are scaled to control the variance of activations and gradients across layers.
- **Xavier Initialization (Glorot Initialization)**:
	- For a layer with $n_{in}$ inputs and $n_{out}$ outputs:
	$$
W_{ij} \sim \mathcal{U}\left(-\sqrt{\frac{6}{n_{in} + n_{out}}}, \sqrt{\frac{6}{n_{in} + n_{out}}}\right)
$$
	- Ensures activations and gradients have similar variance across layers.
- **He Initialization**:
	- For layers with ReLU activations:
	$$
W_{ij} \sim \mathcal{N}(0, \frac{2}{n_{in}})
$$
	- Accounts for the fact that ReLU discards half the activations (negative values).
### Bias Initialization:
- Typically initialized to \(0\).
- Exceptions:
	- **ReLU layers**: 
		- Small positive biases ($b \approx 0.1$) to prevent neurons from being stuck in the inactive state.
	- **Output layers**:
		- Initialize biases to reflect desired output statistics (class proportions for softmax layers).
### Pretraining and Warm-Starting:
- Use pretrained weights from a different task (e.g., ImageNet for vision tasks).
- Helps with faster convergence and better generalization, especially for small datasets.
### Advanced Techniques:
- **[[Meta Learning]]**:
	- Learn the best initialization parameters across multiple tasks (e.g., MAML).