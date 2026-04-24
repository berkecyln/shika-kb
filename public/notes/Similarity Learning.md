#AdvancedDeepLearning   
## Definition
- Similarity learning is used in tasks like **comparison**, **ranking**, and **recognition**, where traditional supervised learning (classification or regression) is often unsuitable.
	- **Regression** is not ideal because it requires known continuous similarity values, which we rarely have.
	- **Multi-class classification** doesn't scale well:
		- It struggles with unseen classes at test time.
		- Requires retraining whenever new classes (e.g., a new person) are added.
	- **Binary classification** can’t maintain a **consistent ranking** across all samples and is computationally inefficient for large datasets.
- **Mathematical formulation**:
	- Given inputs $x_1, x_2 \in \mathbb{R}^D$, learn a dissimilarity function:
	  $$
	  \mathcal{D}: \mathbb{R}^D \times \mathbb{R}^D \rightarrow \mathbb{R}_{\geq 0}
	  $$
	- The function should satisfy:
		- $\mathcal{D}(x_1, x_2)$ is **small** if $x_1$ and $x_2$ are similar.
		- $\mathcal{D}(x_1, x_2)$ is **large** if they are dissimilar.
		- $\mathcal{D}(x_1, x_2) = \mathcal{D}(x_2, x_1)$ → symmetry.
		- $\mathcal{D}(x_1, x_2) \geq 0$ → non-negativity.
![[similarity-learning.png]]
- $\tau$ is the threshold here:
	- if the distance $D$ is greater than $\tau$, the samples are considered dissimilar
	- if $D$ is less than $\tau$, they are considered similar
- So, we are learning a **dissimilarity function** (inverse similarity), not a direct similarity score.
	- Smaller values of $\mathcal{D} \rightarrow$ more similar
	- Higher values of $\mathcal{D} \rightarrow$ less similar
- However, this pairwise comparison setup doesn't create a consistent global structure which is why we need to embed data into a **metric space** using [[Metric Learning]]:
	- Learns embeddings where distances reflect semantic similarity.
	- Enforces geometric constraints (like triangle inequality) to enable structure.
	- Makes it possible to perform clustering, retrieval, and k-NN classification.
- Similarity learning is typically trained using [[Contrastive Learning]]:
	- Learns representations by comparing positive and negative pairs.
	- Encourages positive pairs to be close and negatives to be far in embedding space.
	- Avoids manual labeling by using augmentations or temporal proximity.
	- For effective training, in triplet or contrastive loss, it often relies on [[Sample Mining]]:
		- Selects the most informative (e.g., semi-hard) pairs or triplets to improve learning efficiency.
- Alternatively, similarity learning can also be trained via [[Supervised Embedding Losses]]:
	- Uses class labels to guide embedding structure globally.
	- Removes the need for sampling pairs or triplets during training.
	- Encourages both **low intra-class** and **high inter-class** separation in the embedding space.
- **Comparison**:
	- [[Contrastive Learning]] works best when no labels are available (self-supervised).
	- [[Supervised Embedding Losses]] work best when labels are available and we need strong, structured, and discriminative embeddings.
## Applications
- **Feature Matching and Correspondence Estimation**  
	- Used for aligning or registering images by finding matching points across views.
	- Applied in image stitching, medical scan alignment, and panorama creation.
	- Enables **visual localization** by comparing features to known reference images.
- **Optical Flow Estimation**  
	- Similarity learning is fundamental to modern optical flow models.
	- Models use Siamese encoders to embed consecutive frames.
	- A similarity function (e.g., dot product) is used to build 4D correlation volumes.
	- Though not trained classically via similarity loss, the **core mechanism is similarity-based matching**.
- **Retrieval and Recognition**
	- **Retrieval**: Given a query input, retrieve all related instances from a dataset.
		- Examples: image retrieval, semantic text search, or cross-modal search (e.g., image by text).
	- **Recognition**: Determine the identity of an instance among known categories.
		- Examples: face recognition, place or landmark recognition (e.g., NetVLAD).
		- Critical for **loop closure** in SLAM systems — revisiting a known location helps correct drift.
- **Representation Learning for Downstream Tasks**  
	- Similarity learning helps create **meaningful embeddings** used in other tasks.
	- Pre-trained encoders from contrastive learning generalize well.
	- Enables **cross-modal learning**, e.g., aligning image and text features.
- **Learning Without Manual Labels**  
	- Contrastive setups allow learning directly from data structure.
	- Positive samples from video frames close in time.
	- Augmentations of the same image for positive pairs.
	- Used in robotics (e.g., R3M, Time-Contrastive Networks) to train perception without labels.
