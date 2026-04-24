#DeepLearning 
## Definition: 
- Many-to-Many RNNs one the design patterns of [[Recurrent Neural Networks]]
- Used to map a sequence of inputs to a sequence of outputs. 
- These are often used in applications where every input corresponds to an output, possibly with a different length.
## Process:
![[Attachments/many-to-many.png]]
- Input a sequence of data $x^{(t)}$.
- Generate hidden states $h^{(t)}$ for each input step.
- Produce outputs $y^{(t)}$ at each step, conditioned on the current hidden state.
- **Possible Forward Propagation:** 
	$$
	\begin{equation}
		\begin{aligned}
		a^{(t)} &= b + Wh^{(t-1)} + Ux^{(t)} + Ry^{(t-1)} \\
		h^{(t)} &= tanh(a^{(t)})\\ 
		o^{(t)} &= c + Vh^{(t)}\\
		\hat{y}^{(t)} &= softmax(o^{(t)})
		\end{aligned}
	\end{equation}
$$
    - Where:
	    - $W$: Weight matrix for the **hidden (recurrent)** state connection. 
	    - $U$: Weight matrix for the **input**-to-hidden connection.
	    - $R$: Weight matrix for the **ground truth**-to-hidden connection.
	    - $V$: Weight matrix for the hidden-to-**output** connection. 
	    - $b$: Bias for the hidden layer. 
	    - $c$: Bias for the output layer. 
## Variants:
- **Equal Length Mapping**: 
	- Input and output sequences have the same length (e.g., video frame classification).
- **Unequal Length Mapping**: 
	- Input and output sequences differ in length (e.g., machine translation).
## Applications:
- **Video Frame Classification**: 
	- Classifying each frame of a video.
- **Machine Translation**: 
	- Translating sentences from one language to another.
- **Speech-to-Text**: 
	- Converting spoken words to text in real time.