#AdvancedDeepLearning 
## Definition
- Sparse [[Convolution]] is a variant of standard convolution that operates only on non-empty (active) locations within sparse tensors, like voxelized 3D data.
- Sparsity means that most of the space is empty, and computations are needed only for a small fraction of the input.
- Normally convolution operates on both active and non-active sites.
	- Which prevents preserving sparse structure of the input.
	- Each convolution operation **spreads (dilates)** the non-zero activations into neighboring empty locations.
	- As a result, the set of active sites grows rapidly with each layer, causing a loss of sparsity.    
	- This leads to features becoming diluted across many locations, which makes it harder for information to propagate efficiently through the network.
- To solve this issue we use sparse convolution in sparse inputs
## Types:
##### Regular Sparse Convolutions (SC):
- Convolutions operate **only at active sites**, where the kernel overlaps an active voxel.
- Dilation problem persist since after each convolution, the number of active voxels increases because neighboring empty voxels may become active.
- This causes loss of sparsity and growing memory/computation costs in deeper layers.
- More efficient than dense conv. for sparse data, but not perfectly efficient due to dilation.
- Receptive filed: $r = \frac{filter-size -1}{2}$
- Number of active sides: $(2\times r +1 )^2$  
##### Submanifold/Valid Sparse Convolutions (SSC/VSC):
- Restricts convolutions to retain exactly the same set of active voxels throughout the network.
	- Apply convolution only if center pixel is occupied.
- Prevents activation of new voxels, preserving the input sparsity pattern.
- Solves the dilation problem but causes disconnected components. 
	- Different parts of the input might not communicate due to skipped voxels.
	- To solve this we can use:
		-  Use **strided convolutions**.
		- Apply **pooling operations**.
		- Occasionally insert **regular sparse convolutions** to connect components.
![[regular-vs-submanlifold-sparse-convolution.png]]
## How It Works:
- Input is a sparse tensor, containing only the coordinates and features of non-empty voxels.
- During convolution:
	- **For SC** (Regular Sparse Convolution):
		- Convolution at active sites can **activate neighboring empty voxels**, leading to growth of active sites.
	- **For SSC/VSC** (Submanifold Sparse Convolution):
		- Convolution **only modifies existing active sites**, and **does not activate new sites**.
		- Maintains the original sparse structure of the input.
- Special frameworks like **Minkowski Engine** or **SparseConvNet** implement these sparse operations efficiently.
## Operations:
- **Sparse Convolution**:
	- Computes convolution only over active voxel locations.
	- Efficiently aggregates local features while ignoring empty space.
	- Neighbors are dynamically computed rather than pre-stored in dense grids.
- **Sparse Pooling**:
	- Pooling (e.g., max or average) is applied only on sets of active voxels.
	- Resolution is reduced while keeping track of sparse structure.
- **Sparse Transposed Convolution (Upsampling)**:
	- Increases spatial resolution by generating new active locations.
	- Used in decoder stages for tasks like segmentation or reconstruction.
![[sparse-decoders.png]]
## Pros & Cons
**Pros:**
- Extremely memory and computation-efficient on large sparse inputs.
- Scales easily to very high resolutions.
- Maintains high accuracy while skipping irrelevant empty computations.
**Cons:**
- Requires specialized libraries and hardware support (e.g., sparse tensor libraries).
- Implementation is more complex compared to dense convolution.
- Sometimes harder to integrate with standard dense CNN layers (e.g., for fusion tasks).
