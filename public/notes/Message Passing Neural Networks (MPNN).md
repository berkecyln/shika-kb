#AdvancedDeepLearning  
## Defintion  
- **Message Passing Neural Networks (MPNNs)** are an architecture family within [[Graph Neural Networks (GNNs)]]
- **Main idea:** 
	- Learn explicit **messages** that travel along edges, then update each node with an aggregated summary of its incoming messages.  
- **Intuition:** 
	- Think of every edge as a “mail route” that delivers a parcel (message vector) from one node to another; nodes open their inbox, read all parcels, and write a new diary entry (embedding).  
- **Key points**  
	- Can seamlessly include **edge features**—e.g., bond types in molecules, relation labels in knowledge graphs.  
	- By choosing the message function and update function, MPNNs can reproduce [[Graph Convolutional Networks (GCN)]], [[Graph Attention Networks (GATs)]], and many other variants.  
- **Challenges**: 
	- Sending unique messages on very large, dense, or dynamic graphs may raise **scalability and learnability** issues.
## Architecture  
![[mpnn-flow.png]]
1. **Node-to-Edge (“v → e”)** – *left box*  
	- Start with the **node embeddings** $h_3^\ell ,h_4^\ell,\dots$ and any existing **edge features** (small green/blue squares).  
	- For every directed edge $(i,j)$, concatenate $\bigl(h_i^\ell,h_j^\ell,x_{(i,j)}\bigr)$ and feed it through the **edge MLP $f_e^\ell$** (thin arrow in the insert).  
	- Output is the **message / edge embedding** $m_{(i,j)}^\ell$, shown as a stack of green squares.  
	- **Formal Message Function:**  
		$$
		\underbrace{m^{\,\ell}_{(i,j)}}_{\text{edge message}}
		= f^{\,\ell}_{e}\!\bigl(h^{\ell}_i,\;h^{\ell}_j,\;x_{(i,j)}\bigr)
		$$
		- $h^{\ell}_i,\,h^{\ell}_j$: node embeddings at layer $\ell$.  
		- $x_{(i,j)}$: edge feature (initial or evolving).  
		- $f^{\ell}_{e}$: learnable MLP encoding how node $i$ wants to influence node $j$.  
		- **Note:** messages are **directional**; usually $m^{\ell}_{(i,j)} \neq m^{\ell}_{(j,i)}$.
2. **Edge-to-Node (“e → v”)** – *right box*  
	- After messages are computed for each directed edge $(i \to j)$, they are **delivered to the target node** $j$.  
	- Each node $j$ collects all **incoming messages** $\{m_{(i,j)}^\ell\}_{i \in \mathcal{N}_j}$.  
		- These represent what each neighbour $i$ wants to tell $j$.  
	- These messages are **aggregated** using an **order-invariant** operation like sum or mean:  
	  $$
	  m^{\text{agg}}_j = \sum_{i \in \mathcal{N}_j} m_{(i,j)}^\ell
	  $$
	- This gives a **single summary vector** for node $j$.  
	- This summary is **not used to create a new edge**. Instead, it is **combined with node $j$’s own features** (e.g. $x_j$ or $h_j^\ell$) and passed through the **node MLP $f_v^\ell$** to compute the updated embedding:  
	  $$
	  h_j^{\ell+1} = f_v^\ell\left(m^{\text{agg}}_j,\; x_j\right)
	  $$
	- The result is a **new node embedding** for $j$, shown as the new coloured rectangle in the image.  
	- This step is about **updating node features**, not changing the graph structure.
	- **Formal Aggregation and Node Update:**  
	$$
	h^{\ell+1}_j
	= f^{\,\ell}_{v}\!\Bigl(\,x_j,\;\bigoplus_{i\in\mathcal N_j} m^{\ell}_{(i,j)}\Bigr)
	$$
		- $\bigoplus$: permutation-invariant reducer (sum/mean/max).  
		- $f^{\,\ell}_{v}$: learnable node update function.  
		- *Sentence:* node $j$ reads all parcels, summarises them, then writes a new embedding into its notebook.
3. **Layer stacking** – Running the pair $[v \to e \;\rightarrow\; e \to v]$ for $L$ layers lets information propagate up to $L$-hops across the graph.
-  **Putting it together (layer summary)**  
	$$
	\;h^{\ell+1}_j
	     = f^{\,\ell}_{v}\!\Bigl(
	       x_j,\;
	       \bigoplus_{i\in\mathcal N_j}
	       f^{\,\ell}_{e}(h^{\ell}_i,\,h^{\ell}_j,\,x_{(i,j)})
	     \Bigr)\;
	$$

	- For each node $j$, compute a message from every neighbour $i$ via $f_e$, aggregate these messages with $\bigoplus$, and feed the result plus $x_j$ into $f_v$ to obtain the new embedding.
![[mpnn.png]]

### Design freedom  
| Component | Typical choices | Effect |
|-----------|-----------------|--------|
| **$f_e$** (message) | MLP, attention, edge-gated MLP | Encodes how edge features/control affect the message. |
| **Aggregation** $\bigoplus$ | sum, mean, max, attention-weighted sum | Needs to be permutation-invariant. |
| **$f_v$** (update) | GRU/LSTM, MLP + ReLU, residual add | Controls how much new message overrides old state. |

By tailoring these three pieces, MPNNs can mimic specialised layers (e.g., GCN = linear $f_e$ + mean; GAT = attention-weighted $f_e$ + sum).
