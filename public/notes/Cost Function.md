#DeepLearning #MachineLearning 
## Definition: 

- Cost functions are essential in training both [[Neural Networks]] and [[Machine Learning]] algorithms, as they quantify the error between predicted and actual values, driving the optimization process for improved model performance.
## Types:
### Mean Squared Error (MSE)
- **Definition**: 
	- Mean Squared Error is a cost function commonly used in **regression** tasks. 
	- It calculates the average squared difference between the predicted values and the actual values, emphasizing large errors.
	$$ 
J(w) = \frac{1}{2N} \sum_{n=1}^{N} \left(y_n - \hat{y}(x_n, w) \right)^2
$$
	- where:
		- $\hat{y}(x_n, w)$ is the predicted value for the $n$-th sample, calculated as a function of the input $x_n$ and weights $w$, 
		- $y_n$ is the true value for the $n$-th sample, 
		- $N$ is the total number of samples.
			- We divide to 2N because since it cancels out the derivative 2 during gradient descent, but normal formula has just singe N. So, it is used to simplify  derivation.
- **Individual Loss Function**:
$$ L(y, \hat{y}) = (y - \hat{y})^2 $$
- **Derivative with respect to $w$**: 
$$ 
\frac{\partial J(w)}{\partial w} = -\frac{1}{N} \sum_{n=1}^{N} \left( y_n - \hat{y}(x_n, w) \right) \frac{\partial \hat{y}(x_n, w)}{\partial w}
$$
- **Advantages:**
	- **Penalizes Large Errors**: 
		- Squaring the differences gives more weight to large errors, which helps in minimizing large deviations.
	- **Differentiable**: 
		- MSE is smooth and differentiable, which is beneficial for gradient-based optimization.
- **Disadvantages:**
	- **Sensitive to Outliers**: 
		- Since MSE squares the differences, outliers can disproportionately affect the cost, making the model sensitive to anomalous data points.
	- **Not Ideal for Classification**: 
		- MSE is not well-suited for classification tasks, as it doesn’t measure the probability of class membership effectively.
- **When to Use:**
	- **Regression Problems**: 
		- MSE is typically used in regression tasks where the model needs to predict continuous values.
		- [[Linear Regression]]
	- **Linearly Scaled Data**: Ideal when the dataset does not contain significant outliers.

---
### Cross-Entropy Loss (Logistic Loss)
- **Definition**: 
	- [[Cross Entropy]] Loss, also known as **Logistic Loss** or **Log Loss**, is primarily used in **classification** tasks. 
	- It measures the difference between the true label distribution and the predicted probability distribution.
	- Convex function -> has only global minima no local minima.
- **For binary classification**:
$$ 
J(w) = -\frac{1}{N} \sum_{n=1}^{N} \left( y_n \log \hat{y}(x_n, w) + (1 - y_n) \log (1 - \hat{y}(x_n, w)) \right) 
$$
	- where: 
		- $\hat{y}(x_n, w)$ is the predicted probability for the positive class for the $n$-th sample, based on $x_n$ and $w$,
		- $y_n$ is the true label (0 or 1) for the $n$-th sample.
- **For multi-class classification**:
$$
J(w) = -\frac{1}{N} \sum_{n=1}^{N} \sum_{k=1}^{K} y_{nk} \log \hat{y}_k(x_n, w)
$$

	- where: 
		- $K$ is the total number of classes, 
		- $y_{nk}$ is 1 if the $n$-th sample belongs to class $k$ and 0 otherwise (one-hot encoding),
		- $\hat{y}_k(x_n, w)$ is the predicted probability of class $k$ for the $n$-th sample, based on $x_n$ and $w$.
- **Individual Loss Function (Binary Classification)**:
$$ L(y, \hat{y}) = - \left( y \log \hat{y} + (1 - y) \log (1 - \hat{y}) \right) $$
- **Derivative with respect to $w$ (binary classification)**: 
$$ 
\frac{\partial J(w)}{\partial w} = -\frac{1}{N} \sum_{n=1}^{N} \left( \frac{y_n}{\hat{y}(x_n, w)} - \frac{1 - y_n}{1 - \hat{y}(x_n, w)} \right) \frac{\partial \hat{y}(x_n, w)}{\partial w} 
$$
- **Derivative with respect to $w$ (multi-class classification)**: 
$$ 
\frac{\partial J(w)}{\partial w} = -\frac{1}{N} \sum_{n=1}^{N} \sum_{k=1}^{K} y_{nk} \frac{\partial \log \hat{y}_k(x_n, w)}{\partial w} 
$$
- **Advantages:**
	- **Effective for Classification**: 
		- Cross-entropy is particularly suited for classification tasks, as it encourages the model to maximize the probability of the correct class.
	- **Probabilistic Interpretation**:
		- Outputs can be interpreted as probabilities, providing meaningful insights into the model’s predictions.
- **Disadvantages:**
	- **Numerical Instability**: 
		- Logarithmic operations can lead to issues if predictions are very close to 0, requiring careful handling of small values.
	- **Non-Symmetric Loss**: 
		- Cross-entropy loss can penalize incorrect predictions more heavily, leading to unbalanced gradients in some cases.
- **When to Use:**
	- **Binary and Multi-Class Classification**: 
		- Cross-entropy is ideal for both binary and multi-class classification tasks, especially when interpreting outputs as probabilities is beneficial.
		- [[Logistic Regression]]
	- **Non-Linearly Separable Data**: 
		- Works well when data classes are not linearly separable, as it encourages separation by maximizing the likelihood of correct classes.

---
### L1 Loss (Absolute Error)
- **Definition**:
	- L1 Loss, also known as **absolute error loss**, measures the **absolute difference** between the predicted and actual values.
$$ 
J(w) = \frac{1}{N} \sum_{n=1}^{N} |y_n - \hat{y}(x_n, w)| 
$$
- where:
	- $y_n$ is the true value for the $n$-th sample,
	- $\hat{y}(x_n, w)$ is the predicted value.

- **Individual Loss Function**:
$$ L(y, \hat{y}) = |y - \hat{y}| $$
- **Derivative with respect to $w$**: 
$$ 
\frac{\partial J(w)}{\partial w} = -\frac{1}{N} \sum_{n=1}^{N} \text{sgn}(y_n - \hat{y}(x_n, w)) \frac{\partial \hat{y}(x_n, w)}{\partial w} 
$$
	- where $\text{sgn}(z)$ is the sign function.
- **Advantages**:
	- **Robust to Outliers**:
		- Because it uses the absolute value, L1 loss is less sensitive to large errors, making it more robust to outliers.
	- **Promotes Sparsity**:
		- Often used in regularization, as it promotes sparse solutions by encouraging certain weights to be exactly zero (useful in Lasso regression).
- **Disadvantages**:
	- **Non-Smooth Gradient**:
		- The absolute value function is not differentiable at zero, which can complicate gradient-based optimization methods.
- **When to Use**:
	- Useful for regression tasks where robustness to outliers is essential, or when sparse solutions are desired.

---
### L2 Loss (Squared Error)
- **Definition**:
	- L2 Loss, also known as **squared error loss**, measures the **square of the difference** between the predicted and actual values.
$$ 
J(w) = \frac{1}{2N} \sum_{n=1}^{N} (y_n - \hat{y}(x_n, w))^2 
$$
- where:
	- $y_n$ is the true value for the $n$-th sample,
	- $\hat{y}(x_n, w)$ is the predicted value.

- **Individual Loss Function**:
$$ L(y, \hat{y}) = (y - \hat{y})^2 $$
- **Derivative with respect to $w$**: 
$$ 
\frac{\partial J(w)}{\partial w} = -\frac{1}{N} \sum_{n=1}^{N} (y_n - \hat{y}(x_n, w)) \frac{\partial \hat{y}(x_n, w)}{\partial w} 
$$
- **Advantages**:
	- **Penalizes Larger Errors**:
		- Squaring the difference means that larger errors contribute more to the loss, encouraging models to reduce significant deviations.
	- **Smooth and Differentiable**:
		- L2 loss is differentiable and suitable for gradient-based optimization.
- **Disadvantages**:
	- **Sensitive to Outliers**:
		- Large errors disproportionately increase the loss, making it sensitive to outliers.
- **When to Use**:
	- Useful in regression tasks or single instance error measurements where sensitivity to large errors is desired.

---
### Hinge Loss
- **Definition**:
	- Hinge Loss is used primarily in **[[Support Vector Machines]]** and works for classification tasks. 
	- It penalizes predictions that are not only incorrect but also **not confident enough**.
$$ 
J(w) = \frac{1}{N} \sum_{n=1}^{N} \max(0, 1 - y_n \cdot \hat{y}(x_n, w)) 
$$
	- where:
		- $y_n$ is the true label +1 or -1 for the $n$-th sample,
		- $\hat{y}(x_n, w)$ is the predicted label, typically an output score.

- **Individual Loss Function**:
$$ L(y, \hat{y}) = \max(0, 1 - y \cdot \hat{y}) $$
- **Derivative with respect to $w$**: 
$$ 
\frac{\partial J(w)}{\partial w} = -\frac{1}{N} \sum_{n=1}^{N} \mathbb{I}(1 - y_n \cdot \hat{y}(x_n, w) > 0) y_n \frac{\partial \hat{y}(x_n, w)}{\partial w} 
$$
	- where $\mathbb{I}(\cdot)$ is the indicator function.
- **Advantages**:
	- **Encourages Margin**:
		- The hinge loss encourages a margin between classes, making it ideal for SVMs.
	- **Effective for Binary Classification**:
		- It works well in binary classification when classes are linearly separable.
- **Disadvantages**:
	- **Not Probabilistic**:
		- Hinge loss does not provide probabilistic outputs, making it harder to interpret model confidence.
	- **Only for Binary Classification**:
		- Typically used for binary classification tasks and requires modification for multi-class problems.
- **When to Use**:
	- Primarily in [[Support Vector Machines]] or binary classification tasks where a margin is required between classes.
---
### Huber Loss:
- **Definition:**
	- Uses both [[#L1 Loss (Absolute Error)]] and [[#L2 Loss (Squared Error)]]
	- Detailed info: [Link](https://pytorch.org/docs/stable/generated/torch.nn.HuberLoss.html)
---

## Summary Table:

| Cost Function                   | Formula                                                                                                        | Individual Loss Function                                           | Advantages                                                 | Disadvantages                                                | When to Use                       |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------ | --------------------------------- |
| **Mean Squared Error (MSE)**    | $$\frac{1}{2N} \sum_{n=1}^{N} \left( \hat{y}(x_n, w) - y_n \right)^2$$                                         | $$ (y - \hat{y})^2 $$                                              | Penalizes large errors, differentiable                     | Sensitive to outliers, not ideal for classification          | Regression tasks                  |
| **Cross-Entropy (Binary)**      | $$-\frac{1}{N} \sum_{n=1}^{N} \left( y_n \log \hat{y}(x_n, w) + (1 - y_n) \log (1 - \hat{y}(x_n, w)) \right)$$ | $$ - \left( y \log \hat{y} + (1 - y) \log (1 - \hat{y}) \right) $$ | Effective for classification, probabilistic interpretation | Numerical instability, non-symmetric                         | Binary classification             |
| **Cross-Entropy (Multi-Class)** | $$-\frac{1}{N} \sum_{n=1}^{N} \sum_{k=1}^{K} y_{nk} \log \hat{y}_k(x_n, w)$$                                   | $$ - \sum_{k=1}^{K} y_k \log \hat{y}_k $$                          | Effective for multi-class, probabilistic interpretation    | Requires handling of small values, computationally intensive | Multi-class classification        |
| **L1 Loss (Absolute Error)**    | $$\frac{1}{N} \sum_{n=1}^{N}y_n - \hat{y}(x_n, w)$$                                                            | $$\mid y - \hat{y}\mid$$                                           | Robust to outliers, promotes sparsity                      | Non-smooth gradient, less sensitive to large errors          | Regression, outlier tolerance     |
| **L2 Loss (Squared Error)**     | $$\frac{1}{N} \sum_{n=1}^{N} (y_n - \hat{y}(x_n, w))^2$$                                                       | $$ (y - \hat{y})^2 $$                                              | Penalizes large errors, smooth and differentiable          | Sensitive to outliers                                        | Regression, single instance error |
| **Hinge Loss**                  | $$\frac{1}{N} \sum_{n=1}^{N} \max(0, 1 - y_n \cdot \hat{y}(x_n, w))$$                                          | $$ \max(0, 1 - y \cdot \hat{y}) $$                                 | Encourages margin, effective for binary classification     | Not probabilistic, primarily binary                          | SVMs, binary classification       |
