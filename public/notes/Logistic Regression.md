#MachineLearning 
## Definition
- Logistic regression is a [[Supervised Machine Learning]] method used for classification in [[Machine Learning]].
- It models the probability of a binary outcome (i.e., two classes) or a categorical outcome.
	- The model’s output is bounded between 0 and 1: $0 \leq \hat{y} \leq 1$
- Logistic regression predicts the likelihood that an input belongs to a specific class by applying the [[Activation Function#Sigmoid Activation Function]].
- Can be viewed as a [[The Perceptron|perceptron]] with a **logistic (sigmoid) activation function**.
- It is considered a **linear model** because the relationship between input features and the **decision boundary** is linear.
## Properties:
- **Prediction Equation (Logit Function):**
	- The **logit** (or linear combination of features) is computed as:
  $$
  \large ŷ = w^T x + b
  $$
	- where:
		- w is the weight vector (parameters of the model),
		- x  is the input feature vector,
		- b  is the bias term.
	- This value $\hat{y}$ serves as the input to the [[#Sigmoid Activation Function]], which converts it into a probability.
	$$
  \large P(y=1|x) = \sigma(ŷ) = \frac{1}{1 + e^{-(\hat{y})}}
  $$
	- The sigmoid function constrains the output to the range \[0, 1\], interpreting the result as the probability that the input belongs to class 1.
- **Decision Boundary:**
	- The equation $w^T x + b = 0$ represents the decision boundary line (or hyperplane) in logistic regression, which separates the data into two classes.
	- When:
	$$
\begin{align}
  w^T x + b > 0 \rightarrow P(y=1|x) > 0.5 \text{ classifed as class 1} 
  \\
  w^T x + b < 0 \rightarrow P(y=1|x) < 0.5 \text{ classifed as class 0}
  \end{align}
  $$

- **Cost Function:**
	- The [[Cost Function#Cross-Entropy Loss (Logistic Loss]]) measures how well the predicted probabilities match the actual labels. 
	- For a single instance, the loss is given by:
	  $$
	  \large L(ŷ, y) = -y \log(ŷ) - (1 - y) \log(1 - ŷ)
	  $$
	- For a dataset of  N  instances, the total loss is:
	  $$
	  \large J(w) = -\frac{1}{N} \sum_{n=1}^{N} \left[ y_n \log(ŷ_n) + (1 - y_n) \log(1 - ŷ_n) \right]
	  $$
	- This loss is minimized to find the optimal weights w and bias b
		- Often using [[Gradient Descent]] 
		- Each weight update is based on the gradient of the loss function with respect to the weights.
		- Drives the model towards the best fit.
	- Since Cross-Entropy Loss is a convex function we can find global minima without stuck local minima. 
		- However, this changes when model is non linear.
	![[Attachments/logistic_regression_optimization.png]]