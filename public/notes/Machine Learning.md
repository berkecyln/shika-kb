#MachineLearning
## Definition
- Classic machine learning refers to algorithms that improve their performance at a task through experience, typically by learning patterns from data rather than being explicitly programmed.
- Within the context of [[Agents#Learning Agents]], machine learning provides the mechanism by which agents can adaptively improve their behavior based on feedback from their environment.
- This foundational idea of adaptive improvement through data also underpins [[Deep Learning]], which extends these principles using deep neural network architectures.
## Types
- Supervised Learning:
	- In supervised learning, the algorithm is trained on a labeled dataset, where each input is paired with a correct output, enabling the model to learn a mapping from inputs to outputs.
	- Common supervised algorithms include k-nearest neighbors (KNN), [[linear regression]], [[logistic regression]], [[Support Vector Machines]](SVMs), [[Decision Trees]], and naive Bayes classifiers.
- [[Reinforcement Learning]]
	- Reinforcement learning involves an agent learning to make decisions by performing actions in an environment to maximize cumulative rewards, typically using feedback in the form of reward signals.
	- Example algorithms include [[Q-learning]], [[SARSA]],[[ Deep Q-Networks (DQN)]], and [[policy gradient methods]] like REINFORCE.
- Unsupervised Learning:
	- In unsupervised learning, the model explores the structure of unlabeled data, often aiming to discover hidden patterns, groupings, or distributions.
	- Algorithms include k-means clustering, hierarchical clustering, Gaussian mixture models (GMMs), and principal component analysis (PCA).
	- [[Self-Supervised Learning]]:
		- Self-supervised learning is a paradigm where the model generates its own labels from raw data, often by predicting parts of the input from other parts, enabling effective pretraining without human annotation.
		- Common approaches include [[contrastive learning]], masked language modeling (e.g., [[BERT]]), and [[autoencoders]].
## Properties
- Machine learning relies on the assumption that training data reflects the underlying patterns of the task environment, allowing generalization to new, unseen data.
- It is typically data-driven and statistical, requiring sufficient examples and diversity in the input to perform effectively.
- Classic approaches often emphasize model interpretability, simplicity, and computational efficiency over high-capacity modeling.
- The success of machine learning models depends on the balance between underfitting and overfitting, which is managed through careful model selection, validation, and regularization techniques.
## Overfitting vs Underfitting
- In machine learning, a model can either [[Overfitting|overfit]] or [[Underfitting|underfit]] the training data, depending on its levels of variance and bias.
- Overfitting -> model has high variance and low bias
	- Where model fits the training data too closely (capturing noise)
- Underfitting -> model has high bias and low variance
	- Where the model is too simplistic and fails to capture patterns in the data
- Achieving a well-generalized model (expected prediction model) requires finding the right balance between bias and variance to minimize both errors on new, unseen data.
	- [[Regularization]]  -> reduce variance and prevent overfitting, may increase bias.
- This balance between bias and variance is known as the **Bias-Variance Trade-off**: 
	- By adjusting model complexity and other factors, we can aim to reach the "sweet spot" where the model has just the right capacity to generalize well to new data without overfitting or underfitting.
- Representation of [[Cost Function#Mean Squared Error (MSE]]) as decomposition of $Variance + Bias^2 + Noise$
$$
\mathbb{E}_{x, y, D} \left[ \left( \hat{f}(x; D) - y \right)^2 \right] = \underbrace{\mathbb{E}_{x, D} \left[ \left( \hat{f}(x; D) - \bar{f}(x) \right)^2 \right]}_{\text{Variance}} + \underbrace{\mathbb{E}_{x, y} \left[ \left( \bar{f}(x) - \bar{y}(x) \right)^2 \right]}_{\text{Bias}^2} + \underbrace{\mathbb{E}_{x, y} \left[ \left( \bar{y}(x) - y \right)^2 \right]}_{\text{Noise}}
$$
![[Attachments/bias-variance_tradeof.png]]

| **Aspect**                   | **Overfitting**                                                                      | **Underfitting**                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| **Definition**               | Model fits training data too closely, including noise                                | Model fails to capture the underlying patterns in the data                 |
| **Error Types**              | Low bias, **high variance**                                                          | **High bias**, low variance                                                |
| **Training Error**           | Low (fits training data very well)                                                   | High (model performs poorly on training data)                              |
| **Test Error**               | High (fails to generalize to new data)                                               | High (model is too simple to perform well on new data)                     |
| **Characteristics**          | Complex model, learns noise and patterns too specifically                            | Simple model, lacks complexity needed to capture data patterns             |
| **Detection**                | - Low training error, high test error <br>- High variance                            | - High training and test error <br>- High bias                             |
| **Preventive Measures**      | - Regularization (L1, L2, dropout) <br>- Early stopping <br>- Increase training data | - Increase model complexity <br>- Train longer <br>- Add relevant features |
| **Effect on Generalization** | Poor generalization due to fitting noise and specifics                               | Poor generalization due to inability to capture key patterns               |
| **Common Solutions**         | - Reduce model complexity <br>- Use ensemble methods to reduce variance              | - Increase model complexity <br>- Reduce regularization                    |
