#DeepLearning  
## Definition:
- Backward propagation is the process of updating the weights and biases of a [[Neural Networks]] by calculating the gradient of the [[Cost Function]] with respect to each parameter, moving backward from the output layer to the input layer.
- This process uses the chain rule to compute [[Gradient Descent]] layer by layer to minimize the cost function by adjusting weights and biases.
- Learning rate ($\alpha$) is applied to scale the gradient updates, controlling the step size during optimization.
- The learning rate ($\alpha$) is a hyperparameter that can be optimized using [[Learning Rate Schedules]].
- $d$ = number of input features
- $m$ = batch size (number of data points)
- $n^{[l]}$ = number of neurons in layer $l$

## Process:
- Output layer of forward propagation -> input layer of backward propagation -> update weights.
### Error Gradient:
- Take the derivative of the [[Cost Function]], computed at the end of [[Forward Propagation]], with respect to each weight and bias in the network.
$$
\frac{\partial J}{\partial \hat{Y}} = \frac{1}{n} (\hat{Y} - Y)
$$
### Output Layer:
- Gradient of Cost with Respect to $Z^{[L]}$:
 $$
 \frac{\partial J}{\partial Z^{[L]}} = \frac{\partial J}{\partial \hat{Y}} \odot g'^{[L]}(Z^{[L]}) = \frac{1}{n} (\hat{Y} - Y) \odot g'^{[L]}(Z^{[L]})
 $$
	- The Hadamard product ($\odot$) denotes element-wise multiplication.
- Gradient of Cost with Respect to Weights $W^{[L]}$:
 $$
 \frac{\partial L}{\partial W^{[L]}} = H^{[L-1]^T} \frac{\partial L}{\partial Z^{[L]}}
 $$
- Gradient of Cost with Respect to Biases $B_1$:
 $$
 \frac{\partial L}{\partial B^{[L]}} = 1_{n \times n} \frac{\partial L}{\partial Z^{[L]}}
 $$
	- Here, $1_{n \times n}$ is a matrix of ones, used to sum gradients across the batch.
- **Dimensions**:
	- Dimensions of $\frac{\partial L}{\partial W^{[L]}}$: $( n^{[L-1]}\times n^{[L]})$
	- Dimensions of $\frac{\partial L}{\partial B^{[L]}}$: $(n^{[L]} \times 1)$
	- Dimensions of $\frac{\partial L}{\partial Z^{[L]}}$: $(n^{[l]} \times m)$

### Hidden Layers:
- For each hidden layer -> moving backward from the output layer to the first hidden layer
- Gradient of Cost with Respect to $H^{[l]}$:
 $$
 \frac{\partial L}{\partial H^{[l]}} = \frac{\partial L}{\partial Z^{[l+1]}} W^{[l+1]^T}
 $$
- Gradient of Cost with Respect to $Z^{[l]}$:
 $$
 \frac{\partial L}{\partial Z^{[l]}} = \frac{\partial L}{\partial H^{[l]}} \odot g'^{[l]}(Z^{[l]})
 $$
- Gradient of Cost with Respect to Weights $W_0$:
 $$
 \frac{\partial L}{\partial W^{[l]}} = H^{[l-1]^T} \frac{\partial L}{\partial Z^{[l]}}
 $$
	 - If its the first layer $H^{[l-1]^T} = X^T$
- Gradient of Cost with Respect to Biases $B^{[l]}$:
 $$
 \frac{\partial L}{\partial B^{[l]}} = 1_{n \times n} \frac{\partial L}{\partial Z^{[l]}}
 $$
- **Dimensions**:
	- Dimensions of $\frac{\partial l}{\partial W^{[l]}}$: $( n^{[l-1]}\times n^{[l]})$
     - Dimensions of $\frac{\partial L}{\partial B^{[l]}}$: $(n^{[l]} \times 1)$
     - Dimensions of $\frac{\partial l}{\partial Z^{[l]}}$: $(n^{[l]} \times m)$

### Gradient Updates:
- After calculating the gradients for each layer, $W$ and $B$ are updated using [[Gradient Descent]].
   $$
   W^{[l]} = W^{[l]} - \alpha \cdot \frac{\partial L}{\partial W^{[l]}}
   $$
   $$
   B^{[l]} = B^{[l]} - \alpha \cdot \frac{\partial L}{\partial B^{[l]}}
   $$
   - The learning rate ($\alpha$) is a hyperparameter that can be optimized using [[Learning Rate Schedules]].
### Skip Connections:
![[Attachments/skipconnetions.png]]