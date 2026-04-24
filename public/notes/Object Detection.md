#DeepLearning 
## Definition:
- One of the main tasks of [[Convolutional Neural Networks]] and [[Computer Vision]]
- Identifies and localizes objects in an image by generating bounding boxes around them and assigning class labels.
- Requires both identification and localization of objects
- ![[Attachments/object_detection.png]]
- **Key Tasks**:
    - Object classification within bounding boxes.
    - Box regression to refine box coordinates.
- **Applications**:
    - Autonomous vehicles, surveillance systems, and retail analytics.
## Methods:
- **Two-Stage Detectors**:
	- **R-CNN**:
		- Extract region proposals using selective search -> no learning
		- Classify and refine proposals using a CNN.
	- **Faster R-CNN**:
		- Introduces a **Region Proposal Network (RPN)** to replace selective search.
		- Improves efficiency.
- **Single-Stage Detectors**:
	- Examples: **YOLO**, **SSD**, **RetinaNet**.
	- Directly predict object bounding boxes and classes in one step using a grid-based approach.

