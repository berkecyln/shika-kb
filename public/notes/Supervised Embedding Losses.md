#AdvancedDeepLearning  
## Definition
- **Why use new losses then Contrastive or triplet Loss ?**
- While [[Contrastive Learning]] has been highly effective in representation learning, it suffers from two key limitations:  
	- **Locality (Expansion Problem):**  
		- Losses like contrastive or triplet loss only act on small sets of samples (e.g., pairs or triplets).  
		- No guarantee that all similar samples will be globally close in the embedding space.  
		- Adding more samples improves this but leads to high computational complexity.
	- **Sampling (Efficiency Problem):**  
		- Relies heavily on careful [[Sample Mining]] of informative (e.g., hard or semi-hard) examples.  
		- Many samples contribute zero loss, wasting computation.  
		- Sampling becomes even harder in large-scale or distributed settings.
- To overcome these, we revisit **supervised classification losses** — but with modifications tailored to embedding learning.
## Softmax Loss  
- The standard **softmax loss** (a.k.a. categorical cross-entropy) is defined as:  
	  $$
	  \mathcal{L}_{\text{softmax}} = -\sum_{k=1}^N \log \left( 
	  \frac{\exp(W_{y_k}^T \phi(x_k) + b_{y_k})}
	  {\sum_{j=1}^{C} \exp(W_j^T \phi(x_k) + b_j)}
	  \right)
	  $$
	- Where:
		- $x_k$: input sample  
		- $y_k$: its class label  
		- $\phi(x_k)$: embedding  
		- $W$, $b$: weights and biases of the classifier layer  
			![[softmax-loss.png|500]]
- While useful for classification:
	- Embeddings are **linearly separable** but may have **high intra-class variance**.
	- Not optimal for similarity tasks that depend on distance consistency.
## Center Loss  
- To reduce intra-class variance, **center loss** adds a penalty term that pulls embeddings toward class-specific centers:  
	  $$
	  \mathcal{L}_{\text{center}} = \mathcal{L}_{\text{softmax}} + \frac{\lambda}{2} \sum_{k=1}^N \| \phi(x_k) - c_{y_k} \|_2^2
	  $$

	- Where:
		- $c_{y_k}$ is the learned center for class $y_k$.
		- $\lambda$: balance between softmax and center components.
		![[center-loss.png|500]]
- **Benefits**:
	- Encourages tight clustering of each class.
	- Avoids the need for pair/triplet mining.
	- Trains on individual samples rather than pairs/triplets.
- **Limitations**:
	- Only enforces intra-class compactness.
	- No direct control over inter-class separation.
## Angular Softmax Loss (A-Softmax)  
- Embeddings from softmax loss tend to have an **angular distribution**, so enforcing **Euclidean margins** is not ideal.
- A-Softmax addresses this by projecting embeddings onto a **hypersphere** and operating in **angular space**:
	- Normalize weights and embeddings:  
	    $$
	    \|W_j\| = 1, \quad \|\phi(x_k)\| = 1
	    $$
	  - Compute cosine similarity:
	    $$
	    W_j^T \phi(x_k) = \cos(\theta_{j,k})
	    $$

	- **Scaled angular softmax loss**:
	  $$
	  \mathcal{L}_{\theta\text{-softmax}} = -\sum_{k=1}^N \log 
	  \left(
	  \frac{\exp(s \cdot \cos(\theta_{y_k,k}))}
	  {\sum_{j=1}^{C} \exp(s \cdot \cos(\theta_{j,k}))}
	  \right)
	  $$
		- where $s$ is a scaling factor (hypersphere radius).
## ArcFace (Additive Angular Margin Loss)  
- ArcFace introduces a **margin $m$** in angular space to better enforce inter-class separation:
  $$
  \mathcal{L}_{\text{ArcFace}} = -\sum_{k=1}^N \log 
  \left(
  \frac{\exp(s \cdot \cos(\theta_{y_k,k} + m))}
  {\exp(s \cdot \cos(\theta_{y_k,k} + m)) + \sum_{j \neq y_k} \exp(s \cdot \cos(\theta_{j,k}))}
  \right)
  $$

![[arcface.png|500]]
- **Key Concepts**:
	- $\theta_{j,k}$: angle between embedding $\phi(x_k)$ and weight $W_j$
	- $m$: angular margin
	- $s$: scale
- **Benefits**:
	- Encourages **both intra-class compactness** and **inter-class separation**.
	- More discriminative embeddings.
	- Does not rely on sample pairs or mining.
- **Angular Margin Methods**  
	- **SphereFace**: Original angular margin loss, more complex margin formulation.  
	- **CosFace**: Adds a cosine margin in the normalized space.  
	- **AdaCos**: Learns the scaling factor $s$ adaptively.  
	- **Sub-center ArcFace**: Allows multiple centers per class to model intra-class diversity.

## Comparison with Contrastive Learning  
| Feature                | Contrastive Loss      | ArcFace / Angular Margin Loss |
| ---------------------- | --------------------- | ----------------------------- |
| Training Type          | Self-supervised       | Supervised                    |
| Uses Label Information | No                    | Yes                           |
| Requires Sampling      | Yes                   | No                            |
| Global Structure       | Implicit (via mining) | Explicit                      |
| Intra-Class Control    | Hard (collapse risk)  | Directly enforced             |
| Inter-Class Margin     | Not guaranteed        | Angular margin                |

- **Angular margin methods** solve key problems in contrastive setups:
	- Avoid the need for hard sample mining.
	- Provide global embedding structure.
	- However, they **require class labels**, so they are not applicable to fully unsupervised tasks.
- In domains where labels are available and embeddings are critical (e.g., **face recognition**), **ArcFace and similar losses outperform contrastive approaches**.