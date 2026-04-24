#DeepLearning
## Definition:
- A **Multi-Layer Perceptron (MLP)** is a type of feedforward [[Neural Networks]] 
- Also called **Deep feedforward networks** or **feedforward neural networks**.
	- No backward connections or cycles.
	- No intra-layer connections.
- Mathematically it can be shown as:
$$
f = (f^L \circ f^{L-1}\circ \dots \circ f^2\circ f^1)(x) = f^L(f^{L-1}(\dots f^2(f^1(x))))
$$
- There is no feedback connections in which outputs of the model are fed back to itself.
- Consist multiple layers of neurons, including one or more **hidden layers** between the input layer and the output layer. 
- Successive layers are fully-connected
- Unlike the simple [[The Perceptron]], which has no hidden layers and can only solve linearly separable problems, MLPs can model complex, non-linear relationships due to their multi-layer structure and use of **non-linear [[Activation Function]]s**.
- Can represent any Boolean function, but this does not mean that they can learn any function from data.
- When depth of the network increase -> representational capacity also increase.
## MLP Architecture:
- An MLP generally consists of three types of layers:
![[Attachments/MLPs.png]]
- **Input Layer**: 
	- The input layer receives the initial data, with each neuron representing one feature or dimension of the input. 
	- There is no computation here; it’s simply passing the data to the next layer.
- **Hidden Layers**: 
	- One or more hidden layers, where each neuron receives weighted inputs, applies a **non-linear activation function**, and passes the result to the next layer. 
	- The hidden layers enable MLPs to model complex patterns by learning hierarchical features from the data.
	- Computations are performed layer-by-layer
	- ==Important:== biases may be initialized to zero or small positive values but its important to initialize **weights to small random values**.
- **Output Layer**: 
	- The output layer produces the final output i.e $\large \hat{y} := A^{[L]}$
	- Use $\hat{y}$ in suitable [[Cost Function]] to compare result with target value.
	- For classification tasks, this layer often uses a 
		- [[Activation Function#Softmax Activation Function]] (for multi-class classification)
		- [[Activation Function#Sigmoid Activation Function]] (for binary classification)
## Operations in MLP:
- **[[Forward Propagation]]**: 
	- The process of calculating the output of a neural network by passing input data through each layer's weights and activation functions sequentially, from the input layer to the output layer.
- **[[Backward Propagation]]**: 
	- The process of updating a neural network’s weights by calculating gradients of the loss function with respect to each weight, moving from the output layer back through each layer. 
	- These gradients are used with [[Gradient Descent]] to iteratively adjust the weights, minimizing the error.
		- [[Cost Function]] is directly used at the output layer to start the gradient calculation
### Advantages of MLPs
- **Modeling Complex Relationships**: 
	- With multiple layers and non-linear activation functions, MLPs can capture complex, non-linear relationships in data.
- **Universal Approximators**: 
	- MLPs with at least one hidden layer are theoretically capable of approximating any continuous function, given enough neurons and training time.
- **Versatile Applications**:
	- MLPs are widely used in various applications, such as image recognition, natural language processing, and time series prediction.
### Limitations of MLPs
- **Overfitting**: 
	- With many layers and parameters, MLPs are prone to overfitting, especially on small datasets. 
	- [[Regularization]] techniques like **[[Dropout]]** and **weight decay** are often used to mitigate this.
- **Computational Cost**: 
	- Training MLPs can be computationally expensive, particularly with large networks or large datasets.
- **Lack of Temporal Awareness**: 
	- MLPs do not have memory, so they’re not suitable for sequential data (like time series or text) unless combined with recurrent architectures or other methods designed to handle sequences.