#DeepLearning #AdvancedDeepLearning 
## Definition:
- Transformers are a[[Neural Networks]] architecture designed to handle sequential data efficiently by relying on [[Attention]] mechanisms rather than [[Recurrent Neural Networks|recurrence]] or [[Convolution]]. 
- Introduced in the paper [Attention is All You Need](https://arxiv.org/pdf/1706.03762), they revolutionized natural language processing (NLP) and various sequence-based tasks.
- Transformers handle all inputs in one step.
- The key innovation is the [[Self-Attention]] mechanism, which allows the model to focus on relevant parts of the sequence while processing each element.
![[Attachments/RNN_vs_transformer_endcoder_decoder.png|500]]
- To see comparison between single and multi head attention [[single_vs_multi_head_attention.png|see]] 
- To see full architecture [[transformers_full.png|see]]
## Architecture:
- Stack of encoder blocks followed by stack of decoder blocks.
	- The amount of encoder and decoder blocks depend on the task and they don't need to be same amount.
- Each encoder block takes an input vector of size d and outputs a vector of size d.
	- Encoder and decoder size is constant.
	![[Attachments/transformer_encoder_decoder.png]]
### Encoder:
- Processes input sequences into meaningful intermediate features using stacked self-attention layers and feedforward networks.
- Two main components:
	- [[Self-Attention]] Layer
	- [[Multi-Layer Perceptrons (MLPs)|Fully Connected Layer]]
	![[Attachments/Transformer_encoder.png|500]]![[Attachments/transformer_encoder_detail.png|500]]
- Self attention block operates on all inputs jointly.
- The Feedforward block operates each word separately.
- Representation of each word gets transformed to take into account the entire sentence.
- There are skip connections around both self-attention & feed forward layers
- The layer [[Normalization Layers|norm]] happens after the residual connection
### Decoder:
- Converts the intermediate features into an output sequence using self-attention and attention mechanisms over the encoder output.
- Three main components:
	- [[Self-Attention]] Layer
	- Encoder-Decoder Attention Layer -> similar to [[RNNs with Attention]]
	- [[Multi-Layer Perceptrons (MLPs)|Fully Connected Layer]]
![[Attachments/transforemer_decoder.png]]
- It takes a prefix of an output sentence as input and predicts the next word
	- It begins with a start token
	- It stops decoding when it generates an end token as an output
- Masking prevents the model from attending to future tokens by setting their attention scores to $-\infty$, ensuring it predicts each token based only on past tokens.
	- This unidirectional modelling technique called **Triangular Masking**.
	- ![[triangular-masking.png]]
## Types
- **Encoder-Only Transformer**:
	- Specializes in processing input data 
	- Example: [[BERT]]
- **Decoder-Only Transformer**: 
	- Focused on generating outputs from learned representations 
	- Example: [[GPT]]
- **Encoder-Decoder Transformer**:
	- Combines both functionalities, ideal for tasks like translation 
	- Example: original Transformer model, [[T5]]
- **[[Advanced Transformer Variants]]:**
	- Classic transformers have several limitations like handling long sequences
	- To address the limitations of standard transformer architectures several advanced transformer variants have been developed.
- **[[Vision Transformers]]:**
	- While Transformers were originally designed for sequential data like text, they have been successfully adapted to vision tasks.
	- **Key idea**: Treat an image as a sequence of patches, similar to tokens in text.
	- The core architecture (self-attention, MLPs, layer norm, etc.) remains the same, but input and positional encoding are adapted for 2D structure.

| Type      | Encoder-Only            | Decoder-Only                                                    | Encoder-Decoder                                              |
| --------- | ----------------------- | --------------------------------------------------------------- | ------------------------------------------------------------ |
| Mechanism | Self-attention          | Masked self-attention                                           | Self-attention and masked self-attention                     |
| Tasks     | Text classification     | Text generation                                                 | Machine translation                                          |
| Input     | Direct input processing | Processes previous outputs as input for generating next outputs | Processes an input sequence to condition the output sequence |
| Output    | Fixed representation    | Sequential generation of text or data                           | Sequential transformation from input to output sequence      |
| Examples  | BERT                    | GPT                                                             | Standard Transformer, T5                                     |
## Advantages & Disadvantages

| Advantages                                                    | Disadvantages                                                       |
| :------------------------------------------------------------ | :------------------------------------------------------------------ |
| Allows full parallel computation, all tokens at once, O(1)    | Self-attention has O(n2) complexity (quadratic growth).             |
| Each token can access any other token in one hop O(1)         | Difficult to scale for very long sequences.                         |
| Captures long-range dependencies effectively using attention. | Cannot handle arbitrarily long texts without splitting into chunks. |
| Performs well on large datasets and scales with more compute. | Has low inductive bias → requires large amounts of data.            |
|                                                               | Often relies on self-supervised pretraining on massive datasets.    |
|                                                               | Needs very large models to achieve strong performance.              |
|                                                               | However, models parallelize well on GPUs/TPUs.                      |

