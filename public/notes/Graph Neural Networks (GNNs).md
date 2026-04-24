#AdvancedDeepLearning 
## Definition
- Graph Neural Networks (GNNs) are a type of [[Neural Networks]] in [[Deep Learning]] designed for relational, graph-structured data.
- **Applications**
	- Point Cloud Classification & Segmentation,
	- Scene Graph Generation
	- Traffic Forecasting
	- 3D Multi-Object Tracking
	- Recommender Systems
	- Drug Discovery
- **What is Graph?**
	- A graph  $\mathcal{G} =(\mathcal{V},\mathcal{E})$ consist of:
		- a non-empty finite set of **nodes (vertices)** $\mathcal{V} = \{1,\dots,n\}$
		- a finite set of **edges** $\mathcal{E} \subseteq \mathcal{V} \times \mathcal{V}$
		![[node-edge.png|400]]
	- Nodes are denoted as $i \in \mathcal{V}$ and edges as $(i,j) \in \mathcal{E}$
	- The number of nodes is $\mid \mathcal{V} \mid = N$
	- There is two types of graph:
		- **Directed:** Edges are ordered pairs. $(i,j),(j,i) \in \mathcal{E}: (i,j) \neq (j,i)$
		- **Undirected:** Edges are unordered pairs. $(i,j),(j,i) \in \mathcal{E}: (i,j) = (j,i)$
		![[undirected-directed.png|400]]
- **Why we use Graph?**
	- Many real-world objects (molecules, social networks, road maps, knowledge bases) are naturally relational; graphs keep these relations explicit instead of flattening them.
	- Graphs handle variable-sized neighbourhoods and irregular structures that CNNs/RNNs cannot capture.
	- Encoding relationships directly gives models an **inductive bias** to respect interaction patterns, often leading to better generalisation with fewer parameters.
	- Operations on graphs are typically **sparse**, so computation scales with edges, not with the square of nodes.
	- Graph representations let us reason about entities (*nodes*) and interactions (*edges*) jointly, enabling tasks such as node classification, link prediction and whole-graph regression.
- **What is Adjacency Matrix?**
	- The adjacency matrix is defined as $A \in \{0,1\}^{N \times N}$ where:
	$$
	a_{ij} = 
	\begin{cases}
	1 &\text{if } (i,j) \in \mathcal{E}\\
	0 &\text{otherwise}
	\end{cases}
	$$
	- Adjacency Matrix for Undirected Graphs: $A = A^T$ ![[adjanceny-matrix-for-undirected-graph.png|500]]
	- Adjacency Matrix for Directed Graphs: $A \neq A^T$ ![[adjancency-matrix-for-directed-graph.png|500]]
- **Classical Graph Learning Pipeline:**
	- **Node Classification**
		- Input = node features **X** + adjacency **A**.  
		- A GNN turns each node into a latent vector **hᵢ**.  
		- A lightweight classifier (often just a linear layer) maps $h_j \rightarrow z_j$, the node label.  
		- No global pooling is needed—each prediction is made from its own embedding.  
		- Typical uses: spam-user detection, protein residue function, paper subject tagging.  
		![[node-classification.png]]
	- **Graph Classification**
		- Run a GNN to obtain node embeddings **hᵢ**.  
		- Apply a permutation-invariant **readout** (sum / mean / attention) to merge all **$h_j$** into one graph vector $z_G$.  
		- A classifier on $z_G$ outputs the graph label.  
		- Works for tasks like molecule toxicity, whole-scene classification, program bug detection.  
		![[graph-classification.png]]
	- **Link Prediction**
		- GNN encodes nodes into embeddings $h_i$ and $h_j$.  
		- Combine pair (dot-product or concat + MLP) to score probability of an edge $z_{ij}$.  
		- Can be trained jointly with node or graph heads for richer supervision.  
		- Applications: friend/recommendation suggestions, knowledge-graph completion, missing-edge recovery.  
		![[link-prediction.png]]
## Properties
- **Key requirements for graph operations**
	- Respect **connectivity**: a node’s representation should depend primarily on its neighbours.
	- Be **permutation-aware**: re-labelling (shuffling) nodes should not change the output.
	- Handle **variable graph sizes** and **sparse** edge patterns.
- **Outcome Rule:** operations must ignore the arbitrary order of rows in $X$ (node feature stack)
	$$
	X = [x_0, \dots,x_{N-1}]^\top \in \mathbb{R}^{N \times D}
	$$
- We can construct graph neural networks with two abstract operations:
	- **Maps (equivariant):** $H = f_{\text{map}}(X, A)$
		- Converts $X \in \mathbb{R}^{N \times D_{in}}$ to $H \in \mathbb{R}^{N \times D_{out}}$.
		- Goal: Give each node its own new feature based on its neighbors.
			- Node wise updates
		- **Maps must be permutation equivariant!**
			- If we permute node order with a permutation matrix $P$, the output permutes in exactly the same way:
			$$
			f_{\text{map}}(PX,PAP^\top)=P\,f_{\text{map}}(X,A)=PH
			$$
			- *Intuition:* the model’s internal numbering may change, but each node still ends up with its own correct embedding.
		- What if is not permutation equivariant ?
			- All nodes would collapse to the **same single output**
			- You could no longer do node-level tasks or pass meaningful information to deeper layers.
	- **Reductions (invariant):** $y = f_{\text{red}}(X, A)$
		- Collapse all node features into a single graph summary
		- **Permutation invariant** means reordering nodes leaves $y$ unchanged:
			$$
			f_{\text{red}}(PX,PAP^\top)=f_{\text{red}}(X,A)=y
			$$
			- *Intuition:* graph-level prediction (e.g. “toxic molecule?”) should not depend on how nodes are indexed.
		- What if is not permutation invariant ?
			- If the reduction were merely equivariant, its output would permute with node order—meaning you’d get different graph predictions for the same molecule just because atoms were shuffled. That is clearly wrong.
	- Both must ignore node ordering induced by $X$; adjacency $A$ tells the real structure.
- **How do we ensure permutation equivariance in practice?**
	- **Local neighbourhood aggregation**: For each node $i$ gather multiset $\{x_j\mid j\in\mathcal{N}_i\}$ and apply a permutation-invariant aggregator (sum/mean/max or attention weights).
	- Compose **learnable functions**:
		- Message MLP $\psi$: encodes each neighbour.
		- Aggregator $\text{AGG}$: invariant over neighbour order.
		- Update MLP $\phi$: mixes self-feature with aggregated message.
		$$
		h_i^{(\ell+1)}=\phi\!\big(h_i^{(\ell)},\,\text{AGG}_{j\in\mathcal{N}_i}\psi(h_j^{(\ell)})\big)
		$$
	- If the neighbourhood combiner (AGG) is blind to the order of its inputs **and** the same little networks $\psi$ and $\phi$ are reused at every node, then re-labelling the whole graph only re-labels where each already-correct node embedding is stored—nothing else changes—so the layer is automatically permutation-equivariant.
	- **Readout**: after several map layers, apply a final invariant reducer (e.g. global sum) to obtain graph-level output.
- ==Note:== [[Point-based Convolutions#PointNet]] is essentially a GNN on a graph that has only self-loops—apply one shared MLP to every point (equivariant map) and a global max/sum pool (invariant readout).
## Architecture Types
- We have three main/most used GNN layer types:
	- **[[Graph Convolutional Networks (GCN)]]**
		- Averages and re-weights neighbour features using the normalised adjacency; conceptually similar to a low-pass graph filter.
	- **[[Graph Attention Networks (GATs)]]**
		- Learns attention coefficients so each neighbour contributes a data-dependent weight rather than an equal share.
	- **[[Message Passing Neural Networks (MPNN)]]**
		- Abstract framework where **messages** and **updates** are arbitrary learnable functions, subsuming GCN, GAT and many others.

| Type                | GCN                                                      | GAT                                        | MPNN                                                   |
| ------------------- | -------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------ |
| Key Concept         | Spectral graph convolution (weighted neighbourhood mean) | Self-attention scores on edges             | Generic message → aggregate → update pipeline          |
| Edge Features       | Not directly supported                                   | Not directly supported                     | **Yes** – passed into message function                 |
| Attention Mechanism | No                                                       | **Yes** (additive or dot-product)          | Optional (depends on message function design)          |
| Advantages          | Simple, fast, few parameters; good baseline              | Learns which neighbours matter most        | Highly flexible; can model rich edge/node attributes   |
| Disadvantages       | Equal weighting may hurt expressiveness; oversmoothing   | Expensive on dense graphs; attention noise | More hyper-parameters; may overfit if not regularised  |
- **When to choose which?**
	- **GCN** for quick prototypes and very large homogeneous graphs.
	- **GAT** when importance of neighbours varies and interpretability of weights is helpful.
	- **MPNN** for chemistry/recommendation where edge types or directions carry key information.
- Additionally sometimes we may need to reduce the nodes in a graph
	- In that case we need some **pooling** to create a smaller or single representation.
- **Standard pooling:** `sum()`, `mean()`, `max()`, `min()`
- **Learnable Pooling:**
	- **Score-based**
		- **Top-K pooling**  
			- Compute a scalar relevance score for each node, keep the top $k$ (learned or fixed ratio) and drop the rest; edges among selected nodes are preserved.
		- **Self-attention Pooling**  
			- Use an attention mechanism to compute continuous weights, then take a weighted sum or pruning based on those weights; can softly focus on important subgraphs.
		- **Edge pooling**  
			- Score edges and iteratively **contract** (merge) the highest-score edges, combining their incident nodes; produces coarser graphs while respecting connectivity.
	- **Cluster-based**
		- **Differentiable pooling (DiffPool)**  
			- Learn an assignment matrix $S\in\mathbb{R}^{N\times C}$ that softly maps $N$ nodes to $C$ clusters; new node features are $S^\top X$, new adjacency is $S^\top A S$; trained end-to-end so the network finds task-oriented communities.

