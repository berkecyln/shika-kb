#AdvancedDeepLearning 
## Defintion
- **Graph Convolutional Networks (GCNs)** are an architecture family within [[Graph Neural Networks (GNNs)]] that lets standard [[Neural Networks]] learn directly from graph-structured data.
- **Main idea:**
	- Combine a node’s features with those of its 1-hop neighbours (degree-scaled average), then pass the result through a shared linear layer + non-linearity for all nodes.
- **Intuition:** 
	- A 1-hop neighbourhood on a graph plays the role of a convolutional kernel’s receptive field on an image.
- The GCN relies on two core concepts:
	- **Graph Locality**  
		- *Local* ⇒ a single layer sees only nodes that are **one edge away**.  
		- Cheap computation and a strong bias toward using nearby structure.  
		- A graph layer is local when every hidden vector $h_i$ depends **only** on its own features $x_i$ and its neighbours $N_i$.  
		- Local layers leave the edge set untouched:  
			  $$f(X,A) = (H,A)$$  
			- This formula says: update features to $H$ but carry forward the same adjacency $A$.  
		- Local layers never add, delete, or reorder edges; changing connectivity (e.g., pooling) is harder because it must also update $A$.  
		- Plain adjacency captures only direct edges, and varying degrees make gradients unstable—hence the need for a better normalisation.  
	- **Graph Laplacian**  
		- **Unnormalised Laplacian:** $L = D - A$  
			  $$L_{ij}=\begin{cases}
			  \mathrm{deg}(i) & i=j\\
			  -1 & i\neq j \text{ and } (i,j)\in\mathcal E\\
			  0 & \text{otherwise}
			  \end{cases}$$  
			- This formula says: $L$ measures how a node differs from each direct neighbour but can explode when degrees vary widely.  
		- Symmetric $\,(L=L^\top)\,$ and positive semi-definite for undirected graphs; in- or out-degree can be used for directed graphs.  
		- Challenges: large degree spread → unstable gradients and domination by high-degree nodes.  
		- **Normalised Laplacian:**  
		  $$L_N = D^{-1/2}LD^{-1/2}= I - D^{-1/2}AD^{-1/2}$$  
			 -  adds degree scaling to stabilise magnitudes.  
		  $$L_{N,(i,j)}=\begin{cases}
		  1 & i=j\\
		  -\dfrac{1}{\sqrt{\deg(i)\deg(j)}} & i\neq j,(i,j)\in\mathcal E\\
		  0 & \text{otherwise}
		  \end{cases}$$  
			- This formula says: $L_N$ rescales each edge so every neighbour contributes equally in magnitude.  
		- **Renormalised Laplacian (used in GCN):** first add self-loops, then normalise—keeps a node’s own feature in the mix and prevents vanishing.  
		- Applying the normalised Laplacian to features gives  
		  $$L_NH=(I-D^{-1/2}AD^{-1/2})H$$  
		  - which expands to  
				$$h_i-\frac{1}{d_i}\sum_{j\in N_i}a_{ij}h_j=\Delta h_i$$ 
		- This formula says: produces the “difference vector” $\Delta h_i$, i.e., how far a node’s feature is from the mean of its neighbours—an explicit smoothness measure.  
		- The normalised Laplacian is therefore the mathematical heart of a GCN’s smoothing behaviour.  ![[normalized-vs-unnormilzied-laplacian.png]]
## Architecture
- **Single GCN layer (Kipf & Welling 2017)**  
	- Derived by approximating spectral graph convolutions.  
		$$H^{(\ell+1)} = \sigma\bigl(\tilde{D}^{-1/2}\tilde{A}\tilde{D}^{-1/2}\,H^{(\ell)}\,W^{(\ell)}\bigr)$$  
		- This formula means: aggregate neighbours with the renormalised adjacency, apply weights $W^{(\ell)}$, then activate with $\sigma$.  
		- $H^{(\ell)}$ — feature matrix at layer $\ell$ ($H^{(0)}\!=\!X$).  
		- $\tilde{A}=A+I$ — adjacency plus self-loops; $\tilde{D}$ — its degree matrix.  
		- $W^{(\ell)}$ — trainable weights; $\sigma$ — e.g., ReLU.  
- **Single-layer process**  
	1. Pick 1-hop neighbours.  
	2. Propagate neighbour representations.  
	3. Update node $i$:  
	   $$h_i^{\ell+1}= \sigma\Bigl(\sum_{j\in N(i)}\frac{1}{\sqrt{\tilde D(i,i)\tilde D(j,j)}}\,h_j^\ell W^\ell\Bigr)$$  
	   - This formula means: sum degree-scaled neighbour vectors (including self) and pass through the shared linear map and activation.  
- **Stacking layers for semi-supervised node classification**  
	- Deeper stacks model larger receptive fields.  
		$$Z = f(X,A)=\text{softmax}\bigl(\hat A\,\text{ReLU}(\hat A X W^{(0)})\,W^{(1)}\bigr)$$ 
		- where $\hat{A}=\tilde{D}^{-1/2}\tilde{A}\tilde{D}^{-1/2}$.  
- **Loss** — cross-entropy on labelled nodes  
	$$\mathcal{L}=-\sum_{l\in y_L}\sum_{f=1}^{F}Y_{lf}\,\ln Z_{lf}$$  
	- $Y_{lf}$  
		- One-hot **label**: 1 if node $l$ truly has class $f$, else 0.  
		- Here $l$ is a labelled node ($l \in y_L$); $f$ ranges over the $F$ classes.
	- **$Z_{lf}$**  
		- Soft-max **prediction**: model’s probability that node $l$ is class $f$.  
		- Probabilities normalise per node: $\sum_{f=1}^{F} Z_{lf} = 1$.
- **Generic message-passing view**  
	![[gcn-layer.png|300]]
	$$h_i=\phi\bigl(x_i\oplus_{j\in N_i}c_{ij}\psi(x_j)\bigr)$$  
	- Transform each neighbour with $\psi$, combine using weights $c_{ij}$ and an order-invariant operator $\oplus$, then update with $\phi$.  
		- $c_{ij}$ — constants from $A$ (e.g., degree scaling).  
		- $\phi,\psi$ — learnable functions; 
		- $\oplus$ — sum/mean/max (permutation invariant).  
- **Why the Laplacian matters**  
	- Acts as a **low-pass filter**, making connected nodes’ embeddings similar.  
	- Symmetric normalisation supports stable training and efficient sparse matrix ops.  
- **Locality in practice**  
	- 1-hop mixing per layer; 2–3 layers are common.  
	- Too many layers → over-smoothing (all nodes look alike).  
	- Residual or jumping-knowledge connections help preserve detail across depth.  
