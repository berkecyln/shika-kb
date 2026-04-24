#DeepLearning 
## Definition:
- A computational model inspired by the human brain's neural structure, consisting of interconnected layers of nodes (neurons) that process input data and learn patterns through a process of weighted connections and activations.
- **Representation Types:**
	- Bottom to Top: [[bottom-top NN.png]]
	- Left to Right: [[left-right NN.png]]
	- Top to Bottom: [[top-bottom NN.png]]
 ![[NN.png|500]]
- Composed of input, hidden, and output layers.
- Inputs can be raw data and outputs can be classification, regression or a raw data. 
- Uses [[Forward Propagation]] for information flow.
	- Uses non liner [[Activation Function]]s like [[Activation Function#ReLU (Rectified Linear Unit) Activation Function|Relu]], [[Activation Function#Sigmoid Activation Function|Sigmoid]] and others.
- Uses [[Backward Propagation]] to adjust weights by minimizing the loss function via [[Gradient Descent]]
- Learns patterns from data through supervised or unsupervised training.
- Capable of generalizing learned patterns to new, unseen data.
## Building Block: Neuron
- Building block is called **Neuron**:
	-  ![[single neuron NN.png]]
- Each node (neuron) performs a weighted sum of inputs followed by an activation function.
	1. Compute a weighted sum of the inputs: $z = W^Tx+b$
	2. Perform a nonlinear transformation (activation): $a = h(z)$
- ==**IMPORTANT:**== 
	- Using a **non-linear activation function** in neural networks is crucial. 
	- If we only use linear functions, even with multiple neurons, the overall output will remain linear, making additional neurons ineffective. 
	- This limitation means we cannot model complex, non-linear patterns in data. 
	- To enable the network to learn non-linear relationships, we use non-linear activation functions like **tanh** or **ReLU** in the transformation layers.
- Connections between neurons have associated weights, which are adjusted during training.
- This single structure named as **[[The Perceptron]]**
- Deep Neural networks most of the time has low bias and high variance.
	- This is named as [[Overfitting]] which can be solved one of the methods of [[Regularization]]
## Architecture Types:
- **[[Multi-Layer Perceptrons (MLPs)]]**
- **[[Convolutional Neural Networks]]**
- **[[Recurrent Neural Networks]]**
- **[[Transformers]]**
- **[[Autoencoders]]**
- **[[Generative Models]]**
- [[Graph Neural Networks (GNNs)]]
## Optimization
### Challenges in Neural Networks
#### Non-Convexity:
- **Hessian Matrix**:
	- In non-convex functions, Hessian $H(\theta) = \nabla^2 f(\theta)$ can have both positive and negative eigenvalues, complicating optimization.
    - Inverse of $H$ may not exist; even if it does, $-H(\theta)^{-1} \nabla f(\theta)$ may not ensure descent
    - So it might not reduce the cost function.
- **Local Minima**:
	- Non-convex landscapes can have multiple local minima.
	- Poor local minima are uncommon in practice for deep models.
	- **Weight Space Symmetry**:
	    - Swapping weights of symmetric units yields the same predictions, making the model non-identifiable. 
	    - This leads to multiple equivalent local minima with the same performance.
- **Saddle Points**:
	- Points where some directions have positive curvature and others negative
		- mixed eigenvalues in $H$
    - Common in high-dimensional spaces, especially at low cost.
    - Gradients near saddle points are small, which isn’t a major issue for first-order methods like [[Gradient Descent]].
    - Saddle points can attract second-order methods (like Newton's method), reducing their effectiveness.
![[newtons_methods_sadle_point_problem.png]]
#### Large Datasets:
- **Gradient Computation**:
	- Large datasets require computing gradients across all data points, which is computationally heavy.
    - Exact gradient $g_k = \nabla_\theta f(\theta)$ is summed over all $n$ points:
      $$
      g_k := \nabla_\theta f(\theta) = \frac{1}{n} \sum_{i=1}^n \nabla_\theta L(m(x^{(i)}; \theta), y^{(i)})
      $$
    - As $n$ grows, computing the full gradient is expensive, often requiring [[Stochastic Gradient Descent (SGD)]] (SGD)
#### High Dimensionality:
- **Hessian Matrix**:
	- The Hessian $H(\theta) = \nabla^2_\theta f(\theta)$ is a $d \times d$ matrix (with $d$ as the number of parameters).
      $$
      H(\theta) := \nabla^2_\theta f(\theta) = \frac{1}{n} \sum_{i=1}^n \nabla^2_\theta L(m(x^{(i)}; \theta), y^{(i)})
      $$
    - Calculating and storing $H$ is infeasible in high-dimensional networks due to its size and computational cost.
#### Structure of the Network:
- **Parameter Initialization**:
	- Proper [[Parameter Initialization]] is crucial to prevent issues like vanishing or exploding gradients, which can hinder optimization.
- **Cliffs**:
    - Cliffs are steep drops in optimization landscape, caused by multiplying large weights together.
    - Large gradients near cliffs can lead to overshooting and divergence. 
    - **Gradient clipping** is used to limit gradient size and prevent instability.
	    - When the gradient’s magnitude exceeds a predefined threshold,
	    - It is **“clipped”** or scaled down to this threshold value.
- **Vanishing and Exploding Gradients**:
	- **Vanishing Gradients**: 
		- Small gradients cause slow learning or stagnation in earlier layers.
    - **Exploding Gradients**: 
	    - Large gradients cause unstable updates and can lead to divergence.
### Gradient Based Optimization
- **[[Gradient Descent#Batch Gradient Descent|Batch Gradient Descent]]**: 
	- Uses the entire dataset to calculate the gradient at each step, providing an accurate direction but making updates slower and computationally expensive for large datasets.
- **[[Stochastic Gradient Descent (SGD)|Stocastic Gradient Descent]]**: 
	- Updates parameters using a batch of data points at a time, making each update faster and adding noise, which can help escape local minima but makes convergence noisier.
==**Note**==
- The learning rate ($\alpha$) is a crucial hyperparameter used during backpropagation and must be chosen carefully.
	- If $\alpha$ is too large, the algorithm may overshoot the optimal position, failing to converge.
	- If $\alpha$ is too small, the algorithm may converge very slowly to the optimal position.
	- To optimize $\alpha$, various algorithms are used: [[Learning Rate Schedules]].
