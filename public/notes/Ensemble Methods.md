#DeepLearning #MachineLearning 
## Definition:
- One of the [[Regularization]] methods
- It can be used for both [[Machine Learning]] and [[Deep Learning]] algorithms.
- Ensemble methods combine predictions from multiple models to improve overall performance, robustness, and generalization. 
- By grouping diverse models, they reduce the risk of overfitting and detect strengths of individual models.
## Types:
### Bagging (Bootstrap Aggregating):
- Mostly used in [[Machine Learning]] algorithms regularization
- Bagging is a popular ensemble technique where multiple models are trained independently on different subsets of the training data created via **bootstrapping** (sampling with replacement).
- In Bagging approach we want high variance, low bias models so we can reduce their variance without increase the bias.
- Also we want uncorrelated errors in different datasets since if all datasets given the models have same error at the end we cannot improve anything.
	- We want to make correlation between two model as close as 0 so we can improve the end result more.
- **Process**:
	- **Bootstrapping**:
		 - Generate multiple training datasets by sampling with replacement from the original dataset.
	     - Each dataset will have the same size as the original dataset but will include repeated and omitted examples.
     - Train a separate model on each bootstrapped dataset.
     - Combine the predictions from all models using methods like majority voting (classification) or averaging (regression).
 - Works well with unstable models like [[Decision Trees]].
	 - [Random forest algorithm](https://www.geeksforgeeks.org/random-forest-algorithm-in-machine-learning/) is good implementation of bagging in decision trees.
 - The variance of an ensemble can be used as **uncertainty**
	 - Helps evaluate confidence in predictions by comparing variance among model outputs.
 - Bagged ensembles produce estimate of **test error** via the **out-of-bag training error**
	 - Provides estimate of generalization error without requiring additional data for validation or testing.
==Note:==
- Neural networks inherently produce diverse solution points due to factors like random initialization, [[Stochastic Gradient Descent (SGD)]], hyperparameter variations, and nondeterministic behavior during training. 
- This natural variability allows neural networks to benefit significantly from model averaging, even when all ensemble members are trained on the same dataset, as their independent training paths often lead to partially independent errors.
- The stochastic nature of SGD or mini-batch training naturally aligns with ensemble methods, making them easy to adapt to neural networks.
### [[Boosting]]:
- Boosting is an regularization method that combines multiple weak learners (models with low accuracy) into a single strong learner by sequentially training each new model to correct the errors of its predecessor. 
- It focuses more on misclassified samples in each iteration to improve overall model performance.
- Two famous algorithm is [[Boosting#AdaBoost Weighted Ensemble|AdaBoost]] and [[Boosting#Gradient Boosting|Gradient Boosting]]
### Deep Ensemble:
- Specific to [[Deep Learning]] regularization
- **Definition**:  
	- Train multiple independent neural networks, each initialized with different random seeds and trained on the same dataset, using different mini-batches or stochastic paths in SGD.
	- Using different architectures or hyperparameter settings for the training pipeline may improve the ensemble.
		- Hyperdeep ensembles or Neural ensemble search
- **Process**:
	- Train multiple models independently.
	- Aggregate their predictions via averaging (regression) or majority voting (classification).
- **Advantages**:
	- Simple to implement.
	- Improves accuracy and uncertainty estimation.
	- Does not introduce bias, but reduces variances
	- Requires no explicit modification to the training process beyond independent model initialization.
	- Gives very good performance under **data shift**.
		- Data shift: test distribution is not identical to training/validation distribution
- **Disadvantage:**
	- Increase in complexity for training time, prediction time and storage.
		- Since several number of k networks are trained and stored
### Snapshot Ensembles
- Specific to [[Deep Learning]] regularization
- **Definition**:  
	- Snapshot ensembles use a single neural network to create multiple models by saving “snapshots” of the network's weights at different stages of training during the same optimization run.
	- Train using [[Stochastic Gradient Descent (SGD)|SGD]] with Restarts
	![[snapshot_ensembles.png]]
- **Process**:
	- Train a neural network with cyclical learning rates (e.g., cosine annealing).
	- At each learning rate cycle, save the model weights as a "snapshot."
	- Use these snapshots as individual ensemble members.
	- Aggregate predictions from all snapshots.
- **Advantages**:
	- Save training time compared to training separate models.
	- Computationally cheaper than training multiple independent networks.
- **Disadvantage:**
	- Still require **extra memory** and **slower inference** because multiple snapshots/models are stored and used at test time.
	- The snapshots will be more similar to each other since they depend to each other.

## Comparison: 
| Method                 | Training Multiple Models | Data Sampling | Memory Efficiency | Computational Cost | Ensemble Size |
| ---------------------- | ------------------------ | ------------- | ----------------- | ------------------ | ------------- |
| **Bagging**            | Yes                      | Bootstrapping | Moderate          | High               | Large         |
| **Deep Ensembles**     | Yes                      | None          | Low               | Very High          | Moderate      |
| **Snapshot Ensembles** | No                       | None          | High              | Low                | Moderate      |

