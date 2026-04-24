#DeepLearning 
## Definition:
- A **Bidirectional RNN (BiRNN)** is one of the design patterns of [[Recurrent Neural Networks]] 
- They processes sequence data in both forward and backward directions to capture context from both past and future time steps.
- It uses two separate hidden states for each time step: 
	- one for forward processing
	- one for backward processing
## Process:
![[Attachments/bidirectional_rnn.png]]
- **Structure**:
    - Two RNNs are used: 
	    - One processes the sequence from $t=1$ to $t=\tau$ 
	    - Other processes it from $t=\tau$ to $t=1$
    - The outputs from the forward and backward RNNs are concatenated at each time step:
	    - $o^{(t)} = [h^{(t)}; g^{(t)}]$ 
		    - $g^{(t)}$ for backward information flow
		    - $h^{(t)}$ for forward information flow
- **Forward Pass**:
    - The forward RNN computes: $h^{(t)} = f(h^{(t-1)}, x^{(t)})$
    - The backward RNN computes: $g^{(t)} = f(g^{(t+1)}, x^{(t)})$
    - Outputs from both directions are combined to make predictions.
## Advantages:
- **Context Capture**:
    - Allows the model to capture dependencies from both past and future inputs.
    - Particularly useful in tasks where the output at each time step depends on the entire sequence 
	    - speech recognition, language modeling
## Challenges:
- **Increased Complexity**:
    - Requires more computation and memory since two RNNs are processed simultaneously.
- **Latency**:
    - Backward pass requires knowledge of the entire sequence, which may introduce latency in real-time applications.