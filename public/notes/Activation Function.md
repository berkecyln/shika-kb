#DeepLearning #MachineLearning 
## Definition:
- An **activation function** is a mathematical function applied to the output of each neuron in a [[Neural Networks]] , introducing non-linearity to the model. 
- This non-linearity is essential for neural networks to model complex relationships in data, as it allows the network to approximate non-linear functions, learn intricate patterns, and make complex decisions.
- [[Normalization Layers]] can e used to tune output of these functions to prevent exploding or vanishing gradient.
## Types:

### Sigmoid Activation Function
- **Definition**: 
	- The sigmoid function maps input values to a range between 0 and 1. 
	- It’s commonly used for binary classification problems.
$$
\sigma(x) = \frac{1}{1 + e^{-x}}
$$![[Attachments/sigmoid.png|600]]
- **Advantages**:
	- Smooth gradient, helping gradient-based optimization.
	- Outputs values between 0 and 1, making it interpretable as probabilities.
- **Disadvantages**:
	- **Vanishing Gradient Problem**: 
		- For very large or very small inputs, the gradient becomes close to zero.
		- Slows down training.
	- Outputs are not zero-centered, which can lead to slower convergence.
- **When to Use**:
	- Suitable for the output layer in binary classification tasks.
---
### Tanh (Hyperbolic Tangent) Activation Function
- **Definition**: 
	- The tanh function maps input values to a range between -1 and 1, making it zero-centered.
$$
\tanh(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}}
$$
![[tanh.png]]
- **Advantages**:
	- Zero-centered output, helping to mitigate convergence issues.
	- Steeper gradient than sigmoid, which can lead to faster learning.
- **Disadvantages**:
	- **Vanishing Gradient Problem**: Similar to sigmoid, large or small inputs push gradients towards zero.
- **When to Use**:
	- Suitable for the output layer in binary classification tasks.
	- Often used in hidden layers for models requiring zero-centered data (like RNNs).
---
### Linear Activation Function
- **Definition**: 
	- The linear function is simply the identity function.
	- It returns the input as the output without any non-linearity.
$$
f(x) = x
$$
![[linear.png]]
- **Advantages**:
	- Simple to compute.
	- Can represent linear relationships.
- **Disadvantages**:
	- Can’t capture non-linear relationships.
	- When stacked, the network is effectively linear, regardless of the number of layers.
- **When to Use**:
	- Useful in the output layer for **regression tasks** where predictions are real values.
---
### ReLU (Rectified Linear Unit) Activation Function
- **Definition**: 
	- ReLU is the most popular activation function for hidden layers in deep networks. 
	- It outputs the input if positive and zero otherwise.
$$
f(x) = \max(0, x)
$$
![[ReLU.png]]
- **Advantages**:
	- Solves the vanishing gradient problem by maintaining gradients for positive values.
	- Computationally efficient, as it requires only a thresholding at zero.
- **Disadvantages**:
	- **Dead Neurons**: 
		- Neurons can "die" during training, meaning they always output zero and stop learning if they receive negative inputs.
	- Non-zero centered output.
- **When to Use**:
	- Commonly used in the hidden layers of convolutional and [[Multi-Layer Perceptrons (MLPs)]]networks.
---
### PReLU (Parametric ReLU)
- **Definition**: 
	- PReLU is a variation of ReLU where the negative slope is learned as a parameter.
	- Also called "**Leaky ReLU**"

$$
f(x) = \begin{cases} 
      x & \text{if } x > 0 \\
      a \cdot x & \text{if } x \leq 0 
   \end{cases}
$$
	- where $a > 0$ is a learnable parameter. controlling the slope of negative part.
![[PReLU.png]]
- **Advantages**:
	- Allows the network to learn the most suitable slope for negative values.
		- More flexible than ReLU.
	- Can avoid the dead neuron problem seen in ReLU.
- **Disadvantages**:
	- Adds additional parameters to learn, increasing model complexity.
- **When to Use**:
	- Useful in deep networks where the dead neuron problem is prominent.
---
### ELU (Exponential Linear Unit)
- **Definition**: 
	- ELU introduces a smooth curve for negative values, allowing small negative outputs.
$$
f(x) = \begin{cases} 
      x & \text{if } x > 0 \\
      \alpha \cdot (e^x - 1) & \text{if } x \leq 0 
   \end{cases}
$$
	- where $\alpha > 0$ controls the saturation for negative x.
![[ELU.png]]
- **Advantages**:
	- Produces negative values, which helps center the activations around zero.
	- Smooth gradient for negative inputs, unlike ReLU.
- **Disadvantages**:
	- Computationally more expensive than ReLU due to the exponential calculation.
	- Requires an additional hyperparameter, $\alpha$.
- **When to Use**:
	- Suitable for deep networks where zero-centered activations are beneficial, and computational resources allow.
---
### GELU (Gaussian Error Linear Unit)
- **Definition**: 
	- GELU combines properties of ReLU and Gaussian distributions. 
	- It approximates activation by a smooth curve, multiplying the input by the cumulative distribution function of the Gaussian.
$$
f(x) = x \cdot \Phi(x)
$$
	- where $\Phi(x)$ is the cumulative distribution function of the standard Gaussian.
![[GELU.png]]
- **Advantages**:
	- Smooth and differentiable, improving gradient flow.
	- Achieves state-of-the-art performance in many models, such as Transformers.
- **Disadvantages**:
	- More computationally expensive due to the Gaussian function.
	- Adds complexity and might be harder to interpret.
- **When to Use**:
	- Often used in Transformer architectures and networks requiring smooth non-linearities, like BERT.
---
### Swish Activation Function
- **Definition**: 
	- Swish is a self-gated activation function, combining properties of sigmoid and identity functions.
	- Emerge from a optimization process.
$$
f(x) = x \cdot \sigma(x) = \frac{x}{1 + e^{-x}}
$$
![[swish.png]]
- **Advantages**:
	- Smooth and non-monotonic, which can improve model performance.
	- Outperforms ReLU in deep models, particularly with deep networks.
- **Disadvantages**:
	- More computationally complex than ReLU.
	- Non-zero centered, which might slow down convergence.
- **When to Use**:
	- Suitable for deep networks, particularly when additional computational resources are available.
---
### Softmax Activation Function
- **Definition**: 
	- The **softmax** function is typically used in the output layer of neural networks for **multi-class classification**. 
	- It converts the raw output values (logits) into probabilities that sum to 1, making it easy to interpret as the probability distribution over multiple classes.
	- The formula for the softmax function applied to each element $z_i$ in an output vector $z = [z_1, z_2, \dots, z_n]$ is:

$$
\sigma(z_i) = \frac{e^{z_i}}{\sum_{j=1}^{n} e^{z_j}}
$$

	- where  $n$ is the number of classes.

- **Advantages**:
	- Provides a probability distribution over multiple classes.
	- Useful for multi-class classification tasks.
- **Disadvantages**:
	- Sensitive to large input values (logits), which can lead to vanishing gradients.
	- Computationally more expensive than some other activation functions due to the exponentials and normalization step.
- **When to Use**:
	- Typically used in the **output layer** for **multi-class classification** tasks.
### Some new activation functions to check:
- [FTSwish and FTSwish+](https://lessw.medium.com/comparison-of-activation-functions-for-deep-learning-initial-winner-ftswish-f13e2621847)
- LiSHT
- TRelu
- [Mish](https://krutikabapat.github.io/Swish-Vs-Mish-Latest-Activation-Functions/) 
## Summary Table

| Activation Function | Formula                                                             | Advantages                                           | Disadvantages                                        | When to Use                                           |
| ------------------- | ------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------------- |
| **Sigmoid**         | $$\frac{1}{1 + e^{-x}}$$                                            | Smooth gradient, outputs 0-1 probabilities           | Vanishing gradient, not zero-centered                | Output layer for binary classification                |
| **Tanh**            | $$\frac{e^x - e^{-x}}{e^x + e^{-x}}$$                               | Zero-centered, faster learning than sigmoid          | Vanishing gradient                                   | Hidden layers needing zero-centered activations       |
| **Linear**          | $$f(x) = x$$                                                        | Simple, useful for regression                        | Can’t capture non-linear relationships               | Output layer for regression tasks                     |
| **ReLU**            | $$\max(0, x)$$                                                      | Efficient, reduces vanishing gradient                | Dead neurons, non-zero centered                      | Hidden layers in CNNs, MLPs                           |
| **PReLU**           | $$x \text{ if } x > 0$$$$a \cdot x \text{ if } x \leq 0$$           | Learns negative slopes, avoids dead neurons          | Adds parameters, complexity                          | Deep networks with dead neuron issues                 |
| **ELU**             | $$x \text{ if } x > 0$$$$a \cdot (e^x-1) \text{ if } x \leq 0$$<br> | Zero-centered, smooth for negatives                  | Expensive, requires $\alpha$                         | Deep networks benefiting from zero-centered outputs   |
| **GELU**            | $$x \cdot \Phi(x)$$                                                 | Smooth, enhances gradient flow                       | Computationally intensive                            | Transformers, NLP models                              |
| **Swish**           | $$x \cdot \sigma(x)$$                                               | Smooth, effective for deep models                    | More complex, non-zero centered                      | Deep networks with sufficient computational resources |
| **Softmax**         | $$\frac{e^{z_i}}{\sum_{j=1}^{n} e^{z_j}}$$                          | Outputs probabilities for multi-class classification | Sensitive to large logits, computationally intensive | Output layer for multi-class classification           |
