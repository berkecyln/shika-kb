#DeepLearning
## Definition:

- The **Perceptron** is a type of linear classifier used as the building block of [[Neural Networks]]. 
- Introduced by Frank Rosenblatt in the 1950s, it is essentially a model that makes binary classifications by learning to separate data into two classes.
- Can only model linearly separable functions
- It has 0 (zero) hidden layers.
- If we add multiple layers they are become a [[Multi-Layer Perceptrons (MLPs)]]
- In its simplest form, a perceptron:
	1. Takes multiple inputs.
	2. Applies weights to each input.
	3. Sums the weighted inputs and applies an activation function to determine the output.
	![[Attachments/perceptron.png]]

## Perceptron Model
- Given a set of inputs $x = (x_1, x_2, ..., x_n)$ and corresponding weights $w = (w_1, w_2, ..., w_n)$, the perceptron computes an output $y$ using the following steps:
1. **Weighted Sum**: 
	* The perceptron computes a weighted sum of the inputs:
	$$
   z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n + b = \sum_{i=1}^{n} w_i x_i + b
   $$
     -  $b$  = **bias** term. The bias shifts the decision boundary, allowing the perceptron to correctly classify data that isn’t centered around the origin.
2. **Activation Function**: 
	- The weighted sum $z$ is passed through an activation function to produce the output
	- Uses [[Activation Function#Sigmoid Activation Function]]:
   $$
   h = \frac{1}{1 + exp(-z)}
   $$
