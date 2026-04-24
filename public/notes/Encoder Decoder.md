#DeepLearning 
## Definition:
- The Encoder-Decoder one of the design patterns of [[Recurrent Neural Networks]] 
- Designed for sequence-to-sequence tasks, such as machine translation, where input and output sequences can have different lengths.
- The encoder processes the input sequence and compresses it into a fixed-length context vector, which the decoder then uses to generate the output sequence.
- The base of [[Autoencoders]]
## Process:
![[Attachments/encoder_decoder_rnns.png]]
- **Encoder**:
    - Processes the input sequence $x = (x^{(1)}, x^{(2)}, \dots, x^{(\tau)})$ 
    - Generates a hidden state for each time step: $h^{(t)} = f(h^{(t-1)}, x^{(t)})$
    - The final hidden state $h^{(\tau)}$ summarizes the entire input sequence into a **context vector** $c$.
- **Decoder**:
    - Takes the context vector $c$ and generates the output sequence $y = (y^{(1)}, y^{(2)}, \dots y^{(T)}): h_{\text{decoder}}^{(t)} = f(h_{\text{decoder}}^{(t-1)}, y^{(t-1)}, c) \hat{y}^{(t)} = g(h_{\text{decoder}}^{(t)})$
## Advantages:
- **Flexibility**:
    - Supports variable-length input and output sequences.
    - Widely used in applications like machine translation, text summarization, and speech-to-text.
## Challenges:
- Compressing the entire input sequence into a single context vector $c$ can lead to information loss, especially for long sequences.
## Applications:
- Machine Translation (e.g., translating English sentences to French).
- Text Summarization (e.g., summarizing paragraphs into a sentence).
- Image Captioning (e.g., describing images with natural language).