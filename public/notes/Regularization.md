#DeepLearning #MachineLearning 
## Definition
- Regularization in [[Machine Learning]] and [[Deep Learning]] is a technique used to reduce [[Overfitting]] by adding a penalty $(\alpha)$ to the model’s complexity. 
	$$
	\arg\min_{\theta} \left( \frac{1}{N} \sum_{i=1}^N L(y_i, f(x_i; \theta)) + \alpha \, \Omega(\theta) \right)
	$$
- This helps improve the model's ability to generalize to new, unseen data by discouraging it from fitting too closely to the training data (including noise and outliers).
	- It discourages the model from assigning excessively high values (weights or coefficients) to certain features.
	- This reduce sensitivity  and the noise.
- $(\alpha)$ is a hyperparameter in here and it controls the strength of regularization (bias-variance tradeoff)
	- if $\alpha$ is 0 basically regularization is disabled 
	- if $\alpha$ is too big it can led to [[Underfitting]]
- **Main Gaol**: Reducing Overfitting by reducing variance of the model
## Types:
- There are a lot of ways to regularize both machine learning and deep learning algorithms.
-  **General Regularization Methods (For both ML and DL):**
	- [[Early Stopping]]:
		- Stops training when validation error stops improving to prevent overfitting.
	- [[Shrinkage Methods]]:
		- Penalizes large parameter values through L1/L2 regularization to control model complexity.
	- [[Data Augmentation]]:
		- Expands the dataset by creating modified versions of the training data (e.g., image flips, rotations).
	- [[Ensemble Methods]]:
		- Combines predictions from multiple models to improve accuracy and reduce overfitting.
- **Specific Regularization Methods for DL:**
	- [[Parameter Sharing & Tying]]:
		- Reduces model complexity by reusing or constraining parameters to be similar across different parts of the model.
		- **Applications**: [[Multitask Learning]]:
			- **Multitask Learning**: Shares parameters across tasks to learn related tasks simultaneously, enhancing generalization.
			- **Transfer Learning**: Adapts or ties parameters from a pre-trained model to a new task, leveraging prior knowledge.
	- [[Dropout]]:
		- Randomly disables neurons during training to prevent co-adaptation and reduce overfitting.
	- Skip Connections
	- [[Adversarial Training]]:
		- Improves robustness by training the model with adversarially adjusted inputs.
	- [[Ensemble Methods#Deep Ensemble]]:
		- Combines predictions from multiple models trained independently to improve generalization and robustness.
	- [[Ensemble Methods#Snapshot Ensembles]]:
		- Uses multiple "snapshots" of a single model (at different training stages) as an ensemble to reduce computation while maintaining diversity.
	- [[Regularization Cocktails]]:
		- Combines multiple regularization techniques for enhanced performance.