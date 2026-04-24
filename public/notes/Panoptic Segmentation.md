#DeepLearning 
## Definition
- One of the main tasks of [[Convolutional Neural Networks]] and [[Computer Vision]]
- A unified task that combines [[Semantic Segmentation]] (labeling every pixel) and [[Instance Segmentation]] (separating individual objects).
- ![[Attachments/panptic_segmentation.png]]
- Differentiates between:
	- **Stuff classes**: Large, amorphous regions like "sky" or "road."
	- **Thing classes**: Countable objects like "cars" or "pedestrians."
- **Applications**:
    - Autonomous vehicles and advanced scene understanding.
## Methods:
- **Top-down approaches**:
	- Solve multiple sub-tasks (semantic and instance segmentation) in parallel.
	- Use a fusion module to resolve conflicts (e.g., overlapping masks).
	- Superior Performance
	![[Attachments/panotic_segmentation_topdown.png]]
- **Bottom-up approaches**:
	- Perform semantic segmentation first, followed by grouping pixels into instances.
	- Advantages: Faster inference.