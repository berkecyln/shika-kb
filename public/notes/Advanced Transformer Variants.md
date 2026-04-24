#AdvancedDeepLearning
## Definition
- The default [[Transformers|transformer]] architecture struggles with encoding **very long sequences** into fixed-size representations due to:
	- Quadratic memory and computation cost in self-attention.
	- Fixed-length context windows that truncate relevant information.
- A common workaround is splitting long texts into smaller chunks. However, this introduces key issues:
	- **Context Discontinuity**: 
		- When long input is split into smaller segments, each segment is processed in isolation. 
		- This prevents the model from accessing relevant information from earlier segments, leading to a loss of global context across the sequence.
	- **Context Fragmentation**: 
		- Splitting based on fixed lengths can cut across meaningful language units—like breaking in the middle of a sentence or phrase. 
		- This disrupts the flow and harms the model’s understanding of the full message.
	- **Extrapolation Failure**: 
		- Transformers trained on fixed-length sequences struggle to generalize to longer sequences during inference.
		- They often fail at simple tasks like copying, sorting, or logical inference when the input exceeds the training length, unlike recurrent models which handle these cases more naturally.
- To overcome these limitations, several **advanced variants** of the Transformer architecture have been proposed.
## Transformer Variants
### Transformer-XL
- **Definition**: 
	- Extends the standard Transformer by introducing a **recurrence** mechanism across segments, allowing for longer effective context and better memory efficiency.
- **Core Features:**
	- **Segment Recurrence Mechanism**:
		- Hidden states from previous segments are cached and reused for the next.
		- Keeps temporal continuity across chunks.
		- Enables **extended context**, allowing the model to access information beyond the fixed-length input window — without recomputing past tokens.
		- ![[extended-content.png]]
	- **Relative Positional Encoding**:
		- Replaces absolute positions with relative distance-aware encoding.
		- Allows attention to generalize better across sequence lengths.
- **Advantages**:
	- Models long-range dependencies much better than vanilla Transformer.
	- Memory efficient due to reuse of hidden states.
- **Limitation**:
	- Older segment memories are eventually discarded, which may still lead to loss of valuable long-term context.
- **Applications**:
	-  **Natural Language Processing**: 
		- Especially effective in language modeling, generating coherent text over long passages.
	- **Enhanced Sequential Tasks**: 
		- Useful in other sequential tasks that benefit from extended contextual awareness, like music generation and scriptwriting.
### Compressive Transformer
- **Definition**: 
	- Improves upon Transformer-XL by introducing a **compression mechanism** for long-term memory, preventing the loss of useful past activations.
- **Key Idea**: 
	- Instead of discarding old activations, it **compresses them** and stores them in a separate compressed memory bank.
- **Compression Techniques**:
	- **Max/Mean pooling**: Pool consecutive activations to summarize.
	- **1D or dilated convolutions**: Reduce resolution while preserving structure.
	- **Most-used memory**: Keep memories that received high attention weights during training — prioritize what the model "looks at" most.
- **Benefit**:
	- Extends memory without exploding compute or memory cost.
	- Allows much **deeper context** retention over long sequences.
![[comprassion-transformer.png]]
### Universal Transformer
- **Definition**: 
	- Universal Transformer is a recurrent variant of the Transformer where the same layer is applied repeatedly to each token's representation.  
	- This allows the model to iteratively refine its understanding, improving generalization and extrapolation to inputs longer or more complex than seen during training.
- **Key Features**:
	- Recursion is applied over layers, not over sequence positions like in Transformer-XL.
	- Each position is refined iteratively — similar to how [[Recurrent Neural Networks|RNNs]] update state.
- **Transition Functions**:
	- Transition functions are the operations used to refine each token’s representation during each recurrent step. These can be:
		- [[Multi-Layer Perceptrons (MLPs)|Feed-Forward Network]]
		- 1D [[Depthwise Separable Convolutions]], brings in local context and is more pattern-aware.
- **Time-step Embeddings**:
	- Used to distinguish between recurrent steps.
- **Dynamic Halting (ACT - Adaptive Computation Time)**:
	- Mechanism where transformer learns how many recurrence steps to apply for each token.  
	- Tokens that are easier to understand stop earlier; harder tokens continue being refined.  
	- This makes the model more efficient, adaptive, and better at generalizing.
- **Benefits**:
	- Better handling of algorithmic tasks (sorting, copying). 
		- Overcomes extrapolation failure.
	- Improves model’s ability to generalize to longer sequences.
![[univesal-transfıremr.png]]
### Sparse Transformer
- **Definition**: 
	- Problem: Full attention requires $O(n^2)$ memory — not feasible for very long sequences.
	- Introduce sparse attention patterns, enabling scalable processing of long sequences.
		- Reduces complexity form $O(n^2)$ to approximately $O(n\sqrt{n})$.
		- Attention is only computed on a subset of all possible pairs.
	- Instead of computing attention for **all token pairs**, the model attends to a **subset**:
		- **Local** (nearby tokens)
		- **Global** (special tokens)
		- **Random** (to preserve connectivity)
 ![[sparse-transformer.png]]*
- **Attention Application Mechanisms**:
	- **Fixed Attention**: Tokens attend to a fixed pattern of previous positions.
	- **Interleaved Blocks**: Alternate between different sparse patterns across layers.
	- **Merged Head**: A single head attends to multiple sparse patterns simultaneously.
	- **Multi-Head Setup**: Each head attends to a different sparse subset, preserving expressive power.
- **Advantages**:
	- **Scalable** to extremely long sequences (e.g., >10,000 tokens).
	- **Efficient**: Lower compute and memory cost.
	- **Versatile**: Works well in domains beyond NLP (time-series, audio, video, protein modeling).
	- Maintains performance comparable to full attention in many long-range tasks.
## Comparison Table

| Feature                 | Transformer-XL | Compressive       | Universal        | Sparse                   |
| ----------------------- | -------------- | ----------------- | ---------------- | ------------------------ |
| Memory Efficiency       | High           | Higher            | High             | Highest                  |
| Computational Efficency | Moderate       | Moderate          | High             | Highest                  |
| Long Sequence Handling  | Good           | Better            | Best             | Best                     |
| Unique Feature          | Extend context | Compressed memory | Recurrent Layers | Sparse attention         |
| Best Use Case           | Long texts     | Very long texts   | Various lengths  | Extremely long sequences |



