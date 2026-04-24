#AdvancedDeepLearning 
## Definition
- Point-based [[Convolution]]s are a class of operations that work directly on raw 3D point clouds without voxelization.
- Instead of discretizing space into grids, the network learns features by collecting information from neighboring points.
- To enable any model to work effectively with point cloud data, the input must satisfy three key invariances:
	-  **Point Permutation Invariance**:
		- Point clouds are unordered sets of points.
		- The order of points should not affect the network’s predictions.
		- Achieve this via max pooling
	- **Spatial Transformation Invariance**:
		- Only spatial relations between points matter.
		- Predictions should be invariant to rigid transformations (rotation, translation).
		- Achieve this via T-Net
		![[spatial-transformation-invariance.png]]
	- **Sampling Invariance**:
		- Points are samples from a surface; the prediction should depend only on the geometry, not on how points were sampled.
## How It Works (PointNet++)
- A point cloud is a set of unordered points, each defined by (x, y, z) coordinates and possibly additional features (e.g., color, normal vectors, intensity).
- Since there is no grid structure (unlike images), the model processes points through two main steps:
1. **Neighborhood Search**:
	- For each point, find its local neighbors either by:
		- **Fixed Radius Search (Ball Query)**: Select points within a certain distance threshold.
		- **k-NN**: Select the k closest points based on Euclidean distance.
	- **Purpose**: Dynamically define a "local region" around each point since there is no fixed pixel neighborhood like in images.
2. **Feature Gathering and Combination**:
	- Apply a shared MLP to each neighboring point’s features.
	- Aggregate (combine) the transformed neighbor features into a single feature vector for the center point.
		- Aggregation can be max-pooling, average-pooling, or learned weighted aggregation 
	- **Purpose**: Learn local geometric patterns and ensure that the order of points does not affect the result (permutation invariance).
- Throughout the operation, the network is designed to be permutation-invariant — meaning it produces the same output regardless of the order in which points are listed.
- ==NOTE:== 
	- In point clouds, we use **neighboring points** because a point alone carries almost no structural information.  
	- Understanding local geometric relationships is essential for recognizing shapes and surfaces.
## Models
#### PointNet:
- Processes each point independently with shared MLPs, then uses max-pooling for global feature aggregation(MLP). 
- **Blue Block (MLP) $h$**:  
	- Each point is individually processed through a shared MLP ($h$) that lifts its raw (x, y, z) coordinates into a high-dimensional feature space, capturing richer local information.
- **Green Circle (max pooling) $g$**:  
	- A symmetric max-pooling operation ($g$) aggregates all lifted point features into a single global feature vector, ensuring that the result is invariant to the order of the points.
- **Yellow Block (MLP) $\gamma$**:  
	- The global feature vector is passed through another MLP ($\gamma$) that further transforms it and produces the final output, such as classifying the point cloud or predicting labels.
- **Architecture Diagram:** 
	![[pointnet.png|500]]
	- Since it process each input point independently via shared MLPS a and uses symmetric max pooling function PointNet becomes permutation invariant.
- **Full Architecture:** ![[full-pointnet.png]]
	- The input to PointNet is a point cloud consisting of $N$ points, each defined by (x, y, z) coordinates, optionally with additional features like color or normals, resulting in a shape of $N \times (3+f)$. 
	- Before feature extraction, an Input Transform Network (T-Net) predicts a $3\times3$ transformation matrix to align the point cloud into a canonical pose, improving robustness to rotations and translations. 
		- ==Note: ==**T-Net** learns to align the point cloud during training, making the network spatially invariant to rigid transformations like rotation and translation.
	- After alignment, each point is individually passed through a **shared MLP**, which lifts the low-dimensional input into a higher-dimensional feature space (e.g., mapping $\mathbb{R}^3$ to $\mathbb{R}^{64}$). 
- Classic PointNet **good** at: 
	- Recognizing global shapes and Classifying whole objects (like "chair," "car")
- Classic PointNet **problem**: 
	- If points are sampled non-uniformly (dense in some areas, sparse in others), PointNet struggles, because it doesn't know about "local regions."
	- It does not know if neighboring points form a curve, edge, corner, surface, etc.
#### PointNet++:
- It applies multiple simplified PointNet modules at different spatial locations and neighborhood sizes to capture local geometric patterns.
- Make the local network translation invariant and learn a hierarchical representation.
- Solves a key limitation of classic PointNet: sensitivity to **non-uniform sampling densities** by introducing:
    - **Multi-scale grouping**(MSG): Use multiple neighborhood radii (plural of radius) to capture both small and large structures around each sampled point.
    - **Multi-resolution grouping**(MRG): Aggregate features from different resolution levels, making the network robust to varying point densities.
- In short, each layer in PointNet++ follows a 3-step process: 
	- **Farthest Point Sampling (FPS)** to select representative points
	- **Query Ball Grouping** to find local neighborhoods
	- **Mini-PointNet** to learn features from each local group
![[Pointnet++.png]]
## Pros & Cons
- **Pros:**
	- Works directly on raw point clouds, no voxelization needed.
	- Preserves full geometric details without quantization artifacts.
	- Naturally fits sparse and irregular 3D data.
	- Super fast training and testing, easy to implement.
	+ Can cover large spaces in one shot.
- **Cons:**
	- Do not represent free space.
	- Performance is mostly worse than volumetric networks.