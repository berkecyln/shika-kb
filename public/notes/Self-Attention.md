#DeepLearning #AdvancedDeepLearning 
### Definition:
- Self-attention, also known as **intra-attention**, is a mechanism in [[Transformers]] in [[Neural Networks]] that relates different positions of a single sequence to compute a representation of the sequence.
- It enables models to focus on relevant parts of the input sequence when creating representations, improving tasks such as translation, summarization, and question answering.
- Each token attends to all other tokens in the sequence, enabling the model to capture long-range dependencies.
- Self attention block operates on all inputs jointly.
- Self-attention does not consider the order of the inputs.
	- If we want to order information we can use positional encodings
## Process:
- Very good explanation is [here](https://jalammar.github.io/illustrated-transformer/) and this note based on that explanation.
* **Input Representation**:
	- Each input sequence is transformed into embeddings, packed into a matrix $X$ where each row corresponds to a word (or token) embedding.
	- Embedding dimensions are learned features that describe word’s properties in vector space
	- If order of the input is important and we want this information -> Use **Positional Encoding**
		- For each input position: fixed encoding of the position
			$$
			\begin{align}
			PE_{(pos,2i)} =\sin(\frac{pos}{len^{2i/d_{model}}}) \\
			PE_{(pos,2i+1)} =\cos(\frac{pos}{len^{2i/d_{model}}})
			\end{align}
			$$
		- This fixed encoding is simply added to the usual learnable input embedding.
		- This positional encodings allows model to capture the sequences order, if we don't use these we will lose the order information.
	- ![[Attachments/positional_encoding.png]]
- **Key, Query, and Value Matrices**:
	- Create Query ($Q$), Key ($K$), and Value ($V$) matrices:
    $$
     Q = XW_Q, \quad K = XW_K, \quad V = XW_V
     $$
	   - $W_Q$, $W_K$, and $W_V$ are learned weight matrices. 
	   - **[[Parameter Sharing & Tying|Parameter Sharing]]**: same weight matrices $W_Q$, $W_K$, and $W_V$ applied across the sequence.
	   - This transformation reduces the dimensionality (e.g., from 512 to 64) for computational efficiency and stability.
	![[Attachments/self_attention_elements.png]]
- **Score Calculation**:
	- Compute attention scores by taking the dot product of the Query and Key matrices:
     $$
     \text{Scores} = QK^\top
     $$
	- Scores determine how much focus each word (token) should receive relative to the others.
	![[Attachments/self_attention_score_calculation.png]]
- **Scaling**:
	- There is several scaling options like:
		- $Q^TK \rightarrow$ dot product 
		- $Q^TK /\sqrt{d_k} \rightarrow$ scaled dot product
		- $Q^TWK \rightarrow$ generalized dot product
		- $W_q^TQ + W_k^TK \rightarrow$ additive similarity
	- However most used one is scaled dot product since it give invariance to large embeddings.
	- Scale scores by dividing by $\sqrt{d_k}$, where $d_k$ is the dimensionality of the Key vectors (e.g., 64):
     $$
     \text{Scaled Scores} = \frac{QK^\top}{\sqrt{d_k}}
     $$
	- This step stabilizes gradients during training.
- **Softmax Normalization**:
	- Pass the scaled scores through a softmax function to normalize them into probabilities:
     $$
     \text{Attention Weights} = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)
     $$
	- Higher scores indicate greater focus on specific words, while lower scores reduce their influence.
	![[Attachments/self_attention_scaling_sfotmax.png]]
- **Weighted Sum**:
	- Multiply the Value matrix $V$ by the attention weights:
     $$
     \text{Output} = \text{Attention Weights} \cdot V
     $$
	- This step keeps relevant information intact while reducing the impact of irrelevant tokens.
		- By multiplying them by tiny numbers like 0.001
- **Summation**:
	- For each position, sum the weighted value vectors to produce the output of the self-attention layer.
	![[Attachments/self_attention_sum.png]]
- **Matrix Implementation**:
	- In practical implementation, the above steps are condensed into a single formula for efficiency:
     $$
     \text{Self-Attention Output} = \text{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
     $$
	![[Attachments/self_attention_process_matrix.png|400]] ![[Attachments/self_attention_full_matrix.png]]
## Multi-head Self-Attention:
- Multi-head attention splits the attention mechanism into multiple "heads" to capture diverse relationships in the data.
	- For example in sentence: "The chicken didn’t cross the road because it was too wet."
		- "it" mean both road and chicken it is not directly understandable.
- Each head performs independent self-attention, and their outputs are concatenated and linearly transformed.
- Enhances the model's ability to focus on multiple aspects of the sequence simultaneously.
![[Attachments/Multi_head_self_attention.png]]
## Advantages:
- Handles long-range dependencies more effectively than RNNs or CNNs.
- Computationally parallelizable, enabling faster training on modern hardware.
- Reduces issues like vanishing gradients in deep models.
## Applications:
- **Language Modeling**: Improves translation, summarization, and text generation tasks.
- **Vision Transformers (ViT)**: Adapts self-attention for image processing tasks.
- **Audio and Speech Processing**: Enhances tasks like speech recognition and synthesis. 