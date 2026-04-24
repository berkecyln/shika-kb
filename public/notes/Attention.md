#DeepLearning #AdvancedDeepLearning 
## Definition:
- Attention mechanism in [[Neural Networks]] dynamically focuses on specific parts of the input for more accurate predictions.
- Helps models capture relevant information specific to the task
	- e.g., language translation, image recognition, speech processing
- Enhances the understanding of long-range dependencies in sequences.
- [[LSTM]]s and [[GRUs]] also try to create long term dependencies but their window to look previous input is limited and it can create wrong dependencies since it cant grasp the whole context.
### Implicit vs Explicit Attention:
- **Implicit Attention**:
	- Trained neural network naturally reacts more strongly to certain parts of the input than others, without explicitly computing attention weights
	- Not actively designed to prioritize specific input features.
	- The model's focus emerges passively as part of the learning process.
	- This can be visualized using tools like **Saliency Maps**
		- But no decision taken based on these saliency maps
- **Explicit Attention**:
	- A mechanism where the model actively focuses on specific parts of the input by computing input-dependent attention weights. 
	- Input-dependent attention weights are not learnable parameters they are output of the computation.
	- Other inputs are down-weighted based on these computed scores.
	- Used in [[Transformers]] and [[RNNs with Attention]] to compute attention scores that dynamically decide which parts of the input are most relevant for the current prediction.
### Visual vs Auditory Attention
- **Visual Attention**:
	- Used in tasks like image captioning and object detection.
	- Focuses on specific regions of an image or video frame relevant to the task.
	- Used in [[Vision Transformers]]
- **Auditory Attention**:
	- Used in speech processing and audio tasks.
	- Focuses on temporal parts of audio signals that contribute most to understanding.
### Hard vs Soft Attention
- **Hard Attention**:
	- Selects discrete parts of the input, focusing entirely on specific elements. (binary)
	- Non-differentiable, often requiring reinforcement learning to train.
	- Computationally cheap.
- **Soft Attention**:
	- Assigns weights to all input elements, making it differentiable and easier to train via [[Gradient Descent]].
	- Computationally expensive.
	- Used in most attention mechanisms like in [[Transformers]]
- ==During this note==, we will discuss attention based on explicit attention with soft attention calculation.
## [[RNNs with Attention]]:
- An extension of [[Recurrent Neural Networks]] that uses an attention mechanism to focus on relevant parts of the input sequence dynamically, improving performance on tasks with long or complex inputs.
## [[Transformers]]
- Transformers are introduced in the paper [Attention is All You Need](https://arxiv.org/pdf/1706.03762)
- Transformers Strongly improved the machine translation tasks, computer vision and Speech Recognition.
- Transformers is one of the most popular types of neural networks.
- They remove need for RNNs and introduce a Encoder-Decoder Transformers with [[Self-Attention]].
- **Self Attention:**
	- Allows inputs to interact with each other, computing attention scores between all elements of the input (e.g., every word in a sentence).
	- Used in Transformer models like [[BERT]] and [[GPT]].
## Benefits:
- **Improved Performance**:
    - Enhances the model's ability to capture dependencies across long sequences or large input spaces.
- **Interpretability**:
    - Provides insights into the model’s decision-making by showing which parts of the input were most influential.
## Applications:
- **Natural Language Processing (NLP)**:
    - **Machine Translation**:
        - Focuses on relevant source words when generating each target word.
    - **Text Summarization**:
        - Highlights key phrases or sentences in a document.
- **Computer Vision**:
    - Emphasizes important regions in an image, improving tasks like object detection or image captioning.
- **Speech Processing**:
    - Identifies relevant sections of audio for transcription or speaker identification.

