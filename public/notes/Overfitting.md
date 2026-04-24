#DeepLearning #MachineLearning 

## Definition
- In [[Machine Learning]] and [[Deep Learning]], overfitting occurs when an algorithm fits too closely or even exactly to its training data.
- Results in a model that can’t make accurate predictions or conclusions from any data other than the training data.
- So shortly:
	- Model fits the training data perfectly (including also noise) and show good performance.
	- However model cannot generalize well to new data.
- Low bias, High Variance
## Properties
- **How to understand overfitting ?**
	- Overfitting can be identified by:
		- Low training error rate and high test error rate,
		- High variance
	- ==Important==: By looking only one data set we cannot understand if model is overfit or not we should change some parameters and look how the model behaves.
	- Dividing data to two parts as test and train set and using this test set to see how model behaves in new unseen but from same distribution dataset is a good way to detect overfitting.
	- ![[overfitting.png]]
- **How to prevent overfitting ?**
	- [[Early Stopping]]: 
		- This method stops training before the model begins learning noise, aiming to find the balance between underfitting and overfitting.
	- Train with more data: 
		- Increasing the dataset size can enhance model accuracy by exposing it to dominant patterns, provided the data is clean and relevant.
	- [[Data Augmentation]]: 
		- Adding slightly modified copies of existing data can help make a model more robust but should be done sparingly to avoid noise.
	- Feature selection: 
		- This process identifies the most relevant features, removing redundant ones to simplify the model, distinct from dimensionality reduction.
	- [[Regularization]]:
		- Regularization applies penalties to larger coefficients in the model, reducing complexity and noise; common methods include lasso, ridge regression, and dropout.
	- [[Ensemble Methods]]: 
		- These combine multiple classifiers (like decision trees) to make a final prediction, with bagging and boosting being popular approaches to reduce variance in noisy datasets.