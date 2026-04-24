#AdvancedDeepLearning
## Definition
- Sample mining refers to the process of **selecting the most informative combinations** (pairs or triplets) of training samples to improve learning efficiency in metric-based representation learning methods:
	- Such as [[Similarity Learning]] and its self-supervised variant [[Contrastive Learning]].
- In losses like [[Contrastive Learning#Triplet Loss]], most randomly sampled combinations are either redundant or uninformative.
- Mining addresses the issue that:
	- For a dataset of size $N$, there are $\mathcal{O}(N^3)$ possible triplets.
	- Training on all of them is computationally infeasible.
	- Most combinations **do not contribute to learning** — they result in zero loss.
- To focus learning on meaningful examples, we categorize **negative samples** by difficulty:
	![[sample-mining.png|500]]
	- **Hard negatives**:
		- Closer to the anchor than the positive.
		- Model ranks them incorrectly as more similar than the actual positive.
		- Provide strong learning signals but may cause instability or collapse.
	- **Semi-hard negatives**:
		- Farther than the positive but still within the margin:
		  $$
		  \mathcal{D}(x_a, x_p) < \mathcal{D}(x_a, x_n) < \mathcal{D}(x_a, x_p) + m
		  $$
		- Ideal for training — they contribute useful gradients without destabilizing learning.
	- **Easy negatives**:
		- Already satisfy the margin constraint:
		  $$
		  \mathcal{D}(x_a, x_n) \geq \mathcal{D}(x_a, x_p) + m
		  $$
		- These yield zero loss and are considered **invalid** for training.
- The choice between these types of negatives directly affects training stability, convergence, and embedding quality.
- There are mainly two mining types:
	* **Offline Mining:** 
		* Precomputes embeddings and triplets periodically from a fixed model checkpoint.
	* **Online Mining:** 
		* Dynamically selects informative triplets from each training batch during learning.
## Offline Mining
- Offline mining generates training triplets in advance, using saved model checkpoints.
- **Procedure**:
	- Take a snapshot (checkpoint) of the model.
	- Compute embeddings for a subset of the dataset using that snapshot.
	- Generate triplets by comparing distances between samples.
	- Choose triplets that are likely to yield non-zero loss.
	- Train on these triplets for some steps or epochs.
	- Repeat the process periodically with updated model checkpoints.

- **Goal**:
	- Select triplets where:
			$$
			\mathcal{D}(x_a, x_p) < \mathcal{D}(x_a, x_n) < \mathcal{D}(x_a, x_p) + m
			$$
		- so the loss is informative: $0 < \mathcal{L}_{\text{triplet}} < m$

- **Pros**:
	- Enables control over sampling strategy.
	- Supports mixing **hard** and **semi-hard negatives** for balanced learning.
- **Cons**:
	- Very inefficient for large datasets:
		- Embedding all triplets costs $\mathcal{O}(N \cdot 3)$ forward passes.
		- Re-computation of embeddings is required after each training cycle.
	- Requires subset sampling due to memory/computation constraints.
## Online Mining
- Online mining generates useful triplets **on-the-fly** during training by analyzing each mini-batch.
- **Procedure**:
	- Sample a batch of size $B$.
	- Within that batch, form all possible triplets (up to $B^3$, but often much less).
	- Filter to retain only **valid** and **informative** triplets.
	- Compute loss and backprop only for these triplets.
- **Strategies**:
	- **Batch-all**:
		- Use all valid triplets in the batch.
		- If batch size is $B = C \cdot K$, this results in $C \cdot K (C \cdot K - K)(K - 1)$ triplets.
		- Intuitively: explores the full space of comparisons within the batch, capturing both easy and hard examples.
	- **Batch-hard**:
		- For each anchor, select:
			- The hardest positive (with largest distance).
			- The hardest negative (with smallest distance).
		- Results in $B = C \cdot K$ triplets.
		- Intuitively: focuses learning on the most difficult and informative comparisons within the batch, which accelerates training and avoids redundancy.
- **Important**:
	- Exclude **easy (invalid)** triplets (i.e., those with zero loss) from averaging — including them would dilute the loss and slow convergence.
	- Ensure batch contains **at least $K$ samples per class** to allow valid positive pairs.
- **Pros**:
	- More computationally efficient than offline mining.
	- Dynamically adapts to the current state of the model during training.
	- Scales well with large datasets; used in high-capacity systems like FaceNet with large batch sizes for rich triplet generation.
- **Cons**:
	- Requires careful batch construction (e.g., multiple samples per class) to ensure valid triplet formation.
	- Triplets are limited to the current batch — may miss globally hard examples not present in the mini-batch.
## Summary
- **Triplet loss is powerful**, but only works if trained on informative triplets.
- **Sample mining** ensures training focuses on data that improves the model.
- **Online mining** is preferred in practice due to efficiency.
- **Semi-hard negatives** strike the best balance between learning signal and training stability.
- Proper mining strategy directly impacts **convergence speed**, **embedding quality**, and **overall model performance**.
