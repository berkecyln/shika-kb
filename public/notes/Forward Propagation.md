#DeepLearning
## Definition:
- Forward propagation is the process of calculating the output of a [[Neural Networks|Neural Network]] by sequentially applying linear transformations and [[Activation Function]]s from the input layer through the hidden layers to the output layer.
- $d$ = number of features
- $m$ = number of data point (batch size)
- In each layer function $g(z)$ is called [[Activation Function]] and its choice depends on the task.
## Process:
==Reminder:== If dimensions of X designed as $(m \times d)$ then formula for Z becomes $Z^{[l]} = W^{[l]} X + b^{[l]}$
- Tenser flow use this type of notation
- In this situation:
	- Dimensions of $W^{[l]}$: $(n^{[l-1]} \times n^{[l]} )$
	- Dimensions of $H^{[l]}$: $(m \times n^{[l]})$
 ==Important:== Biases may be initialized to zero or small positive values but its important to initialize **weights to small random values**.
### Input Layer:
- **Input**: $X = H^{[0]}$ 
- **Weights**: $W^{[1]}$ 
- **Bias**: $b^{[1]}$
- $\large n^{[l]}$: Number of neurons in the $l^{th}$ hidden layer
$$
Z^{[1]} = W^{[1]^T} X + b^{[1]}
$$
 $$
 H^{[1]} = g^{[1]}(Z^{[1]})
 $$
- **Dimensions:**
	- Dimensions of $W^{{[1]}^T}$: $(n^{[1]} \times d)$
	- Dimensions of $X^{[1]}$: $(d \times m)$
	- Dimensions of $b^{[1]}$: $(n^{[1]} \times 1)$
		- Broadcasted to $(n^{[l]} \times m)$ to match the batch size
	- Dimensions of $Z^{[1]}$: $(n^{[1]} \times m)$
	- Dimensions of $H^{[1]}$: $(n^{[1]} \times m)$
### Hidden Layers
-  For each hidden layer $l$, where $l = 2, \dots, L-1$:
- **Weights**: $W^{[l]}$
- **Bias**: $b^{[l]}$
- **$n^{[l]}$**: Number of neurons in the $l^{th}$ hidden layer
	$$
   Z^{[l]} = W^{[l]^T} H^{[l-1]} + b^{[l]}
$$   $$
H^{[l]} = g^{[l]}(Z^{[l]})
$$
- **Dimensions**:
	- Dimensions of $W^{{[l]}^T}$ : $(n^{[l]} \times n^{[l-1]})$
	- Dimensions of $H^{[l-1]}$: $(n^{[l-1]} \times m)$
	- Dimensions of $b^{[l]}$: $(n^{[l]} \times 1)$
		- Broadcasted to $(n^{[l]} \times m)$ to match the batch size
	- Dimensions of $Z^{[l]}$: $(n^{[l]} \times m)$
	- Dimensions of $H^{[l]}$: $(n^{[l]} \times m)$
### Output Layer:
- For the final output layer $L$:
- **Weights**: $W^{[L]}$
- **Bias**: $b^{[L]}$
- **$c$**: Number of neurons in the output layer

   $$
   Z^{[L]} = W^{[L]^T} H^{[L-1]} + b^{[L]}
   $$
   $$
   H^{[L]} = g^{[L]}(Z^{[L]})
   $$

- **Dimensions**:
     - Dimensions of $W^{[L]}$ : $(c \times n^{[L-1]})$
     - Dimensions of $H^{[L-1]}$: $(n^{[L-1]} \times m)$
     - Dimensions of $b^{[L]}$: $(c \times 1)$ 
	     -  Broadcasted to $(c \times m)$ to match the batch size
     - Dimensions of $Z^{[L]}$: $(c \times m)$
     - Dimensions of $H^{[L]}$: $(c \times m)$
### Where we use $H^{[L]}$ ?
- This $H^{[L]} = \hat{Y}$ which is result of the forward propagation.
- This **$\hat{Y}$** is used as input to the chosen [[Cost Function]], where it is compared to the true target values.
- The output of the cost function indicates how well the network’s predictions align with the actual values.
- To optimize the cost function, we calculate its derivative with respect to each parameter during [[Backward Propagation]], which allows us to adjust **$W$** and **$b$** values to minimize the error.

