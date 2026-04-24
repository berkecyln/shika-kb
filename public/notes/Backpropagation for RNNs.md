#DeepLearning 
## Definition:
- Backpropagation in [[Recurrent Neural Networks|RNNs]] is based on [[Backpropagation Through Time (BPTT)]]
- BPTT extends the standard [[Backward Propagation]] algorithm to handle the sequential nature of RNNs.
- This technique unrolls the recurrent neural network (RNN) across all time steps, creating a computational graph where each time step acts as a layer. Gradients are calculated over this graph and shared across time steps due to parameter sharing in RNNs.
## Process
- **Unroll the RNN**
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
### Backward Pass:
   - The **loss** $L$:
$$
L = \sum_{t=1}^{\tau} L^{(t)}
$$
$$
\frac{\partial L}{\partial L^{(t)}} =1
$$
	- It **does not mean the gradient of the total loss is always 1**.
	- It **only says** that the contribution of the loss at time $t$ to the total loss $L$ is **exactly itself** because $L^{(t)}$ is a part of the sum.

- **Gradient Calculation:**
	- Gradients for outputs:
 $$
 \nabla_{o^{(t)}} L = \frac{\partial L}{\partial o_i^{(t)}} = \frac{\partial L}{\partial L^{(t)}} \frac{\partial L^{(t)}}{\partial o_i^{(t)}}
 $$
	- Gradient for last hidden layer:
$$
 \nabla_{h^{(\tau)}} L = \left(\frac{\partial o^{(\tau)}}{\partial h^{(\tau)}}\right)^T \frac{\partial L}{\partial o_i^{(t)}} = V^T \nabla_{o^{(\tau)}} L
 
$$
	- Gradients for hidden states:
     $$
     \nabla_{h^{(t)}}L = \left(\frac{\partial h^{(t+1)}}{\partial h^{(t)}}\right)^T \frac{\partial L}{\partial h^{(t+1)}} + \left(\frac{\partial o^{(t)}}{\partial h^{(t)}}\right)^T \frac{\partial L}{\partial o^{(t)}} = W^\top \nabla_{h^{(t+1)}} L + V^\top \nabla_{o^{(t)}} L
     $$
- ==Note:== Hidden states have two contributors: the current output $o^{(t)}$ and the future hidden state $h^{(t+1)}$
	- Gradients for parameters:
		- We sum over all rolled-out time steps $t =(1,\dots, \tau)$ for each parameter $(W,U,V,b,c)$
 $$
 \begin{aligned}
 \nabla_{W} L &= \sum_{t} \nabla_{h^{(t)}} L (h^{(t-1)})^\top \\
 \nabla_{U} L &= \sum_{t} \nabla_{h^{(t)}} L (x^{(t)})^\top \\
 \nabla_{V} L &= \sum_{t} \nabla_{o^{(t)}} L (h^{(t)})^\top \\
 \nabla_{b} L &= \sum_{t} \nabla_{h^{(t)}} L \\
 \nabla_{c} L &= \sum_{t} \nabla_{o^{(t)}} L
 \end{aligned}
 $$
## Truncated BPTT:
- In real life applications propagation of the gradient through all previous nodes $h^(t)$ of unrolled graph is expensive and potentially unstable
	- Led to vanishing/exploiting gradient problem in standart BPTT.
- Solution: **Truncated BPTT**
	- Limits the backward pass to a fixed number of time steps instead of the entire sequence.
	- **Procedure:**
		 - Forward pass computes activations for the entire sequence.
		 - Backward pass computes gradients only for the last $k$ time steps, discarding earlier steps.
![[Attachments/bptt_vs_tuncated_bptt.png]]
