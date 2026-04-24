#AdvancedDeepLearning  
## Definition:
- Metric learning is used to construct a **structured embedding space** where similar items are **close together** and dissimilar ones are **far apart**.
- It is a specialized form of [[Similarity Learning]] that enforces stricter geometric properties in the learned space.
- **Metric learning** is the structured core that makes **similarity learning** truly reliable and globally coherent.
- **The Metric Learning Task**
	- Given input samples $x_1, x_2 \in \mathbb{R}^D$, the goal is to learn a distance metric $\mathcal{D}(x_1, x_2)$ that reflects semantic similarity.
	- A valid distance metric $\mathcal{D}$ must satisfy the following conditions:
		- **Identity of indiscernibles**: $\mathcal{D}(x_1, x_1) = 0$. (Usually relaxed in practice.)
			- The distance between a point and itself should be exactly zero.
		- **Positivity**: $\mathcal{D}(x_1, x_2) \geq 0$.
		- **Symmetry**: $\mathcal{D}(x_1, x_2) = \mathcal{D}(x_2, x_1)$.
		- **Triangle inequality**: $\mathcal{D}(x_1, x_3) \leq \mathcal{D}(x_1, x_2) + \mathcal{D}(x_2, x_3)$.
- Metric learning is a more **constrained and structured** version of similarity learning where distance must follow mathematical metric rules.
- **What is Mahalanobis Distance?**  
	- A generalization of Euclidean distance that takes into account feature scale and correlation by using a learnable matrix $M$; it computes distance as:  
	    $$
	    \mathcal{D}_M(x_1, x_2) = \sqrt{(x_1 - x_2)^T M (x_1 - x_2)}
	    $$
	- It gives a more accurate distance measure when features have different variances or are correlated, unlike Euclidean distance which assumes features are uncorrelated and equally scaled.
	- **It gives us:** flexible and learnable distance that adapts to data structure and serves as a foundation for deep metric learning through decomposition of $M$.
## Mahalanobis Distance -> Similarity Learning
1. Start with a parameterized version of the Mahalanobis distance:
   $$
   \mathcal{D}_M(x_1, x_2) = \sqrt{(x_1 - x_2)^T M (x_1 - x_2)}, \quad M \in \mathbb{R}^{D \times D}
   $$

	- To be a valid metric, $M$ must be **symmetric** and **positive semi-definite**.
	- Learning $M$ directly is difficult due to these constraints.
2. Use the spectral theorem to factorize $M$ as:
	- To make learning easier, we use the spectral theorem to factorize the matrix $M$ as:
	$$M = W^T W$$
		- Which automatically ensures that $M$ is symmetric and positive semi-definite without having to enforce these constraints manually.
	- Substituting this factorization into the Mahalanobis distance formula simplifies it to:
	$$\mathcal{D}_M(x_1, x_2) = \| W x_1 - W x_2 \|_2$$
		- Which means we are now just computing the **Euclidean distance** after applying a linear transformation $W$ to the input vectors.
	- Intuitively, this transformation $W$ **projects the original data into a new space** where Euclidean distances become meaningful, as they reflect the feature correlations and scale adjustments encoded in the original matrix $M$.
3. Replace $W$ with any **non-linear function** $\phi: \mathbb{R}^D \rightarrow \mathbb{R}^N$, e.g., a neural network:
	- Instead of using a fixed linear projection, we now let $\phi$ be a **learnable non-linear mapping** that can model complex patterns in the input space.
	- This makes the distance:
  $$
  \mathcal{D}(x_1, x_2) = \| \phi(x_1) - \phi(x_2) \|_2
  $$

	- We are still using Euclidean distance, but now in the **embedding space** learned by $\phi$, allowing us to capture **semantic relationships** between inputs.
	- The learning goal becomes finding a function $\phi$ that maps similar inputs close together and dissimilar ones far apart in this space.
	- This non-linear flexibility is powerful, but comes with a drawback: 
		- Different inputs may share the same embedding.
		- Since Neural networks may compress the same cluster inputs if it helps training.
		- This leads to zero distance between non-identical inputs, violating identity of indiscernibles.
4. Replace the distance function itself with a general (dis-)similarity function $\mathcal{S}$:
	- Now, we generalize this by replacing Euclidean distance with any differentiable (dis-)similarity function:  
  $$
  \mathcal{D}(x_1, x_2) = \mathcal{S}(\phi(x_1), \phi(x_2))
  $$

	- This allows flexibility in how similarity is measured:
		- $\mathcal{S}$ could still be a **metric** (e.g., cosine distance, Mahalanobis), keeping geometric structure (pseudo-metric).
		- Or $\mathcal{S}$ could be a **non-metric similarity** (e.g., dot product or neural score), entering broader **similarity learning**.
	- We still learn $\phi$, the embedding function, but now with more freedom in how similarity is defined and used.
## Siamese Network
- Siamese networks are trained using [[Contrastive Learning]] to measure the similarity between two inputs.
- Inputs $x_1$ and $x_2$ are processed by the **same encoder** $\phi$, meaning weights are **shared**.
- This guarantees that both inputs are embedded into the same space using identical transformations.
- **Process:**
	![[siamese-network.png|400]]
	- **(a)** In the original data space, samples from different classes are mixed together and not easily separable — the raw input features do not reflect semantic similarity.
	- **(b)** To introduce structure, we use a **distance metric** (e.g., Euclidean) to measure how similar or dissimilar samples are.
	- **(c)** The learning objective is to create an embedding space where:
		- Similar samples (positive pairs) have **low distance**,
		- Dissimilar samples (negative pairs) have **high distance**.
	- **(d)** This is achieved using a **Siamese network**: 
		- two inputs (e.g., a square and a triangle) are fed into **identical encoders** $\phi$ with shared weights. 
		- These encoders compute embeddings $\phi(x_1)$ and $\phi(x_2)$, and the **distance between these embeddings** is computed using a fixed distance function, typically Euclidean:
		    $$
		    \mathcal{D}(x_1, x_2) = \| \phi(x_1) - \phi(x_2) \|_2
		    $$
	    - The output is a **similarity score** — lower if the inputs are similar, higher if they are different.
	- **(e)** As training progresses, the embedding space is gradually shaped so that **samples from the same class cluster together**, while samples from different classes are pushed apart. The resulting space is geometrically meaningful and optimized for tasks like retrieval or verification.
![[siamese-network2.png|400]]

