#DeepLearning #MachineLearning 
## Definition:
- One of the [[Regularization]] methods
- It can be used for both [[Machine Learning]] and [[Deep Learning]] algorithms.
- **General Formula:**
$$
L(\theta) = L_D(\theta) + \lambda L_{reg}(\theta)
$$
- $\lambda \rightarrow$ controls the strength of regularization 
## Types:
### L1 Regularization (Lasso):
- **Definition:**
	- Lasso (Least Absolute Shrinkage and Selection Operator), also known as L1 regularization, is a technique in linear regression that adds a penalty equal to the sum of the absolute values of the model’s coefficients.
	- Good for feature selection or when you expect only a few features to matter.
	- Performs feature selection by setting some weights to zero.
		- This action aims to reduce variance -> reduce overfitting
		- Leads sparser solutions
		![[lasso_graph.png]]
	- Strength of this effect controlled by $\lambda$
- **Formula:**
	$$
	L_{reg}(\theta) = \sum_{k = 1}^{|\theta|} |\theta_k|
	$$
### L2 Regularization (Ridge):
- **Definition:**
	- Ridge, also known as L2 regularization, is a technique in linear regression that adds a penalty equal to the sum of the squared values of the model’s coefficients.
	-  Reduces the impact of less important features without removing them.
		- This action aims to reduce variance.
		![[ridge_graph.png]]
	- Strength of this effect controlled by $\lambda$
- **Formula:**
$$
	L_{reg}(\theta) = \sum_{k = 1}^{|\theta|} \theta^2_k
	$$
- ==Important Note:==
	- In simple (non-adaptive) gradient algorithms like [[Gradient Descent#Mini-Batch Gradient Descent|SGD]] , weight decay and L2 regularization  have the same effect.
	- However in, [[Learning Rate Schedules#Adaptive Learning Rate Schedules|Adaptive Learning Rate Schedules]] they don't have the same effect.
		- Weight decay applied separately from the loss gradient, maintaining consistent regularization across weights.
		- L2 regularization integrates with the adaptive gradient updates, which can lead to inconsistent regularization, especially for weights with a history of large gradients.
	- [AdamW](https://arxiv.org/pdf/1711.05101) good variant of Adam that generalize well with decoupled weight decay.