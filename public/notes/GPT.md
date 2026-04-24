#DeepLearning #AdvancedDeepLearning 
## Definition
- **GPT (Generative Pre-trained Transformer)** is a **decoder-only** [[Transformers|transformer]] architecture developed by OpenAI.
- **Goal**: Generate coherent, contextually relevant text by predicting the next token in a sequence.
- GPT is built by stacking multiple unidirectional Transformer decoder blocks, where each block processes text left-to-right and refines the understanding without accessing future words.
	- Processes tokens left-to-right (unidirectional): each token attends only to earlier tokens, no bidirectional context.
	- Uses Masked Self-Attention: prevents tokens from seeing future tokens by applying attention masks.
- **Best Suited For**: Text generation
## Architecture
- Based on the Transformer Decoder stack, without using the encoder part.
![[gpt-architecture.png]]
- **Input Representation**:
	- **Tokenization**:
	    - Converts raw text into smaller pieces called tokens using Byte Pair Encoding (BPE).
			1. Start by splitting text into individual characters.
			2. Count the frequency of every pair of adjacent characters.
			3. Merge the most frequent character pair into a new token.
			4. Repeat steps 2–3 until reaching a vocabulary size limit.
			![[gpt-tokenization.png]]
	      - Efficient handling of unknown or rare words.
		  - Reduces out-of-vocabulary (OOV) issues.
	- After tokenization:
	    - Each token is mapped to a dense embedding vector (fixed size, e.g., 768).
		- Positional Encodings are added:
- **Pre-Training Phase**:
	- **Unsupervised Pre-Training** (Language Modeling Objective):
		- **Goal**: Predict the next word/token based only on previous words.
		- Train on large unlabelled corpus(large collection of text) $U = \{u_1, u_2, ..., u_n\}$.
	    - **Objective**:
      $$
      L_1(U) = \sum_{i} \log P(u_i \mid u_{i-k}, ..., u_{i-1}; \Theta)
      $$
	    - Where:
			- $u_i$ = current token.
			- $k$ = context window size (how many previous tokens the model sees).
			- $\Theta$ = model parameters.
	- **Supervised Fine-Tuning**:
		- Fine-tune on a labelled dataset $(x_1, ..., x_m)$ with labels $y$.
		- **Objective**:
      $$
      L_2(C) = \sum_{(x, y)} \log P(y \mid x_1, ..., x_m)
      $$
		- Adds supervised objectives like classification, question answering, or summarization.
		- During fine-tuning, sometimes we keep the original language modeling task active (as a side objective), to help the model generalize better and train faster.
	- The input transformation change based on task:
	  ![[gpt_task-based-input-transformation.png]]

|         Task         |                                                How input is prepared                                                |
| :------------------: | :-----------------------------------------------------------------------------------------------------------------: |
|  **Classification**  |                         "Start of Text: [TEXT] Question: What is the class? Answer: [MASK]"                         |
| **Entailment (NLI)** |                                "Premise: [TEXT1] Hypothesis: [TEXT2] Answer: [MASK]"                                |
|    **Similarity**    |                              "Text1: [TEXT1] Text2: [TEXT2] Similarity score: [MASK]"                               |
| **Multiple Choice**  | "Context: [CONTEXT] Question: [QUESTION] Answer1: [OPTION1] Answer2: [OPTION2] ..." (predict the best continuation) |

