#DeepLearning 
## Definition:
- [[Recurrent Neural Networks|RNNs]] with [[Attention]] extend traditional RNNs by incorporating an attention mechanism.
- Also called Seq2Seq Model with Attention. (based on [[Encoder Decoder]] Architecture)
- Attention allows the model to dynamically focus on specific parts of the input sequence when making predictions, instead of relying solely on the final hidden state.
## Modified Process:
![[Attachments/seq2seq_7.mp4]]
- **Encoding Phase**:
    - RNN processes the input sequence and encodes it into a set of hidden states $h_1, h_2, \dots, h_T$.
    - These hidden states contain information about different parts of the input sequence.
    - All of the hidden states passed to the decoder RNN.
	    - Difference here:In normal encoder decoder we only pass last hidden state.
- **Attention Mechanism**:
    - For each output step, attention computes a **context vector** as a weighted sum of the encoder’s hidden states: 
    $$
    c_t = \sum_{i=1}^T \alpha_{t,i} h_i
    $$
        - **Weights ($\alpha_{t,i}$)**: Represent the importance of the $i^{th}$ input for the $t^{th}$ output.
	        - Computed using a **softmax** over similarity scores $e_{t,i}$:
		$$
		\alpha_{t,i} = \frac{exp(e_{t,i})}{\sum^T_{k=1}exp(e_{t,i})}
		$$
		- **Similarity Scores ($e_{t,i}$)**: Measure alignment between the decoder state at time $t$ and encoder hidden state $h_i$.
- **Decoding Phase**:
    - The decoder uses the context vector $c_t$ (contains info from all hidden states in encoder), previous hidden step $s_{t-1}$ and previous output $y_{t-1}$ to calculate its current hidden state $s_t$ to generate the output at each step.
    $$
    s_t = f(s_{t-1},y_{t-1},c_t)
    $$
	![[Attachments/attention_process.mp4]]
## Advantages & Disadvantages:
- **Advantages:**
	- Attention enables the model to selectively prioritize important parts of the input
	- Attention improve performance on tasks like translation and summarization
	- Unlike vanilla RNNs, attention reduces the reliance on a single context vector (e.g., the last hidden state), which improves performance on long sequences.
- **Disadvantages**:
    - Computing attention weights for all input-output combinations can be expensive, especially for long sequences.
    - The attention mechanism introduces additional parameters, which require careful training to avoid overfitting.
## Usage Areas:
- **Machine Translation**:
    - Focuses on specific source words when generating target words.
- **Image Captioning**:
    - Focuses on different regions of the image when generating descriptive text.
- **Speech Recognition**:
    - Dynamically attends to parts of the audio input for transcription.
