#AdvancedDeepLearning 
## Definition
- Hierarchical 3D Voxel [[Convolution]] is a variant of [[3D Voxel Convolutions]] that processes multi-resolution voxel grids to handle 3D data more efficiently.
- ==Note==: What is a voxel ?
	- A voxel represents a small cube-shaped unit of space in a 3D grid. 
	- It stores information about a value in that 3D space (like place, color, or density).
- Instead of relying on a single high-resolution voxel grid (which is memory-intensive), it constructs multiple voxel grids at different resolutions—starting from a coarse (low-resolution) level that captures the overall shape, and progressively refining to finer (high-resolution) levels that preserve detailed geometry.
- Most of the models use **Octrees** to represent these coarse-to-fine voxel hierarchies.
	- Octrees are **tree-based 3D data structures** that recursively subdivide space—enabling efficient representation of both empty regions and detailed geometry where needed.
	- By doing this it try to solve costly encoding of free space in classic 3D Voxel Convolutions
![[Octrees.png|600]]
- **Usage Areas**
	- Large-scale 3D scene understanding (e.g., semantic segmentation in 3D environments)
	- Robotics and autonomous driving (processing LiDAR or scene voxels)
	- Medical imaging where resolution trade-offs are necessary
## How It Works
- Input data is voxelized at multiple resolutions (e.g., 32³, 64³, 128³).
- Lower resolutions capture coarse global structure; higher resolutions capture fine local details.
- The network applies [[3D Convolution]] across these levels and often fuses features across the hierarchy (e.g., encoder-decoder style).
- This allows capturing context at different scales while keeping computation more efficient than a full high-res 3D grid.
## Models
#### OctNet:
- OctNet introduces a hybrid grid–octree structure, where each cell of a coarse 3D grid holds a shallow octree (typically depth 3).
- This allows adaptive resolution: dense representation where geometry exists, sparse elsewhere.
- 3D Convolution is redefined to operate only on the occupied voxels, by aggregating features from neighboring octree cells.
- **Convolution**:
	- Redefines standard 3D conv. to operate only on occupied voxels using the octree structure.
	- Unlike standard convolution, it does not sweep over the full voxel grid, but only over regions with actual data.
	- Avoids scanning the entire grid-skips empty space, saving computation.
	- Convolution is applied locally within the tree, based on neighboring active nodes.
- **Pooling:**
	- Performed by collapsing lower octree nodes into parent nodes
	- 8 neighboring shallow octrees are merged into one shallow octree.
	- To merge we move each voxel on level deeper -> max level voxels are pooled(deleted)
	- Effectively reducing resolution while respecting spatial structure.
- **Unpooling:**
	- Used to increase spatial resolution after pooling in octree-based network.
	- A shallow octree of depth $d$ is transformed into 8 shallow octrees of depth $d−1$.
	- Each depth-0 node creates a finer local grid, increasing output detail.
	- ==Note==: Although octree depth decreases, the resolution of the voxel grid increases.
		- We decease depth of to tree since we replace the current node with 8 new nodes not adding them as child. 
		- Which increase the representativeness so it increase resolution.
- OctNet is highly memory-efficient.
- Used for 3D object recognition, semantic segmentation, and dense volumetric prediction.
#### Octree Generating Networks (OGN):
- OGN goes beyond OctNet by making the octree itself a learnable output of the network.
- Instead of just operating on an octree, it predicts the structure and occupancy of the octree during inference.
- The model starts from a coarse voxel and recursively generates finer octree nodes only where needed.
- This enables efficient 3D reconstruction and dense voxel generation with significantly fewer computations.
- Convolution and upsampling are guided by the evolving octree structure, reducing memory cost during both training and inference.
- Ideal for tasks like 3D shape generation, reconstruction from partial views, and scene completion.
![[octree-generative-model.png]]
## Pros & Cons
**Pros:**
- More memory and compute-efficient than full-resolution voxel grids. 
	- They scale really well.
- Captures both global context and local detail via hierarchical structure
- Enables deeper models for 3D tasks
**Cons:**
- Implementation is more complex than flat voxel CNNs
- Performance at the same resolution can be reduced because feature maps are not at high resolution everywhere
- Still struggles with computation over empty voxels
