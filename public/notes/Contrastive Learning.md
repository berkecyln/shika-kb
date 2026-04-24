#DeepLearning #AdvancedDeepLearning #ComputerVision  
## Definition
- Contrastive Learning is a [[Self-Supervised Learning]] technique where the goal is to learn meaningful representations by comparing **positive** and **negative** data pairs.
- It is used to train [[Similarity Learning]] models.
- **Positive pairs**:
	- Samples that are semantically similar.
	- Typically generated from different augmentations of the same image or paired text segments.
	- Constructed using data augmentations; the model is trained to **maximize similarity** between them.
- **Negative pairs**:
	- Samples that are semantically dissimilar.
    - Often created from different images or unrelated text segments.
	- The model minimizes similarity between them, often across a large pool of negatives.
- The learning objective is to **pull representations of positive pairs closer** in the latent space while **pushing negative pairs apart**, typically via **InfoNCE loss** or similar contrastive objectives.
- This enables learning from **unlabeled data** and narrows the performance gap to supervised pre-training on datasets like ImageNet.
- If we want to learn a function $\phi$ such that:
	- $\mathcal{D}(\phi(x_1), \phi(x_2))$ is **small** for similar pairs.
	- $\mathcal{D}(\phi(x_1), \phi(x_2))$ is **large** for dissimilar pairs.
	- But since we don’t know the true value of $\mathcal{D}$, we **cannot use regression** — contrastive objectives solve this by comparing relative similarity.
- **Limitations:**
	- Requires **many negative samples** to work effectively -> this often means **large batch sizes** (SimCLR) or **external memory queues** (MoCo).
	- Contrastive labels assume samples are unrelated; however, **false negatives** can occur when semantically similar samples are treated as dissimilar.

## Exemplar CNN (Surrogate Classes)
- An early precursor to modern contrastive learning that trains a network to discriminate **surrogate classes**.
- **Process:**
	- Each "class" is defined by a single random image patch (seed) and its **transformed versions**.
	- Transformations take data augmentation to the **extreme**: translation, rotation, scaling, color, contrast, brightness, blur.
- **Goal:** The network must learn features that are **invariant** to these transformations to classify all augmented versions as the same "class" (the original seed).
- **Result:** Descriptors learned this way were shown to outperform hand-crafted descriptors like SIFT and even supervised pre-training (AlexNet) for tasks like matching.

## Loss Types
#### Contrastive Loss:
- Essential for [[Representation Learning]] and [[Self-Supervised Learning]]
- The core idea: **Pull** positive pairs together, **push** negative pairs apart.
	![[contrastive-loss.png|500]]
- The standard form of contrastive loss:
  $$
  \mathcal{L}(x_1, x_2) = y \cdot \mathcal{D}^2(\phi(x_1), \phi(x_2)) + (1 - y) \cdot \max\{0, m - \mathcal{D}(\phi(x_1), \phi(x_2))\}^2
  $$
	- Where $y = 1$ for similar pairs and $y = 0$ for dissimilar.
	- For positive pairs: we minimize squared distance.
	- For negative pairs: we apply a **margin-based hinge loss** — only penalizing when the distance is within margin $m$.
- **Why not only positive loss?**  
	- Without the negative term, all embeddings collapse to a single point.
	- Since the model is only encouraged to bring positive pairs together, it may learn to **map all inputs to the same embedding** to minimize the loss — this leads to a **collapsed representation** where no useful structure is preserved.
- **Why margin?**  
	- We don’t need dissimilar samples to be infinitely far apart, just far enough, beyond a margin.
	- This avoids wasting effort on already-separated examples and focuses on the **hard negatives** inside the margin.
		![[contrastive-loss-margin.png]]
- Embeddings are trained independently and updated jointly — gradients are computed per pair and averaged.
- ==Important==: Contrastive loss **does not tolerate intra-class variation**
	- Treats all **positive pairs equally**, regardless of subtle differences.
	- Tends to **collapse** all same-class samples to a **single point** in the embedding space.
	- Therefore, if we need to preserve **intra-class variation**, we use **triplet loss**, which allows same-class samples to remain distinct as long as they are closer than negatives.
#### Triplet Loss:
- Triplet loss is designed to **preserve intra-class variation** by optimizing **relative distances**.
- It ensures that a positive example is closer to the anchor than any negative, without forcing all positives to collapse to the same point.
- The triplet loss is more powerful than the contrastive loss.
- The objective becomes:  
  $$
  \mathcal{D}(x_a, x_p) + m < \mathcal{D}(x_a, x_n)
  \quad \text{or} \quad
  \mathcal{D}(x_a, x_p) - \mathcal{D}(x_a, x_n) + m < 0
  $$
- **Triplet Loss Definition**:
		  $$
		  \mathcal{L}(x_a, x_p, x_n) = \max\{0, \mathcal{D}(x_a, x_p) - \mathcal{D}(x_a, x_n) + m\}
		  $$
	- $x_a$: anchor, $x_p$: positive (same class), $x_n$: negative (different class).
	![[triplet-loss.png]]
- Allows **intra-class variance**, unlike contrastive loss.
- Requires **careful triplet sampling**, especially of **hard negatives**, because the loss only contributes when the negative example is close enough to violate the margin — if negatives are too easy (already far away), the model receives no learning signal and stops improving; therefore, selecting challenging negatives is essential for effective training.
	- Improvements happen only if the triplet violates the margin condition.
	- Negative [[Sample Mining]] is essential to make this work!
#### Other Contrastive Loss Variants
- **Quadruplet Loss**: Adds an additional negative to enforce a second distance constraint.
- **Structured Loss**: Uses full batch structure, penalizing violations across many sample pairs.
- **N-pair Loss**: Generalizes triplet loss to multiple negatives per anchor.
- **Magnet Loss**: Encourages clustering by comparing samples to class cluster centers.
- **Clustering Loss**: Directly optimizes cluster assignment quality.
- **Mixed Loss**: Combines metric losses with classification objectives (e.g., softmax + contrastive).
## Models
#### SimCLR:
- One of the most effective and widely used implementations of contrastive learning is **SimCLR**, which demonstrates how contrastive objectives can be scaled and applied in self-supervised image representation learning.
- Introduced in *Chen et al., 2020*, SimCLR is a leading framework for self-supervised image representation learning using contrastive learning.
- ![[Attachments/SimCLR.png]]
- SimCLR maximizes similarity between **positive pairs** generated from two different augmentations of the same image:
	- Let $t \sim T$ and $t' \sim T$ be two augmentation functions applied to an image $x$, forming a positive pair.
- It uses a CNN encoder $f(\cdot)$ and a projection head $g(\cdot)$ to produce embeddings $z = g(f(x))$.
- The **InfoNCE loss** is applied across all pairs in a batch:
  $$
  \ell_{i,j} = -\log \frac{\exp(\text{sim}(z_i, z_j)/\tau)}{\sum_{k=1}^{2N} \mathbb{1}_{[k \neq i]} \exp(\text{sim}(z_i, z_k)/\tau)}
  $$
  $$
  \text{sim}(u, v) = \frac{u^T v}{\|u\| \|v\|}
  $$
	- $\text{sim}(z_i, z_j)$: Cosine similarity between the two views of the same image.
	- $\tau$: Temperature parameter to control distribution sharpness.
	- Numerator: Encourages positive pair similarity.
	- Denominator: Pushes $z_i$ away from all other embeddings in the batch (negatives).
	- The log and minus sign turn the similarity score into a **minimizable loss value**.
#### MoCo: Momentum Contrast
- MoCo improves over SimCLR by addressing the **need for large batch sizes**.
- Instead of relying solely on in-batch negatives, it maintains a **dynamic memory queue** (a dictionary) of negative samples.
	- This Dynamic queue is called Running Queue:
	- The running queue stores samples from the previous batches.
	- By using a queue, we are not limited by the batch size to construct negative pairs.
	- Instead, we can store a large number of  negative samples in the queue.
![[MoCo.png|400]]
- **Key ideas:**
	- Keep a **queue** of previously encoded keys as negative examples.
	- Gradients are computed **only through the query encoder** (no gradient through the keys).
	- Query encoder and key encoder are updated differently:
		- The **key encoder** is updated using a **momentum update**:
		  $$
		  \theta_k \leftarrow m \theta_k + (1 - m) \theta_q
		  $$
	- This **decouples the batch size** from the number of negative samples and supports a **large, consistent set of negatives** with a small batch.
- Benefits:
	- Reduces memory demands.
	- Enables contrastive learning with much **smaller batches** than SimCLR.
	- More stable training due to the momentum encoder.
#### MoCo v2: Improved Momentum Contrast
- **Improvements over MoCo v1:**
	- Adds a **non-linear MLP projection head**, like SimCLR.
	- Uses **stronger data augmentation strategies** (e.g., color distortion, crop, blur).
- **Results:**
	- Outperforms SimCLR at smaller batch sizes (256 vs. 8192).
	- Matches or exceeds supervised ImageNet pretraining performance with **much smaller memory footprint**.
	- Reported ImageNet Top-1 accuracy:  
		- MoCo v2: **67.5%** with 200 epochs, small batch  
		- Up to **71.1%** with longer training (800 epochs)
## Advantages
- **Data Efficiency**:
	- Uses unlabeled data, reducing reliance on manual annotation.
- **Representation Quality**:
	- Embeddings generalize well to downstream tasks like classification or retrieval.
- **Invariance**:
	- Robust to transformations and augmentations, making it effective across domains (vision, text, audio).
## Applications:
- **Computer Vision**:
	- Classification, object detection, segmentation using learned features.
- **NLP**:
	- Sentence embeddings, semantic search, clustering.
- **Multimodal Learning**:
	- Joint learning across text, images, and audio (e.g., CLIP by OpenAI).
