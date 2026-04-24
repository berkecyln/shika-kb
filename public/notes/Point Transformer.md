#AdvancedDeepLearning

## Definition
- One of the models type of [[Vision Transformers]] designed for 3D point cloud data.
- Point clouds are unordered sets of 3D points — unlike images, they don’t lie on a grid.
- [[Transformers]] are ideal for video because they are **permutation-invariant**, **cardinality-invariant**, and can model both **local and global interactions**.
	- **Permutation invariance** is ensured by self-attention’s symmetric, shared-weight operations over tokens (and any set-wise pooling), so reordering inputs doesn’t change the output.
	- **Cardinality invariance** is ensured by normalized attention (softmax over all tokens or fixed-k neighbors) and set pooling (mean/max), which yield fixed-size outputs regardless of how many tokens are fed in.
## Architecture
![[point-transformer.png|650]]
- Full Point Transformer network follows a U-Net-style architecture for point cloud processing:
	- **Point Transformer Blocks**: Operate on local neighborhoods using vector attention.
		- Sequence: Linear → Point Transformer → Linear.
	- **Transition Down**: Reduces the number of points while enriching features.
		- Steps: Farthest point sampling → k-Nearest Neighbors (kNN) → MLP → local max pooling.
	- **Transition Up**: Upsamples features to higher resolutions for dense prediction tasks.
		- Uses interpolation + summation to reconstruct spatial detail.
	- Final MLP: Predicts per-point labels (e.g., segmentation) or scene-level labels (e.g., classification).
	![[transition-operations.png|600]]
- **Point Transformer Layer**  
	- The core component performing **vector self-attention** within each local neighborhood.
	- Each point $y_i$ aggregates its neighbors using the formula:
	$$
	y_i = \sum_{x_j \in \mathcal{X}(i)} \rho \left( \gamma(\phi(x_i) - \psi(x_j) + \delta) \right) \odot (\alpha(x_j) + \delta)
	$$
	
	- Intuition:
		- Instead of dot product, it uses **feature subtraction** between query and key embeddings to compare points.
		- A learnable ==relative position encoding== $\delta = \theta(p_i - p_j)$, modeled by an [[Multi-Layer Perceptrons (MLPs)|MLP]], captures 3D geometric context.
		- The attention scores are then used in a **channel-wise manner** (via element-wise multiplication) to weight the values.
		![[point-transformer-layer.png|600]]
## Point Transformer v3  
- Point Transformer v3 introduces architectural simplifications to improve **efficiency, scalability, and speed**, with minimal performance loss:
	- Replaces expensive kNN with **approximate neighbors**.
	- Applies **serialization using space-filling curves** (e.g., **Z-order**, **Hilbert curves**) to linearize the point cloud while preserving local structure.
	- Runs **windowed attention** over serialized windows, reducing global attention overhead.
	- **Shuffles and repeats** the serialization multiple times to allow attention across diverse neighborhoods.
> **Core idea**: Convert point cloud into a sequence using spatially coherent serialization, then apply transformer-style attention over fixed-size windows in a memory-efficient manner.
![[serialization-pipeline.png]]
- **Serialization Pipeline**  
	- **Initialization**:
		- Input point cloud is serialized into a 1D sequence using a space-filling curve.
			- **Z-order** and **Hilbert curves** map 3D coordinates to a linear order while preserving locality.
	- **Encoding**:
		- Points are grouped into grids (grid pooling) and **randomly shuffled** to avoid order bias.
		- A specialized layer called **xCPE** (extended Conditional Positional Encoding) adds flexible spatial context.
	- **Encoder Block**:
		- Standard transformer sequence: LayerNorm → Attention → LayerNorm → MLP.
	![[seralization-pvt3.png]]
## Applications
- 3D scene segmentation
- Object classification in LiDAR data
- 3D shape recognition
- Robotics and AR/VR spatial understanding
## Advantages & Disadvantages
| Aspect                   | Advantage                                            | Disadvantage                         |
| ------------------------ | ---------------------------------------------------- | ------------------------------------ |
| Permutation-invariance   | Handles unordered point sets naturally               | Higher complexity than CNNs          |
| Local + global reasoning | Learns fine structure and full context               | Expensive on large point clouds      |
| Positional encoding      | Learns spatial relationships effectively             | Depends on high-quality coordinates  |
| Scalability in PTv3      | Fast and memory efficient with approximate neighbors | Slight drop in precision vs full-kNN |

