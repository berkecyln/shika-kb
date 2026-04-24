#AdvancedDeepLearning 
## Definition
- Projection-based [[Convolution]] networks handle 3D data by projecting it into 2D images, allowing the use of efficient 2D CNNs.
- Instead of operating directly on raw 3D points or voxels, the 3D structure is flattened into 2D views while trying to preserve important spatial information.
## How It Works
- 3D point clouds (e.g., from LiDAR) are projected onto a 2D plane using different methods:
- **Range View (RV)**:
	- Projects the point cloud into a 2D spherical image.
	- Each pixel may encode features like depth, x, y, z coordinates, and remission (reflectance).
	- **Pros**: Dense representation, preserves the z-axis.
	- **Cons**: Suffers from scale variation and occlusions at different ranges.
	- ![[range-view.png|500]]
- **Bird's-Eye View (BEV)**:
	- Projects the point cloud onto a top-down 2D map (like looking from above).
	- **Pros**: Metric distances are preserved; useful for spatial reasoning.
	- **Cons**: Becomes sparse at greater distances from the sensor.
	- ![[bev.png|500]]
- Once projected, **standard 2D CNNs** are applied to the resulting images for tasks like semantic segmentation or object detection.
- After processing, results can be mapped back onto the original 3D points if needed.
## Models
- **RangeNet++**:
	- Designed for LiDAR semantic segmentation.
	- Uses a 2D range image with 5 input channels (depth, x, y, z, remission).
	- Applies a 2D encoder-decoder CNN, then **projects predictions back** onto the original point cloud.
![[rangenet.png]]
- **EfficientLPS**:
	- Enhances the receptive field dynamically based on **range information**.
	- Uses **range-guided dilated convolutions** to better capture distance-invariant features, improving segmentation results.
![[efficentlps.png]]
## Pros & Cons
**Pros:**
-  Avoid costly computation in 3D
+ Low latency
**Cons:**
- Projection can **lose 3D structural information**.
- Sensitive to issues like occlusions, sampling artifacts, and sparse regions (especially in BEV).
- Not suitable for all 3D tasks.


