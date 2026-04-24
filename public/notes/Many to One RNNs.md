#DeepLearning
## Definition: 
- Many-to-One RNNs is one of the design patterns of [[Recurrent Neural Networks]] 
- They used to map a sequence of inputs to a single output. 
- These are useful when the goal is to analyze the entire sequence and generate a single prediction or conclusion.
## Process:
![[Attachments/many_to_one.png]]
- Input a sequence of data points $x^{(t)}$ over time.
- Pass the sequence through hidden states $h^{(t)}$, which accumulate contextual information from previous steps.
- At the final time step, generate a single output $y^{(\tau)}$ based on the last hidden state $h^{(\tau)}$.
- **Possible Forward Propagation:**
	- If $x^{(\tau)}$:
	$$
\begin{equation}
	\begin{aligned}
	a^{(\tau)} &= b + Wh^{(\tau-1)} + Ux^{(\tau)} \\
	h^{(\tau)} &= tanh(a^{(\tau)})\\ 
	o^{(\tau)} &= c + Vh^{(\tau)}\\
	\hat{y}^{(\tau)} &= softmax(o^{(\tau)})
	\end{aligned}
\end{equation}
$$
	- Else:
	$$
\begin{equation}
	\begin{aligned}
	a^{(t)} &= b + Wh^{(t-1)} + Ux^{(t)} \\
	h^{(t)} &= tanh(a^{(t)})\\ 
	\end{aligned}
\end{equation}
$$
	- Where:
		- $\huge \tau$: Final step of input sequence
	    - $W$: Weight matrix for the **hidden (recurrent)** state connection. 
	    - $U$: Weight matrix for the **ground truth**-to-hidden connection.
	    - $V$: Weight matrix for the hidden-to-**output** connection. 
	    - $b$: Bias for the hidden layer. 
	    - $c$: Bias for the output layer. 
## Applications:
- **Sentiment Analysis**: 
	- Predicting the sentiment (positive/negative) of a text.