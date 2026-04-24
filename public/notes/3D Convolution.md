#DeepLearning 
## Definition
- A type of [[Convolution]] in [[Convolutional Neural Networks]]
- 3D filter can move in all three direction(height, width, depth_channel) in 3D convolutions.
- Filter depth should be smaller than input layer depth
	- Kernel size < channel size
## Usage Areas:
- **Video Processing**: 
	-  Action recognition, video segmentation, and object detection in videos.
- **Medical Imaging**: 
	- For analyzing volumetric data such as CT or MRI scans.
- **Environmental Modeling**: 
	- For understanding weather patterns.
- **Autonomous Vehicles**: 
	- For spatiotemporal analysis of sensor data (e.g., LiDAR).
## Pros & Cons:
- **Advantages:**
	- Captures relationships and patterns across spatial dimensions (height and width) as well as temporal or depth dimensions
		- Allowing the model to understand changes and interactions over both space and time.
	- Useful in domains where changes over time or depth carry meaning (e.g., motion in videos).
	- Allows seamless integration of temporal data without preprocessing.
- **Disadvantages:**
	- Requires significantly more memory and computation.
	- Increased parameters can lead to overfitting if not regularized properly.
	- More challenging to implement and optimize.
	- Requires large amounts of 3D or temporal data for effective training.