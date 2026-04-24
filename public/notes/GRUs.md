#DeepLearning 
## Definition:
- GRUs (Gated Recurrent Units) is one of the model types of [[Recurrent Neural Networks]].
- Similar to [[LSTM]]s but use simpler gate structure.
	- Contains two gates: reset and update.
	- No separate cell state; uses hidden state for memory.
- Faster due to simpler structure and fewer parameters.
![[Attachments/GRUs.png]]
## Properties:
- GRUs simplify the gating mechanism by combining the functions of forget and input gates into a single **update gate**.
- They selectively update or reset hidden state information without maintaining a separate cell state.
- GRUs are computationally efficient and require fewer parameters than LSTMs, making them faster to train.
- GRUs work well for tasks requiring shorter-term dependencies but may struggle with very long-term dependencies compared to LSTMs.
## Process:
- **Reset Gate:**
	- The reset gate determines how much of the past hidden state information to forget.
	- Takes previous hidden state $h_{(t-1)}$ and current input $x_t$ and applies a sigmoid activation function with weight $W_r$ and bias $b_r$.
		- $r_t\approx​0$: Ignore $h_{t−1}$ (reset past information).
		- $r_t \approx1$: Retain $h_{t−1}$​.
	$$
	r_t = \sigma(W_r \cdot x_t + U_r \cdot h_{(t-1)} + b_r)
	$$
- **Update Gate:**
	- The update gate decides how much of the hidden state to update with new information.
	- Takes previous hidden state $h_{(t-1)}$ and current input $x_t$ and applies a sigmoid activation function with weight $W_z$ and bias $b_z$.
		- $z_t\approx​1$: Replace $h_{t−1}$ with $\tilde{h}$ (emphasize more for new information)
		- $z_t \approx0$: Keep most of $h_{t−1}$​ ignore $\tilde{h}$.
	$$
	z_t = \sigma(W_z \cdot x_t + U_z \cdot h_{(t-1)} + b_z)
	$$
- **Candidate Activation:**
	- Combines the reset gate and input to compute the candidate hidden state $\tilde{h}_t$:
		- First, the reset gate $r_t$ modifies the previous hidden state $h_{(t-1)}$.
		- Then a $tanh$ activation is applied to the combined input.
	$$
	\tilde{h}_t = \tanh(W \cdot x_t + W \cdot (r_t \odot h_{(t-1)}) + b)
	$$
- **Hidden State Update:**
	- The hidden state $h_t$ is updated using a combination of the previous hidden state $h_{(t-1)}$ and the candidate hidden state $\tilde{h}_t$, weighted by the update gate $z_t$:
	$$
	h_t = \underbracket{(1-z_t) \odot h_{(t-1)}}_{\text{retained past}} + \underbracket{z_t \odot \tilde{h}_t}_{\text{new candidate}}
	$$