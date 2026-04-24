#MachineLearning #DeepLearning 
## Definition:
- Boosting is a powerful [[Machine Learning]] [[Ensemble Methods]]  focused on **sequentially combining weak learners** to create a strong learner by improving performance on misclassified examples.
- Unlike [[Ensemble Methods#Bagging (Bootstrap Aggregating)]], where models are trained independently, in Boosting, models are trained **sequentially**, and each new model corrects the mistakes made by the previous ones.
- In  Boosting we want high bias and low variance models so we can reduce the bias without increasing variance. 
	- Working well with weak models that perform slightly better than random guessing.
- The approach ensures that each subsequent model focuses on the samples that were hardest to predict in the previous iterations.
## Properties:
- Emphasizes **hard-to-classify examples** by assigning them higher weights during subsequent iterations.
- Combines predictions from multiple models using **weighted voting (classification)** or **weighted averaging (regression)**.
## AdaBoost: Weighted Ensemble:
- Iterative ensemble method that combines weak learners sequentially by assigning higher weights to misclassified samples.
- It focuses on "hard-to-predict" points, improving their predictions in subsequent iterations.
- **AdaBoost** selects and trains a new weak learner in each iteration, using an **instance-penalty loss function**.
- Mostly used for classification. 
- **Initialize Weights:**
	- Assign equal weights to all training samples (only on start):
     $$
     w_i^{(1)} = \frac{1}{N}, \quad \forall i \in \{1, \dots, N\}
     $$
	- These weights represent how important each sample is for training the weak learners.
	- In continues models use the previously calculated weight from previous models.
- **Train Weak Learners Sequentially**:
	- **Train Weak Learner**:
		 - Train the first weak learner $f^{(k)}(x)$ on the dataset.
	- **Evaluate Performance**:
		 - Compute the weighted error for the current weak learner:
       $$
       \epsilon_k = \frac{\sum_{i=1}^N w_i^{(k)} \cdot \mathbb{1}(y_i \neq f^{(k)}(x_i))}{\sum_{i=1}^N w_i^{(k)}}
       $$
		   - Here, $\mathbb{1}$ is the indicator function that equals 1 when $y_i \neq f^{(k)}(x_i)$, and 0 otherwise.
		   - Worst result for $\epsilon$ is 0.5 since it will give 0 information in $\alpha_k$ step.
		   - if the error is smaller than 0.5 its good our error is small and if our error is higher than 0.5 we just simply revert the classes and get the $1-\epsilon$ rate with is again makes error smaller than 0.5.
			   - However 0.5 rate will not give any information since even we revert it nothing changes.
- **Compute Weak Learner Weight**:
	- Assign a weight $\alpha_k$ to the weak learner based on its performance:
       $$
       \alpha_k = \ln\left(\frac{1 - \epsilon_k}{\epsilon_k}\right)
       $$
       - Large $\alpha \rightarrow$ small error
       - Small $\alpha \rightarrow$ large error 
- **Update Sample Weights**:
	- Increase the weights of misclassified samples to ensure the next learner focuses on these difficult cases:
       $$
       w_i^{(k+1)} = w_i^{(k)} \cdot \exp(\alpha_k \cdot \mathbb{1}(y_i \neq f^{(k)}(x_i)))
       $$
-  **Combine Weak Learners**:
	- After training $K$ weak learners, combine their predictions into a weighted majority vote:
     $$
     F^{(K)}(x) = \text{sign}\left(\sum_{k=1}^K \alpha_k f^{(k)}(x)\right)
     $$
	- Here, $\alpha_k$ determines the contribution of each weak learner $f^{(k)}(x)$ to the final ensemble.
- Give these new weights to next model and repeat evert step until reaching satisfying results.
## Gradient Boosting:
- Generalizes the boosting approach by minimizing a differentiable loss function.
- At each step, a new learner is trained to predict the negative gradient of the loss function with respect to the current model predictions.
- Works well for both regression and classification tasks.
- **Initialize the Model**:
    - Begin with an initial model predicting a constant value: 
    $$
    F^{(0)}(x) = 0
    $$
- **Iterative Updates**:
	- For $k = 1, 2, \dots, K$:
		- Compute the **negative gradients** for all training samples:$$
        z_n = -\frac{\partial \mathcal{L}(y_n, F^{(k-1)}(x_n))}{\partial F^{(k-1)}(x_n)}
        $$
			- These gradients represent the residuals (errors) of the current model.
        - Train a weak learner $f^{(k)}(x)$ by minimizing the loss using the negative gradients:$$
        f^{(k)} = \arg \min_{f \in \mathcal{H}} \sum_{n=1}^N (f(x_n) - z_n)^2
        $$
        - Update the model by adding the predictions of the weak learner, scaled by a learning rate $\alpha^{(k)}$:$$
        F^{(k)}(x) = F^{(k-1)}(x) + \alpha^{(k)} f^{(k)}(x)
        $$
- **Final Prediction**:
    - For a test instance $x'$, the final prediction is:$$
    F^{(K)}(x') = \sum_{k=1}^K \alpha^{(k)} f^{(k)}(x')
    $$

| Feature       | AdaBoost                                | Gradient Boosting              |
| ------------- | --------------------------------------- | ------------------------------ |
| Focus         | Weighted errors of misclassified points | Negative gradients of the loss |
| Weak Learners | Decision stumps                         | Decision trees                 |
| Loss Function | Exponential loss                        | Any differentiable loss        |
| Sensitivity   | Sensitive to outliers                   | More robust                    |
## Advantages & Disadvantages:
- **Advantages:**
	- Boosting reduces both **bias and variance** effectively, often leading to better performance than individual models.
	- Can handle **imbalanced data** by focusing on hard-to-classify examples.
- **Disadvantages:**
	- More prone to **[[Overfitting]]** compared to Bagging, especially when weak learners are too complex or the number of iterations is too high.
	- Computationally expensive due to the sequential nature of training.
