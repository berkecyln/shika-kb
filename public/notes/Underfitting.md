#DeepLearning #MachineLearning

## Definition
- In [[Machine Learning]] and [[Deep Learning]], underfitting occurs when an algorithm fails to capture the underlying patterns in the training data, resulting in a model that is too simplistic.
- This leads to poor performance on both the training data and test (new) data, as the model has not learned the important relationships in the dataset.
- So shortly:
	- The model performs poorly even on the training data.
	- It lacks complexity and fails to generalize, resulting in low accuracy on both training and test sets.
- High bias, Low variance
## Properties
- **How to understand underfitting?**
	- Underfitting can be identified by:
		- High training error rate and high test error rate,
		- High bias.
	-  ==Important==: By looking only one data set we cannot understand if model is overfit or not we should change some parameters and look how the model behaves.
	- Using cross-validation and evaluating the model on different subsets of the data can help confirm underfitting.

- **How to address underfitting?**
	- Increase model complexity: 
		- Adding more layers or units in a neural network or increasing the polynomial degree in a linear model can help the model capture more patterns in the data.
	- Train longer: 
		- Training the model for more epochs allows it to learn the patterns more fully, especially if it hasn’t converged yet.
	- Use relevant features:
		- Adding more informative features or performing feature engineering can give the model additional information to learn from.
	- Reduce [[Regularization]]:
		- Decreasing regularization (e.g., lowering $\alpha$ in L1 or L2 regularization) allows the model to be more flexible, capturing more complexity in the data.
	- Ensemble methods:
		- Using methods like bagging or boosting can help reduce bias by combining several weak models, which can improve performance on underfit data.