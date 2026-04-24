#DeepLearning 
## Definition:
- Recurrent Neural Networks (RNNs) are a type of [[Neural Networks]] in [[Deep Learning]] designed for sequential or time-series data.
- They are Turing-complete
- They process sequential inputs to make predictions or conclusions based on prior inputs.
- ![[Attachments/RNN.png]]
- Allow for cycles in the connectivity graph:
	- Cycles let information persist in the network for some time (state), and provide a time-context or (fading) memory.
	- RNNs are unique due to their **"memory"**, as they use information from previous time steps to influence the current input and output.
	- The hidden state stores information from prior inputs and combines it with the current input at each time step, enabling RNNs to "**remember**" and utilize previous data points for predictions.
	- RNNs [[Parameter Sharing & Tying#Parameter Sharing]] across all time steps, reducing complexity and enabling consistent learning of sequential patterns.
- Basic RNNs face challenges like vanishing gradients, making it hard to capture long-term dependencies in sequences.
- **Single unit in standart RNN:**
	![[Attachments/single_unit_in _rnn.png|500]]
- **Unfolding the hidden state:**
	![[Attachments/RNN_unfolding.png]]
	- At time $t$, the hidden state $h^{(t)}$ is computed using: 
	$$
	\begin{equation}
		\begin{aligned}
		h^{(t)} &= f(h^{(t-1)}, x^{(t)}; \theta) \\
		h^{(t-1)} &= f(h^{(t-2)},x^{t-1},\theta) \\
		h^{(t)} &= f((h^{(t-2)},x^{t-1},\theta), x^{(t)}; \theta)
		\end{aligned}
	\end{equation}
	$$
	- This means it depends on the previous hidden state $h^{(t-1)}$, the current input $x^{(t)}$, and the network parameters $\theta$.
	- Regardless of the length of the sequence, the learned model always uses the same input size for the RNN cell. 
		- This is because the computation at each step only depends on the current input $x^{(t)}$ and the previous hidden state $h^{(t-1)}$.
## Design Patterns:
- **[[Backpropagation Through Time (BPTT)]]**: 
	- A method for training RNNs by unrolling them through time and applying backpropagation across all time steps.
- **[[Teacher Forcing]]**: 
	- A training strategy for RNNs where the ground truth is used as input instead of the model's previous output.
- **[[Many to One RNNs]]**: 
	- Processes multiple input steps to produce a single output, e.g., sentiment analysis.
- **[[One to Many RNNs]]**: 
	- Maps a single input to multiple output steps, e.g., image captioning.
- **[[Many to Many RNNs]]**: 
	- Maps sequences to sequences, e.g., machine translation.
- **[[Bidirectional RNNs]]**: 
	- Processes input sequences in both forward and backward directions for better context capture.
- **[[Encoder Decoder]]**: 
	- A framework for sequence-to-sequence tasks where an encoder compresses the input into a context vector, and a decoder generates the output sequence.
## Challenges:
- **Vanishing and Exploding Gradients**:
    - In RNNs, gradients can shrink (vanish) or grow exponentially (explode) as they are propagated through many time steps.
    - **Vanishing Gradients**:
	    - If $|f'(net)w < 1| \rightarrow$ exponential decrease : slow convergence
        - The gradients become so small that weights stop updating, making it difficult for the model to learn long-term dependencies.
    - **Exploding Gradients**:
	    - If $|f'(net)w > 1| \rightarrow$ exponential increase : oscillating weights
        - The gradients become excessively large, leading to instability and divergence during training.
	- Solution: [[RNNs with Attention]], [[LSTM]]s, [[GRUs]]
- **Solution: Gradient Clipping**
    - A technique to handle exploding gradients by capping the gradient values to a maximum threshold during backpropagation.
    - Ensures stable training and prevents updates from being dominated by very large gradient values.
    - Commonly applied by rescaling the gradients if their norm exceeds a predefined limit.
## Forward Pass:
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
## Backward Pass:
- It follows a similar approach to the [[Backward Propagation]] used in FFNs.  
- However, in [[Backpropagation for RNNs]], the process includes additional weights and connections that are summed over all rolled-out time steps. 
## Models:
- **[[LSTM]]**: 
	- Long Short-Term Memory networks address the vanishing gradient problem by using gates to control the flow of information over long sequences.  
- **[[GRUs]]**: 
	- Gated Recurrent Units are a simplified version of LSTMs, using fewer gates while still managing long-term dependencies.  
- **[[Echo State Networks]]**: 
	- Reservoir-based networks that require minimal training by leveraging a fixed, randomly initialized hidden layer.  
- **[[Neural Turing Machines]]**: 
	- Extend RNNs with an external memory component for tasks requiring complex reasoning and memory management.  
