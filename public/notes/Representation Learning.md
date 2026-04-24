#DeepLearning
## Definition:
- A type of machine learning where the system automatically discovers the representations or features needed for classification or detection from raw data, without the need for manual feature engineering.
- ![[Attachments/Representation Learning.png]]
- [[Deep Learning]] is type of Representation Learning
## Properties:
- Learns to extract features from raw data.
- Features are learned hierarchically (from low-level to high-level).
- Reduces reliance on domain-specific expertise.
- Improves model performance by capturing complex patterns.
### How Representation Learning is Connected to [[Deep Learning]]:
- **Automatic Feature Extraction:**  
	- Deep learning inherently performs representation learning by discovering useful features across multiple layers. 
	- The network learns better representations at each successive layer.
- **Hierarchical Structure:**  
	- Deep learning learns representations hierarchically, where early layers capture simple features (like edges in images), and deeper layers capture more abstract features (like objects or faces).
	- Simple to Complex
- **End-to-End Learning:**  
	- End-to-End Learning Definition:
		- Jointly learn features and classifier, directly from raw data.
	- Deep learning models integrate representation learning directly into the end-to-end training process, allowing them to adapt representations to improve overall task performance.