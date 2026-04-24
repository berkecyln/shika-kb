#AdvancedDeepLearning 
## Definition
- 3D Voxel [[Convolution]] is an extension of 2D convolution into three spatial dimensions (x, y, z), operating on structured 3D voxel grids instead of 2D images.
- ==Note==: What is a voxel ?
	- A voxel represents a small cube-shaped unit of space in a 3D grid. 
	- It stores information about a value in that 3D space (like place, color, or density).
- **Usage Areas**
	- Medical imaging (e.g., CT, MRI scans)
	- 3D object classification and segmentation
	- Volumetric scene understanding
	- CAD model analysis
## How It Works
- The input is a 3D voxel grid, where each voxel represents a small cube of volume in 3D space.
- A [[3D Convolution]] kernel (e.g., 3×3×3) slides across the input grid in all three directions (width, height, depth).
- At each step, it computes a weighted sum of the neighboring voxel values to extract spatial features.
## Models: 
#### VoxNet
- **Task**: 3D object classification  
- **Input**: Converts point clouds into 3D occupancy grids (e.g., 32×32×32)
- **Key Features**:
	- One of the earliest voxel-based CNN models.
	- Simple architecture with 3D convolutions and pooling.
	- Limited resolution due to high memory demands.
#### CNNComplete
- **Task**: 3D scene completion  
- **Key Features**:
	- Predicts missing geometry in incomplete 3D scenes.
	- Useful for robotic perception and AR applications.
#### ScanNet
- **Task**: 3D reconstruction, semantic segmentation, scene completion  
- **Key Features**:
	- Large-scale RGB-D dataset with annotated indoor scenes.
	- Provides voxel grids, meshes, and semantic labels.
	- Common benchmark for training/testing 3D voxel CNNs.
#### ScanComplete
- **Task**: Semantic scene completion  
- **Key Features**:
	- Coarse-to-fine hierarchical processing of voxel grids.
	- Predicts both geometry (completion) and semantic labels.
	- Scalable to room-sized 3D scenes.

## Pros & Cons
**Pros:**
- Natural fit for structured 3D data
- Leverages spatial locality in all three dimensions
- Compatible with standard CNN operations and architectures
- Can encode free/unknown space
**Cons:**
- High memory and compute cost (voxel grid size grows cubically)
- Inefficient for sparse data (most real-world 3D data is mostly empty space)
	-  Since we need to keep track of empty space also
- Need high resolution to capture fine detils.
