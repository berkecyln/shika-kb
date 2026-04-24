#AdvancedDeepLearning 
## Defintion
- **Graph Attention Networks (GATs)** are an architecture family within [[Graph Neural Networks (GNNs)]] and it extend [[Graph Convolutional Networks (GCN)]] by replacing the fixed, degree-scaled average with a **learnable [[Attention]] mechanism**.
- **Main idea:** 
	- Learn attention coefficients that weight each neighbour differently, aggregate these weighted features, then apply a shared linear layer + non-linearity (often in multiple heads for stability).
- **Intuition:** 
	- Attention acts like an adaptive convolution kernel—within the 1-hop neighbourhood it highlights the most relevant neighbours while down-weighting the rest, similar to self-attention in Transformers but restricted to the graph’s local receptive field.
- **Why attention?**  
	- Assigns **different weights (attentional coefficients $\alpha_{ij}$)** to each neighbour, letting the model focus on the most relevant nodes or features.  
	- Handles neighbourhoods of unequal importance far better than uniform averaging.
- **Key features**  
	- **Multi-head attention:** run several independent attentions in parallel, then concatenate/average the results → stabilises learning and boosts expressiveness.  
	- Still local (1-hop per layer) and permutation-equivariant, but far more flexible than a standard GCN.
## Architecture 
- **Attention-Mechanism Pipeline**:  
	![[gats-attention-pipeline.png]]
	- **Shared projection:** Multiply every node feature $x$ by the same weight matrix $W$$\;\rightarrow Wx$.  
	- **Pairwise concat:** For each edge $(i,j)$ form $[Wx_i \Vert Wx_j]$ so the model “looks at” both endpoints together.  
	- **Scoring:** Dot-product with a learnable vector $a$ and pass through **Leaky ReLU** 
		- Raw compatibility score $e_{ij}$.  
	- **Normalise:** Apply **soft-max over all neighbours $j$ of $i$**: $\alpha_{ij}=\text{softmax}_j(e_{ij})$.  
	- **Result:** $\alpha_{ij}$ is a data-dependent weight: 
		- The larger it is, the more neighbour $j$ will influence node $i$ in the next step.  
- **Feature Update with Learned Coefficients**  
	![[gats-feature-update.png]]
	- Each incoming edge now carries its weight $\alpha_{ij}$ (thicker arrow → higher weight)
		- Self-loop weight $\alpha_{ii}$ preserves the node’s own information.  
	- Node $i$ combines the **weighted** neighbour features, then applies a shared linear map + non-linearity:  
  $$
    x'_i=\sigma\!\Bigl(\sum_{j\in\mathcal N_i}\alpha_{ij}W x_j\Bigr)
  $$  
	- The greater $\alpha_{ij}$, the more $x_j$ contributes to the new embedding $x'_i$.
- **Graph Attention Layer:**  
	![[Gat-layer.png|200]]
	$$
	h_i=\phi\!\Bigl(x_i,\;\bigoplus_{j\in\mathcal N_i}\underbrace{a(x_i,x_j)}_{\alpha_{ij}}\;\psi(x_j)\Bigr)
	$$

	- **$x_i$** – feature vector of node $i$.  
	- **$\psi(x_j)$** – shared linear projection for neighbour $j$.  
	- **$\alpha_{ij}=a(x_i,x_j)$** – attention coefficient computed by the pipeline above.  
	- **$\bigoplus$** – permutation-invariant aggregator (*sum* by default).  
	- **$\phi(\cdot)$** – update function (e.g., activation) that yields the final embedding $h_i$.
## Multi-head variant  
- Run $K$ independent attentions and concatenate/average:  
$$
h_i = \Big\Vert_{k=1}^{K}\!\phi^{(k)}\!\Bigl(x_i,\sum_{j\in\mathcal N_i}\alpha^{(k)}_{ij}\psi^{(k)}(x_j)\Bigr)
$$  
- Each head learns its own notion of importance; merging them enriches the representation and stabilises training.
