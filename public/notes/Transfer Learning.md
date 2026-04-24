#DeepLearning #AdvancedDeepLearning 
## Definition:
- **What is Transfer Learning?**
	- Transfer learning is the practice of reusing a model trained on a source task as a starting point for a different but related target task, often by fine-tuning or adapting its parameters. [[Parameter Sharing & Tying]]
- **Why We Need Transfer Learning?**
	- Traditional deep learning relies on large labeled datasets and costly training, making it inefficient and impractical when data is limited or tasks evolve rapidly.
	- Transfer learning addresses these challenges by reusing existing models to reduce training time, lower compute demands, and improve generalization across tasks or domains.
	- It helps break the cycle of expensive data collection, retraining, and poor domain transfer by enabling models to adapt efficiently to new settings.
	- Transfer learning forms the foundation for related concepts like [[domain adaptation]] (specialized for handling data distribution shifts between source and target) and [[continual learning]] (specialized for learning new tasks over time without forgetting previous ones).
- **Process:**
	- **Step 1: Pre-Training**
		- A model is trained on a source task with abundant data, or a public pre-trained model is used directly as the foundation.
	- **Step 2: Applying to Target Task**
		- **Feature Extraction:** 
			- The pre-trained model is kept frozen to extract general features, and only a new head is trained for the target task—ideal when data is scarce.
		- **Fine-Tuning:** 
			- The full model is updated on the target task, adapting both lower and higher layers—best suited when enough target data is available.
			- Fine-tuning strategy depends on data size: freeze layers for small datasets, unfreeze more layers as target data increases.
- **Transferable Knowledge:**
	- Transfer learning works by reusing transferable knowledge—internal patterns and representations that can improve learning in related tasks.
	- Transferable knowledge refers to learned features or structures that generalize beyond the original training task and help new tasks perform better.
	- **Types:**
		- **Low-level Features:**
			- These are basic, reusable representations like edges or colors that generalize across many tasks.
			- Examples include edge detectors in image models, primary color gradients, or word embeddings in NLP.
		- **High-level Semantics:**
			- These involve abstract, task-relevant meanings formed from combinations of simpler features.
			- Examples include recognizing an object in an image or identifying sentiment in a sentence.
		- **Domain-specific Knowledge:**
			- These are patterns tailored to a specific domain or task, improving performance in similar contexts.
			- Examples include detecting fractures in X-ray images or understanding legal terminology.
		- **Generic Knowledge:**
			- These are widely applicable insights not tied to a single domain or task.
			- Examples include understanding spatial layouts in vision or syntax rules in language.
- **Source and Target Task Similarity:**
	- The success of transfer learning strongly depends on how similar the source and target tasks or domains are.
	- **High Task Similarity:** 
		- Tasks with closely related goals and outputs, allowing direct reuse of knowledge
		- Example: transferring from dog breed classification to cat breed classification.
	- **Low Task Similarity:** 
		- Tasks differ in purpose or output structure, making transfer less direct
		- Example: transferring from image classification to semantic segmentation.
	- **High Domain Similarity:** 
		- Source and target datasets share similar distributions, formats, or contexts
		- Example: using medical X-ray images for two diagnostic tasks.
	- **Low Domain Similarity:** 
		- Datasets have different structures or content types, requiring adaptation
		- Example: transferring from street-view images to satellite imagery.
- **When to use Transfer Learning?**
	- **Insufficient Data:** 
		- Pre-trained models help create better performing models with limited data.
	- **Limited Computation Capabilities:** 
		- Pre-trained models reduce the computational load required for training.
	- **Time Constraints:** 
		- Use pre-trained models when there’s not enough time to train from scratch.
## Fine-Tuning Methods
- Fine-tuning methods adapt pre-trained models to new tasks more efficiently by modifying only parts of the model or reducing the size of updates, balancing performance with resource constraints.
- **Method1: Quantization**
	- Quantization reduces the precision of model weights (e.g., from 32-bit to 8-bit) to save memory and speed up computation.
	- The core idea is to represent weights using fewer bits without significantly affecting model performance.
	- It aims to make fine-tuning and deployment feasible on resource-constrained hardware like mobile devices.
- **Method2: Low-Rank Adaptation (LoRA)**
	- LoRA is a fine-tuning technique that updates a pre-trained model using low-rank matrices instead of modifying all weights directly.
	- The core idea is that both the model's original parameters and the required updates lie in low-dimensional subspaces, so we can express changes as a product of two smaller matrices.
	- Instead of learning full updates for weight matrices, LoRA inserts trainable low-rank matrices (B and A) and keeps the original weights frozen.
	- It reduces memory usage and computational overhead, making it ideal for efficient multi-task adaptation.
	- The main benefit is that it preserves the original model structure and avoids extra inference cost while enabling fast, low-resource adaptation.
	- A key drawback is its sensitivity to hyperparameters like rank and learning rate, and it may underperform on complex or highly divergent tasks.
- **Method3: QLoRA**
	- QLoRA combines quantization with LoRA to enable fine-tuning large models in low precision (e.g., 4-bit weights) while using low-rank updates.
	- The method compresses the pre-trained model and applies LoRA updates without changing the quantized base weights.
	- Its goal is to make large-scale fine-tuning practical on consumer hardware by minimizing both memory usage and update size.
- **Method4: ControlNet**
	![[controlNet.png]] ^50c4d0
    - ControlNet is a post-hoc adaptation method that adds spatial conditioning controls (like poses or edge maps) to pre-trained diffusion models.
    - The core idea is to preserve the robust generation capabilities of the original model by locking its weights while learning the new condition in a separate pathway.
    - Instead of updating existing weights, it creates a trainable copy of network blocks and connects them to the locked blocks using "zero convolutions" (layers initialized to zero).
    - Its goal is to enable fine-grained control without "catastrophic forgetting," ensuring the model retains its original training while adapting to the new task.
    - The main benefit is that it is highly data-efficient, requiring relatively little paired data compared to training a model from scratch.

| Challenges                       | Description                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Dataset Bias & Mismatch**      | If the source and target domains differ too much, transferred features may be unhelpful or misleading.        |
| **Overfitting & Generalization** | Fine-tuning too aggressively may cause the model to overfit to the target data or lose generalization power.  |
| **Catastrophic Forgetting**      | Fine-tuning can erase useful source-task knowledge, degrading performance on previously learned capabilities. |
## Types of Transfer Learning
#### Inductive transfer learning
- **Goal:** 
	- Improve performance on a new target task by reusing learned features or representations from a related source task, even if the tasks differ.
- Target and Source Domains -> Same
- Target and Source Tasks -> Different but related
- Target data -> labeled + Source data -> labeled or unlabeled
- **Types:**
	- **Multi-task Learning**
		- Trains on multiple related tasks at once by sharing parameters to enhance generalization and leverage task similarities.
	- **Self-taught Learning**
		- Learns features from unlabeled source data, then uses them for a labeled target task without requiring task similarity.
- **Example:** Using unlabeled news articles to learn word embeddings, then fine-tuning for sentiment classification.
- **Benefits:** Reduces reliance on large labeled target datasets; improves performance through shared structure learning.m se
#### Transductive transfer learning
- **Goal:** 
	- Transfer a model trained on a labeled source domain to perform well on a related but unlabeled target domain with a shared task.
- Target and Source Domains -> Different distributions
- Target and Source Tasks -> Same
- Target data -> unlabeled + Source data -> labeled
- **Example:** Adapting a spam classifier trained on English emails to work on French emails without target labels.
- **Benefits:** Enables learning in data-scarce domains; reduces need for expensive labeling in the target domain.
#### Unsupervised transfer learning
- **Goal:** 
	- Transfer structural or statistical patterns from an unlabeled source task to assist with learning in an unlabeled target task.
- Target and Source Domains -> Different but related
- Target and Source Tasks -> Different but related
- Target data -> unlabeled + Source data -> unlabeled
- **Example:** Using clustering on product reviews to initialize topic discovery on tweets.
- **Benefits:** Useful when labeled data is unavailable; supports knowledge discovery and representation learning in new domains.

| Transfer Learning Type  | Inductive             | Transductive          | Unsupervised          |
| ----------------------- | --------------------- | --------------------- | --------------------- |
| Taget Domain Label      | YES                   | NO                    | NO                    |
| Source Domain Label     | YES or NO             | YES                   | NO                    |
| Source & Target Domains | Same                  | Different but related | Different but related |
| Source & Target Tasks   | Different but related | Same                  | Different but related |
## Usage in Vision & NLP
- In vision, transfer learning powers tasks like image classification, detection, segmentation, and captioning; in NLP, it supports QA, sentiment analysis, translation, and more.
- Pre-training commonly relies on [[Self-Supervised Learning]] (e.g., SimCLR, MoCo, BERT) and [[Contrastive Learning]] to extract generalizable features from unlabeled data.
- NLP models use objectives like **Masked Language Modeling** (e.g., [[BERT]]), **Next Sentence Prediction**, and **Causal Language Modeling** (e.g., [[GPT]]).
## Enhancements with [[Meta Learning]] :
- Key Ideology:
	- Inductive bias (or prior): learn assumptions that you can to transfer to new tasks. 
	- Prepare yourself to learn new things faster.
- **Meta Learning** complements transfer learning by:
	- **Learning optimal initialization**:
		- Models like **MAML (Model-Agnostic Meta-Learning)** learn how to adapt quickly to new tasks.
	-  **Optimizing transfer**:
		- Improves transfer to new domains/tasks by optimizing adaptation mechanisms.
- Focus: Reducing task-specific data requirements and speeding up adaptation.
- Closely related to continual learning, online learning, multi-task learning.