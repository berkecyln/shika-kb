#DeepLearning 
## Definition: 
- One of the main tasks of [[Convolutional Neural Networks]] and [[Computer Vision]]
- Detect and delineate distinct objects of interest in the image.
- Assign different labels for separate instances of the same class.
- Generate pixel-wise annotations.
- ![[Attachments/instance_segmentation.png]]
- **Applications**:
    - Robotics, augmented reality, and biology (e.g., cell segmentation).
## Methods:
- **Mask R-CNN**:
	- Combines object detection (bounding boxes) with pixel-wise segmentation for each instance.
	- Steps:
		*  Extract bounding boxes via **Faster R-CNN**.
		- Perform binary segmentation within each bounding box.
	- Limitations: Slow and computationally intensive.
- Newer methods:
	- Single-stage, anchor-free approaches like **SOLOv2** for improved efficiency.
![[Attachments/mask_r_cnn.png]]
