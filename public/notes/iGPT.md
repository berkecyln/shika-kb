#AdvancedDeepLearning
## Definition
- One of the models type of [[Vision Transformers]].
- **iGPT (Image GPT)** applies the core ideas of the [[GPT]] architecture to images.
- Based on standard [[Transformers|transformer]] used in NLP but adapted to visual data without convolution.
- It treats images as **sequences of pixels**, model learns to **predict the next pixel** based on all previous ones (autoregressive).
- Uses **unsupervised learning** to learn image structure and semantics.
## Architecture
- Input: images are flattened into 1D sequences of pixels (or pixel embeddings).
![[igpt-pixel-sequence.png]]
- Uses a **decoder-only transformer** (like GPT) to predict the next pixel in the sequence.
- Pretraining objectives:
    - **Autoregressive pixel prediction**: 
	    - predict the next pixel given all previous ones (left-to-right).
    - **Masked pixel modeling**: 
	    - a [[BERT]]-style variant that predicts masked pixels from context.
	![[igpt-pretraining.png]]
- No convolutional layers — relies entirely on transformer [[Attention]].
- Capable of learning semantic structure from raw pixels.
## Applications
- **Image generation**:
    - Can complete partial images by predicting missing pixels.
    - Was capable of generating high-quality images from scratch at the time of publication.
- **Feature learning**:
    - Pretrained iGPT models can be used for image classification and [[representation learning]]
    - Demonstrates that self-supervised learning on raw pixels can capture high-level features.
- **Superseded**:
    - Now largely replaced by [[diffusion models]] for generative tasks.
## Advantages & Disadvantages

|**Advantages**|**Disadvantages**|
|---|---|
|Pure transformer-based, no convolutions needed|Treating images as 1D pixel sequences ignores 2D spatial structure|
|Learns powerful representations in a self-supervised manner|Training is **computationally expensive** due to long sequence lengths|
|Enables image generation, completion, and classification|Not competitive with CNNs or diffusion models in terms of generation quality|
|Shows that transformer-based architectures can handle raw pixel input|Requires large-scale data and compute to train effectively|
