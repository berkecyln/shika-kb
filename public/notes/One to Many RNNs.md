#DeepLearning 
## Definition: 
- One-to-Many RNNs is one of the design patterns of [[Recurrent Neural Networks]]
- They generate a sequence of outputs from a single input. 
- These are used when a single input (like an image or concept) is expanded into a series of outputs.
## Process:
![[Attachments/one-to-many.png]]
- Provide a single input $x$ at the initial step.
- Compute the hidden state $h^{(t)}$ for each time step.
- At each time step, $y^{(t)}$ act as a target for previous step $L^{(t-1)}$ and input for current step $h^{(t)}$.
- **Possible Forward Propagation:**
	$$
\begin{equation}
	\begin{aligned}
	a^{(t)} &= b + Wh^{(t-1)} + Uy^{(t)} + Rx \\
	h^{(t)} &= tanh(a^{(t)})\\ 
	o^{(t)} &= c + Vh^{(t)}\\
	\hat{y}^{(t)} &= softmax(o^{(t)})
	\end{aligned}
\end{equation}
$$
	- Where:
	    - $R$: Weight matrix for the **input**-to-hidden state connection. 
	    - $W$: Weight matrix for the **hidden (recurrent)** state connection. 
	    - $U$: Weight matrix for the **ground truth**-to-hidden connection.
	    - $V$: Weight matrix for the hidden-to-**output** connection. 
	    - $b$: Bias for the hidden layer. 
	    - $c$: Bias for the output layer. 
## Applications:
- **Image Captioning**:
	- Generating a sequence of words describing an image.
- **Video Frame Prediction**: 
	- Predicting a sequence of frames starting from a single frame.

