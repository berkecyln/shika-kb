#DeepLearning 
## Definition:
- BPTT is an extension of the standard [[Backward Propagation]] algorithm, adapted to train [[Recurrent Neural Networks|RNNs]]. 
- It works by "unfolding" the RNN through time and applying backpropagation to compute [[Gradient Descent|gradients]] across the entire sequence.
## Process:
![[Attachments/BPTT.png]]
- **Unfold the RNN**: 
    - The RNN is unrolled across all time steps of the sequence, effectively creating a feedforward network where each time step corresponds to a layer.
    - The same weights are shared across all time steps, which ensures parameter efficiency.
- **Forward Pass**:
	$$
	\begin{equation}
		\begin{aligned}
		a^{(t)} &= b + Wh^{(t-1)} + Ux^{(t)} \\
		h^{(t)} &= tanh(a^{(t)})\\ 
		o^{(t)} &= c + Vh^{(t)}\\
		\hat{y}^{(t)} &= softmax(o^{(t)})
		\end{aligned}
	\end{equation}
$$
    - Where:
	    - $W$: Weight matrix for the **hidden (recurrent)** state connection. 
	    - $U$: Weight matrix for the **input**-to-hidden connection.
	    - $V$: Weight matrix for the hidden-to-**output** connection. 
	    - $b$: Bias for the hidden layer. 
	    - $c$: Bias for the output layer. 
- **Backward Pass**:
    - Compute the error (loss) at each time step.
    - Use the chain rule of differentiation to propagate errors backward through time, from the last time step to the first, to compute gradients for each weight.
- **Parameter Updates**:
    - Accumulate the gradients over all time steps and update the shared parameters (weights and biases) using gradient descent.
## Challenges:
- **Vanishing and Exploding Gradients**:
    - Gradients can shrink (vanish) or grow exponentially (explode) as they are propagated through many time steps, making it difficult to learn long-term dependencies.
    - Solution: **Turncated BPTT:**
	    - Forward pass is same buy in backward pass turncate the gradient after fixed interval.
    - Solutions: Use gating mechanisms like in [[LSTM]]s or [[GRUs]], or gradient clipping.
- **Computational Cost**:
    - BPTT is computationally expensive because it involves backpropagating errors through all time steps of a sequence.
- **Memory Requirements**:
    - BPTT requires storing activations and gradients for all time steps during both the forward and backward passes, which can be memory-intensive for long sequences.