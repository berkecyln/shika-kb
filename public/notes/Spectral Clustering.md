#ComputerVision
## Definition
- **Spectral clustering** is a technique that groups data by first representing it as a graph, with data points as nodes and similarity (affinity) as edge weights. 
- It then analyzes the "spectrum" (eigenvalues and eigenvectors) of this graph's Laplacian matrix to find a simpler, low-dimensional space where clusters are easier to identify.
- In computer vision, it's used for **unsupervised segmentation** (clustering) problems. It's ideal for cases where it's easy to define the similarity *between* two points (a **pairwise cost**) but hard to define the properties of a single point (a **unary cost**).
	- **Motion Segmentation:** Grouping point trajectories that move together in a video. It's hard to build a motion model for a single object (no unary cost) , but easy to define the pairwise similarity between two trajectories.
	- **3D Surface Reconstruction:** Building a 3D surface from a point cloud. It's hard to define "inside" vs. "outside" (no unary cost) , but easy to define costs for potential surface positions (pairwise costs).
- This is a classical computer vision method that was prominent before the dominance of deep learning.
	- Current approaches often use **deep learning**, such as [[Semantic Segmentation ]]networks (like U-Net) to assign a class label to every pixel, or **Video Object Segmentation** models.
## Unsupervised Clustering
- This is the task of grouping pixels or other data points into meaningful clusters (e.g., objects, regions) *without* any user-provided seeds or labels. It relies only on the pairwise similarity between points.
- Examples include:
	- **Motion Segmentation:** Automatically grouping point trajectories based on their motion similarity.
	- **Image Segmentation:** Automatically partitioning an image into regions based on color/texture similarity, without any user input.
#### Problematic Approaches
- **Minimum Cut (without seeds):**
	- **What it is:** The Minimum Cut method finds a partition in a graph by minimizing the total cost of "cut" edges between nodes.
	- **The issue:** When used *without* unary costs (no t-links), the optimal solution is a **"trivial solution"** with zero cost , where all nodes are assigned to the same cluster. This is because there's no penalty for not cutting anything. This is known as the **"shrinking bias"**.
- **Average Cut (without seeds):**
	- **What it is:** The Average Cut is an alternative criterion that avoids the shrinking bias. It normalizes the cut cost by dividing it by the *size* (number of nodes) of the resulting clusters. A symmetric version is $\frac{cut(A,\Omega-A)}{|A|}+\frac{cut(A,\Omega-A)}{|\Omega-A|}$.
	- **The issue:** Its main issue is that it normalizes by cluster *size* (number of nodes). This can fail in cases where clusters have very different densities; it may try to split a large, dense cluster just because it has many nodes.
- **Agglomerative Clustering:**
	- **What it is:** This is a greedy, "bottom-up" heuristic. It starts with every data point as its own cluster, and then iteratively merges the two closest points/clusters until a stopping threshold is reached.
	- **The issue:** It's a "greedy" algorithm, meaning early mistakes (bad merges) cannot be corrected later. It **does not optimize a global criterion** and is very sensitive to the thresholds you choose.
- **Introduction to the Solution:** To get around these issues, we need a method that optimizes a *global*, *normalized* criterion (like the Normalized Cut) to find a balanced partition.
## Spectral Clustering
- Spectral clustering solves these limitations because it **optimizes a global, normalized criterion** (like the Average Cut or Normalized Cut) using a "relaxed" mathematical approach. This avoids the "shrinking bias" and finds a *balanced* partition where clusters are highly connected internally.
- It's a technique that re-frames the clustering problem:
	1.  It builds a graph of all data points, with edge weights $w_{ij}$ representing their similarity (**affinity**). This forms the affinity matrix $W$.
	2.  It then analyzes the "spectrum" (eigenvalues and eigenvectors) of this graph's **Graph Laplacian** matrix.
	3.  By finding the eigenvectors corresponding to the smallest eigenvalues, we get a new, low-dimensional representation of the data (a **Laplacian Eigenmap**).
	4.  In this new space, the clusters are easily separable , often by just using a simple k-means algorithm.
### Process for 2 Clusters (Binary Segmentation)
- This process finds a "soft" real-valued solution, which we then threshold for our final answer.
- **The Goal:** The core problem is minimizing the "smoothness" energy $$E(u)=\sum w_{ij}(u_{i}-u_{j})^{2}$$
	- We want a labeling $u$ that is as smooth as possible across similar (high $w_{ij}$) pixels.
- **The Problem:** 
	- Simply minimizing this leads to a "trivial solution" (a useless constant value) where $E(u)=0$.
- **The Trick:** 
	- We add mathematical constraints to *outlaw* this trivial solution.
    - $u^{\top}1=0$ (Orthogonality): This means the solution must be orthogonal to the constant vector, which bans the constant non-zero solution.
    - $|u|=1$ (Unit Length): This bans the all-zero trivial solution and makes the solution independent of scale.
- **The Math:** 
	- This constrained optimization problem is *identical* to a standard eigenvalue problem.
    - The energy function $E(u)$ can be rewritten in matrix form as $u^{\top}(D-W)u$.
    - The matrix $W$ is the affinity matrix , and $D$ is a diagonal matrix of node connection strengths ($d_i = \sum_j w_{ij}$).
    - The matrix $(D-W)$ is the **Graph Laplacian**.
- **The Eigenvalue Problem:** 
- The problem becomes finding the $u$ that minimizes the **Rayleigh quotient**: $$u^{*}=argmin_{u}\frac{u^{\top}(D-W)u}{u^{\top}u}$$
- **The Trivial Solution (Eigenvector 1):** 
	- The solution that *truly* minimizes this is the eigenvector for the **smallest eigenvalue** (which is 0). This corresponds to the useless constant vector.
- **The Real Solution (Eigenvector 2):** 
	- The solution we *actually* want is the **eigenvector corresponding to the second smallest eigenvalue**. By definition, this eigenvector is orthogonal to the first (trivial) one, so it automatically satisfies our constraint.
- **Final Step:** 
	- This 2nd eigenvector is our "soft" real-valued solution. We get our final 2-cluster segmentation by **thresholding** it (e.g., positive values = cluster 1, negative values = cluster 2).
### Multiple Clusters
- To get $K$ clusters, we compute the **$K$ smallest eigenvalues.
- The corresponding $K$ eigenvectors form a new **$K$-dimensional space**, called the **Laplacian eigenmap**.
- We then map each node (pixel) to this new $K$-dimensional vector.
- In this new space, the clusters are clearly separated, so we can just run a simple **k-means** algorithm to get the final labels.
### Balancing
- The **balancing property** is an inherent bias of spectral clustering (from the Average/Normalized Cut) to prefer creating **equally sized regions**.
- **Result:** 
	- If the affinity matrix is not informative (e.g., all affinities are constant), the algorithm won't find the data's true structure.
	- It will just default to splitting the graph into simple, equally-sized geometric chunks, which correspond to the **Fourier basis** (simple wave patterns)
- **Solution:** 
	- The main "solution" is to be aware of this and ensure your affinities are meaningful. 
	- Using the **Normalized Cut** (which normalizes by cluster "volume," not just "size") is also more robust and can better separate areas of different connectivity.
## Bonus: Coherent Subset
- This is a different graph problem: 
	- finding the single **most connected subset** of nodes in the graph ($max_{A}(\frac{assoc(A,A)}{|A|})$). 
	- This can be used to find the main cluster and identify outliers (the points *not* in this subset).
- It's connected to this topic because it's *also* a graph analysis problem solved with eigenvectors. 
- *However*, instead of the *smallest* eigenvector of the *Laplacian ($D-W$)*, this problem is solved by finding the **largest eigenvector** of the **affinity matrix ($W$)**. 
- It's a core part of the PageRank algorithm.