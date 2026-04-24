#DeepLearning 
## Definition:
- Teacher forcing is a design pattern for [[Recurrent Neural Networks|RNNs]].
- The actual output from the training data is used as the next input, instead of the model’s predicted output.
- It accelerates convergence and reduces training complexity for sequence-based models by providing ground truth inputs at each step.
- It converge faster than [[Backpropagation Through Time (BPTT)|BPTT]] but might led to exposure bias.
## Process:
![[Attachments/teacher_forcing.png]]
- **During Training**:
    - At each time step, instead of feeding the model's predicted output $\hat{y}^{(t)}$ back as the input for the next time step, the true target $y^{(t)}$ from the training data is used.
    - This allows the network to focus on learning patterns in the sequence without compounding errors.
$$
\begin{equation}
	\begin{aligned}
	a^{(t)} &= b + Wy^{(t-1)} + Ux^{(t)} \\
	h^{(t)} &= tanh(a^{(t)})\\ 
	o^{(t)} &= c + Vh^{(t)}\\
	\hat{y}^{(t)} &= softmax(o^{(t)})
	\end{aligned}
\end{equation}
$$
- **During Inference**:
    - The model generates outputs autonomously by using its own predictions $\hat{y}^{(t)}$ as inputs for subsequent steps, as the ground truth $y^{(t)}$ is not available.
## Challenges:
- **Exposure Bias**:
    - The model relies heavily on the ground truth during training and may struggle during inference when it needs to rely on its own predictions.
    - This mismatch between training and inference scenarios can lead to poor generalization.
## Advantages:
- Speeds up training by providing the correct input at each time step
	- Reducing cumulative prediction errors.
- Helps the model learn dependencies in the sequence more effectively in the early stages of training.