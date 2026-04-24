#DeepLearning 
## Definition:
- A subset of [[Machine Learning]] that uses [[Neural Networks]] with multiple layers (deep architectures) to automatically learn hierarchical representations of data.
- Deep Learning is type of [[Representation Learning]]
	-  [[Representation Learning]] + Multiple Layers
- Multiple layers of abstraction main feature create deep learning.
- ![[Deep Learning.png]]
- Questions about how to approach a deep learning problem -> [[General Methodology]]
- Understanding and modeling [[Uncertainty in Deep Learning]] is crucial for improving model reliability and robustness, particularly in safety-critical applications.
## Properties:
- Learns multiple levels of abstraction through deep neural networks.
- Can process complex, unstructured data like images, text, and audio.
- Capable of learning features directly from raw data without manual intervention.
- Reduces the need for preprocessing.
- Requires large datasets and significant computational resources.
- High flexibility and adaptability to different problem domains.
## [[Regularization]] Methods:
- Goal of Regularization:
	- Introduce some bias
	- Substantially reduce variance
	- Lower generalization loss
- There are a lot of ways to regularize deep learning networks such as:
	- **Specific to Deep Learning**:
		- [[Parameter Sharing & Tying]]:
			- Reduces model complexity by reusing or constraining parameters to be similar across different parts of the model.
			- Example: [[Multitask Learning]], [[Transfer Learning]]:
				- Enable learning across related tasks or adapting pre-trained models.
		- [[Dropout]]:
			- Randomly disables neurons during training to prevent co-adaptation and reduce overfitting.
		- [[Adversarial Training]]:
			- Improves robustness by training the model with adversarially adjusted inputs.
		- [[Ensemble Methods#Deep Ensemble]]:
			- Combines predictions from multiple models trained independently to improve generalization and robustness.
		- [[Ensemble Methods#Snapshot Ensembles]]:
			- Uses multiple "snapshots" of a single model (at different training stages) as an ensemble to reduce computation while maintaining diversity.
		- [[Regularization Cocktails]]:
			- Combines multiple regularization techniques for enhanced performance.
	- **General**:
		- [[Early Stopping]]:
			- Stops training when validation error stops improving to prevent overfitting.
		- [[Shrinkage Methods]]:
			- Penalizes large parameter values through L1/L2 regularization to control model complexity.
		- [[Data Augmentation]]:
			- Expands the dataset by creating modified versions of the training data (e.g., image flips, rotations).
		- [[Ensemble Methods]]:
			- Combines predictions from multiple models to improve accuracy and reduce overfitting.

