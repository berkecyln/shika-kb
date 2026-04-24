#AdvancedDeepLearning #ComputerVision
## Definition
- Multimodal [[Deep Learning]] refers to the computational approach of integrating and learning from multiple heterogeneous data modalities (such as images, text, audio, video, 3D, etc.) in order to capture richer and more comprehensive representations that reflect cross-modal interactions and dependencies.
- How to combine different modalities?
	- **Fusion:** combines multiple modalities directly into a joint representation where shared information is captured
		- This note focuses on mainly Fusion
	- **Coordination:** aligns separate modality-specific representations into a shared latent space while maintaining their individual structures.
	- **Fission:** starts from a joint representation and separates it into different modality-specific outputs, often for cross-modal generation tasks.
	![[fusion-coordinatıon-fisson.png]]
## [[MultiModel Fusion]]:
- Fusion focuses on creating joint representations from multiple modalities.
- Fusion methods can happen at different levels: raw input, intermediate features, or model outputs.
- Feature fusion techniques range from simple additive models to complex tensor and higher-order fusion methods.
- Fusion allows deep interaction between modalities but often requires compatible data formats and careful modeling to avoid dimensionality issues.
## MultiModel Coordination:
- Coordination aims to keep modality-specific representations separate but related through an alignment function.
- This alignment allows for interoperability and flexibility between modalities while preserving their unique information.
![[coordination.png]]
- **Coordination function:**
	- A function that measures similarity or distance between modality embeddings to enforce alignment.
	- [[Similarity Learning]] provides the foundation for designing coordination functions by learning embeddings where similar data points are closer.
	- [[Contrastive Learning#Contrastive Loss]] is widely used to implement coordination by pulling positive pairs closer and pushing negative pairs apart using losses such as:
	$$
	\mathcal{L} = \max\left\{ 0, \alpha + \text{sim}(z_A, z_B^-) - \text{sim}(z_A, z_B^+) \right\}
	$$
	- Example coordination functions: Euclidean distance, cosine similarity, or any differentiable similarity metric.
	- Requires paired data to correctly match positive samples across modalities.
## Models:
- **Vision and Language: [[Autoencoders|Autoencoder]] based**
	- **Visual Question Answering (VQA):**
		![[vqa.png|550]]
		- Visual Question Answering (VQA) combines visual and textual information to answer questions about images.
		- The architecture uses [[Convolutional Neural Networks|CNN]] (VGGNet) to extract visual features and [[LSTM]] to encode the question text. Both features are projected to 1024-dimensional vectors, which are fused via point-wise multiplication before final prediction through fully connected layers.
		- **Pros**: Simple, effective early fusion; directly combines image and question embeddings.
		- **Cons**: Limited fusion flexibility; struggles with complex reasoning and longer questions.
			- Slowest
	- **FiLM (Feature-wise Linear Modulation):**
		![[film.png|550]]
		- FiLM (Feature-wise Linear Modulation) modulates visual feature maps based on textual inputs through affine(scale + shift) transformations.
		- Text is encoded with [[GRUs|GRU]]; FiLM generates scaling ($\gamma_{i,c}$) and shifting ($\beta_{i,c}$) parameters that modulate each visual feature channel as:
			$$
			FiLM(F_{i,c}) = \gamma_{i,c} F_{i,c} + \beta_{i,c}
			$$
		- **Pros**: Allows conditional feature modulation, supports complex interactions between modalities.
		- **Cons**: Still limited to linear modulations; needs careful design for deeper reasoning.
			- Slowest
	- **ViLBERT:**
		![[vilbert.png|550]]
		- ViLBERT extends [[BERT]] to multimodal data using **dual-stream** architecture with separate pathways for text and image.
		- Image regions are extracted with Faster R-[[Convolutional Neural Networks|CNN]], text is tokenized, both go through separate encoders, followed by cross-modal attention layers (Co-TRM) where queries, keys, and values are exchanged across modalities.
		- **Pros**: Enables rich cross-modal alignment with dedicated attention; preserves modality-specific structure.
			- Medium/Normal Speed
		- **Cons**: Requires pre-extracted image regions; heavier architecture due to dual streams.
	- **UNITER:**
		![[uniter.png|550]]
		- UNITER simplifies ViLBERT into a **single-stream** model, directly concatenating visual and language tokens before feeding into shared transformers.
		- Faster R-[[Convolutional Neural Networks|CNN]] extracts region features; tokens from both modalities are passed through the same [[Self-Attention]] transformer, allowing joint multimodal refinement.
		- **Pros**: Fully unified representation; more efficient cross-modal interaction.
		- **Cons**: Region feature extraction is slow (~880ms), trained on fixed object categories, losing full-scene context.
	- **PixelBERT:**
		![[pixelbert.png|550]]
		- PixelBERT replaces region-based features with raw [[Convolutional Neural Networks|CNN]] features (ResNet/ResNeXt) to simplify the vision pipeline also use **single-stream** model.
		- Visual features are extracted as dense pixel-level embeddings, randomly sampled, and fused with text embeddings via a single transformer.
		- Pros: Avoids reliance on predefined object regions; supports more general vision features.
		- Cons: Requires heavy CNN backbone; random sampling may discard useful spatial structure.
	- **ViLT (Vision-and-Language Transformer):**
		![[vilt.png|550]]
		- ViLT (Vision-and-Language Transformer) uses linear projection of image patches (similar to [[ViT]]) for direct patch-wise embedding, while processing text tokens using [[BERT]]-style tokenization and embeddings. Both modalities are fused inside a single transformer encoder.
		- Visual patches and text tokens are jointly processed by the transformer encoder, drastically simplifying the pipeline while maintaining good performance.
		- Pros: Extremely fast thanks to patch projections; end-to-end learnable.
			- Fastest
		- Cons: Patch flattening may lose some fine-grained spatial correlations compared to CNN-based features.
- **ViLBERT**, **UNITER**, **PixelBERT** and **ViLT** enhance the MLM and NSP as:
	- While BERT originally uses **Masked Language Modeling (MLM)** and **Next Sentence Prediction (NSP)** for pure language, these models extend MLM to multimodal settings where both text and visual tokens can be masked and predicted.
	- **Multimodal MLM:**
		- Randomly masks both text and visual tokens and learns to recover them jointly from remaining context across both modalities.
	- **ITM (Image-Text Matching):**
		- Predicts whether a given image-text pair correctly matches, encouraging the model to align semantic content across modalities.
- **Vision and Language: Others**
	- **CLIP (Contrastive Language-Image Pretraining**:
		![[clip.png|550]] ^91d717
		- CLIP (Contrastive Language-Image Pretraining) learns joint image-text embeddings using [[Contrastive Learning#Contrastive Loss]] to align paired data, enabling zero-shot classification across unseen classes. ^f2c926
		- It uses a text encoder ([[GPT]]2) and image encoder (either [[ViT]] or ResNet), trained on 400M (image, text) pairs with InfoNCE loss.
		- During inference, text prompts are used to create label embeddings for zero-shot prediction.
		- Pros: Extremely strong zero-shot generalization; scalable to massive datasets.
		- Cons: Requires very large training data; relies heavily on prompt engineering for downstream tasks.
	- **FLAVA**:
		![[flava.png|550]]
		- FLAVA combines [[contrastive learning]] and masked modeling in a single framework to jointly pretrain on multimodal, unimodal, and cross-modal tasks.
		- It leverages both paired and unpaired data (images, texts, image-text pairs), combining contrastive loss, masked image modeling (MIM), and masked language modeling (MLM) within a unified encoder architecture to enable transfer to multiple vision, language, and multimodal tasks.
		- Pros: Supports both unimodal and multimodal tasks; flexible multitask architecture.
		- Cons: Complex multitask pretraining pipeline; higher resource requirements.
	- **SimVLM (Simple Visual Language Model)**:
		![[simvlm.png|550]]
		- SimVLM (Simple Visual Language Model) extends multimodal models to generative settings using PrefixLM loss, predicting text autoregressively conditioned on both text prefix and images.
			- Autoregressive means: predictions are made sequentially, one token at a time, where each next token depends on all the previous tokens generated so far.
		- The model uses a transformer encoder-decoder, where visual patches and text tokens are embedded jointly, then fed into the decoder to autoregressively generate text outputs.
		- Pros: Supports full generative multimodal tasks; unified architecture for both vision and language generation.
		- Cons: Requires large scale data for generative capabilities; harder to fine-tune for discriminative tasks.
	- **Flamingo**:
		![[flamingo.png|550]] ^99bf5c
		- Flamingo leverages frozen vision encoders (**CLIP**) and frozen language models (LLMs) with trainable adapters to support interleaved visual-text input for generative multimodal reasoning.
		- Visual inputs are processed through frozen CLIP encoders and Perceiver Resamplers, then fed into a frozen language model (LLM) with gated cross-attention dense (XATTN-DENSE) adapters trained for generation.
		- Pros: Efficient reuse of large pretrained models; supports flexible interleaving of vision and text.
		- Cons: Complex frozen-adapter interaction; requires specialized architecture design.
	- **LLaVA (Large Language-and-Vision Assistant):** ^c4139d
		- Exploits the stronger language understanding of LLMs by linking them with visual content.
		![[LLaVA.png]]
		- **Architecture:**
			- **Vision Encoder:** A frozen CLIP (ViT-L/336px) encodes images into patch embeddings.
			- **Language Model:** A pre-trained LLM (e.g., Vicuna) processes text.
			- **Connector:** A simple MLP projects visual embeddings into the LLM's token space.
		- **Training (Two-Stage):**
			1.  **Feature Alignment:** Only the **connector** is trained to align visual features with language embeddings using image-caption pairs (visual grounding).
			2.  **Visual Instruction Tuning:** The **LLM and connector** are fine-tuned together on visual tasks (VQA, OCR, detection) to teach the LLM to understand and reason about images.
		- **Pros:** Leverages massive pre-trained open-source LLMs; low training effort compared to training from scratch.
		- **Cons:** Vision capabilities are limited by what CLIP "sees" (good for classes, bad for fine details); skewed parameter ratio (mostly language, little vision).
- **Beyond Vision and Language:**
	- **VideoBERT**:
		![[videobert.png|550]]
		- VideoBERT extends [[BERT]]-style pretraining to video-language data by jointly modeling video frames and transcribed speech using masked modeling objectives.
		- A **frozen** video encoder processes the video, while speech is transcribed to text; both streams are tokenized and jointly embedded into a single transformer model for Masked LM and Video-Text Matching.
		- **Pros**: Simple adaptation of BERT-style training for temporal data; leverages large-scale video-text pairs.
		- **Cons**: Video is discretized into tokens; does not generate actual video frames.
	- **VATT (Video-Audio-Text Transformer)**:
		![[vatt.png|550]]
		- VATT (Video-Audio-Text Transformer) unifies video, audio, and text modalities via linear projections and [[contrastive learning]] across modality pairs.
		- Raw inputs are linearly projected into tokens, which are jointly processed by a shared transformer encoder; cosine similarity and [[Contrastive Learning#SimCLR|InfoNCE]] loss are used for alignment in the multimodal space; **DropToken** is used to reduce computation.
		- Pros: Fully end-to-end on raw signals; highly flexible modality-agnostic architecture.
		- Cons: Requires large-scale paired multimodal data; contrastive loss requires careful negative sampling.
	- **Unit3D**:
		![[unit3d.png|550]]
		- UniT3D unifies 3D point cloud data and language through joint transformer-based pretraining on point cloud-text pairs.
		- Frozen region extractors process point clouds; [[BERT]] processes text; both are fused in a unified transformer model for supervised objectives like grounding, classification, and generation.
		- Pros: Enables 3D-language alignment; supports various supervised downstream tasks.
		- Cons: Still dependent on strong pretrained point cloud and language models; specialized data required for training.
	- **MultiModel DETR**:
		![[multimodel-detr.png|550]]
		- Multimodal [[DETR]] extends DETR (DEtection TRansformer) to fuse multiple modalities (LiDAR, camera) for object detection and scene understanding tasks.
		- Features from different modalities are fused either at input, intermediate, or object query levels depending on the fusion strategy; object queries guide decoding.
		- Pros: Flexible fusion strategies for heterogeneous sensors; effective for 3D detection tasks.
		- Cons: Requires careful fusion design depending on data type; cross-modal alignment remains challenging.
		![[detr-taxonomy.png|550]]
		- **Input Fusion approach:**
			- Attach image information (color/features) directly to point cloud points before encoding.
		- **Intermediate fusion approach:**
			- Extract features separately, map them to a shared coordinate frame (3D, BEV, or PV), then fuse.
		- **Object querying fusion approach:**
			- Sequentially refine object queries using one modality first, followed by another, without explicit feature alignment.
	- **OneLLM**:
		![[onellm.png|550]]
		- OneLLM aims for full multimodal generalization by combining frozen [[#^f2c926|CLIP]] vision encoders and frozen LLMs through a unified projection layer that handles eight modalities.
		- Each modality is tokenized by a specialized tokenizer; all tokens are projected into a shared space via routing networks, and fed into a frozen LLM for unified processing.
		- Pros: Extremely versatile architecture supporting diverse modalities; avoids catastrophic forgetting via staged curriculum learning.
		- Cons: Requires carefully balanced training stages; large system complexity with many routing experts.
	- **MultiModel Graph Learning**:
		![[multimodal-graph-learnng.png]]
		- Multimodal [[Graph Neural Networks (GNNs)|Graph]] Learning represents multiple modalities as interconnected graphs, enabling joint learning across heterogeneous data sources (images, text, physics, chemistry, biology, etc.).
		- Each modality is mapped into nodes and relations in a graph structure; multimodal graphs are processed through GNN-like architectures to capture both intra- and inter-modality dependencies.
		- Pros: Flexible and powerful for complex scientific or biomedical multimodal data; captures relations across modalities naturally.
		- Cons: Computationally heavy graph processing; requires well-defined cross-modal connections.
