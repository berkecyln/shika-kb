#DeepLearning 
## Definition:
- LSTMs (Long Short-Term Memory) is one of the model types of [[Recurrent Neural Networks]].
- Aim to solve vanishing gradient problem with different structure
	- Each memory cell has Forget, Input and Output gate
- Very successful and used widely in many applications.
![[Attachments/LSTM.png]]
## Properties: 
- LSTM creates internal variables to streamline and manage further computations effectively.
- It extracts features from the current input and updates its state with relevant information.
- LSTM gates allow it to selectively forget irrelevant features and remember important ones.
- LSTM variables ($C_t,f_t,i_t,O_t$) are specifically designed to perform clear and interpretable roles like remembering, forgetting, and updating information.
	- This structured design often requires less fine-tuning, training and variables.
- LSTM weights are easier to interpret compared to other models.
- Fewer gradient decay problems because information flows by default.
	- The cell state $C_t$ provides a **direct pathway** for information to flow across time steps, bypassing the recurrent layers where vanishing or exploding gradients typically occur.
	- It is like a skip connection.
## Process:
- The main part of the LSTM is Memory Cell, it has Forget, Input and Output gates
- **Forget Gate:**
	- The forget gate decides what information should be discarded or forgotten from the cell state.
	- ![[Attachments/forget_gate.png]]
	- It takes output of previous step hidden state output $h_{(t-1)}$ and current step input $x_t$ and put them to the sigmoid function with $W_f$ and $b_f$.
		- Output is between \[0,1\] and decide how much we forget or remember.
	$$
	f_t = \sigma(W_f \ \cdot \ h_{(t-1)} + W_f \ \cdot \ x_t+b_f)
	$$
- **Input Gate:**
	- The input gate selects which new information is going to be stored in the cell state.
	- ![[Attachments/input_gate.png]]
	- It takes output of previous hidden state output $h_{(t-1)}$ and current step input $x_t$ and put them to the sigmoid function with $W_i$ and $b_i$.
	$$
	i_t = \sigma(W_i \ \cdot \ h_{(t-1)} + W_i \ \cdot \ x_t+b_i)
	$$
	- Also, it takes same parameters with different weight $W_C$ and bias $b_C$ then put them in $\tanh$ function, and create candidate cell state $\tilde{C_t}$
	$$
	\tilde{C_t} = \tanh(W_C \ \cdot \ h_{(t-1)} + W_C \ \cdot \ x_t+b_C)
	$$
- **Cell Update:**
	- The cell state in an LSTM determines how much new information to incorporate and how much to retain, carrying long-term dependencies by preserving context across distant time steps in a sequence.
	- ![[Attachments/cell_state.png]]
	- It takes output of forget gate $f_t$ and multiply with previous cell state $c_{(t-1)}$ (i.e.$f_t \odot C_{t-1}$)
	- Then combines the output input gate $i_t\odot \tilde{C}_t$ with $f_t \odot C_{t-1}$ and get the $C_t$
	$$
	C_t = \underbracket{f_t \odot C_{t-1}}_{\text{retained memory}} + \underbracket{i_t\odot \tilde{C}_t}_{\text{new memory}}
	$$
- **Output Gate**:
	- The output gate controls which information gets encoded into the output $h_t$, of the memory cell.
	- ![[Attachments/output_gate.png]]
	- It takes output of previous step hidden state output $h_{(t-1)}$ and current step input $x_t$ and put them to the sigmoid function with $W_o$ and $b_o$.
	$$
	o_t = \sigma(W_o \ \cdot \ h_{(t-1)} + W_o \ \cdot \ x_t+b_o)
	$$
	- Then it put current cell state $C_t$ to $\tanh$ and multiply with $o_t$ to get current $h_t$
	$$
	h_t = o_t \odot \tanh(C_t)
	$$
