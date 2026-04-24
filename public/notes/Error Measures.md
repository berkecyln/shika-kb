#MachineLearning 
## Definition:
- Error measures in [[Machine Learning]] quantify the difference between the true target values and the predicted values of a model. These measures are critical for evaluating the performance of a model and guiding optimization during training.
- **Confusion Matrix:**
	- y -> True Target
	- $\hat{y}$ -> Predicted Target

|               | y = 1 | y = 0 |
| ------------- | ----- | ----- |
| $\hat{y}$ = 1 | TP    | FP    |
| $\hat{y}$ = 0 | FN    | TN    |
## Classification Metrics
#### Miss-classification Rate (MCR)
- **Definition**:
  $$
  MCR(y, \hat{y}) = \frac{\text{FP} + \text{FN}}{\text{Total samples}}
  $$
- **Alternate Form**:
  $$
  MCR(y, \hat{y}) = \frac{1}{N} \sum_{n=1}^{N} 1[y_n \neq \hat{y}_n]
  $$
- **Limitations**:
	- Not differentiable, making it unsuitable for gradient-based optimization.
	- To make 0/1 error differentiable we use proxy loss so we can use gradient based optimization.
- **Proxy Loss:**
	- A proxy function $g(z)$ approximates a target function $h(z)$ not by closely matching it everywhere ($||g(z) - h(z)||_p \approx 0$) but by ensuring their minimizers are approximately the same  ($\arg \min_z g(z) \approx \arg \min_z h(z)$). 
	- This allows us to optimize $g(z)$, a simpler and differentiable function, to achieve results close to minimizing $h(z)$.
	- Used to approximate the 0/1 loss for optimization.
	- **Example for binary class case**: [[Cost Function#Cross-Entropy Loss (Logistic Loss)]]
  $$
  \begin{aligned}
  &\arg \min_\theta \ MCR(y,\hat{y}(\theta))
  \\
  \approx\ & \arg \min_\theta \sum_{n=1}^N-y_n \log(f(\mathbf{x}_n; \theta)) - (1 - y_n) \log(1 - f(\mathbf{x}_n; \theta))
  \end{aligned}
  $$
  **Example for multi-class case**: [[Cost Function#Cross-Entropy Loss (Logistic Loss)]]
$$
\arg \min_\theta -\frac{1}{N} \sum_{n=1}^{N} \sum_{c=1}^{C} y_{n,c} \log(f(x_n,\theta)_c)
$$
  
- **Problem:**
	- Directly minimizing MCR is often suboptimal for imbalanced datasets because it overlooks class imbalances, biases the model toward the majority class, and fails to capture the performance nuances needed for the minority class.
	- Focus on specific metrics like **Precision**, **Recall**, **F1-score**, or **PR curves**.

#### ROC Curve
- Plots the True Positive Rate (TPR) against the False Positive Rate (FPR) at varying thresholds.
- ![[roc.png]]
- **TPR** measures how well the model predicts the positive class correctly relative to all actual positive ground truth labels.
$$TPR = \frac{\text{TP}}{\text{TP} + \text{FN}}$$
- **FPR** measures the proportion of negative ground truth labels that are incorrectly predicted as positive by the model.
$$\quad FPR = \frac{\text{FP}}{\text{FP} + \text{TN}}$$
#### AUC
- Measures the area under the ROC curve because metrics like **True Positive Rate (TPR)** and **False Positive Rate (FPR)** alone do not provide a complete picture of a model's overall performance.
- AUC ranges from 0 to 1; higher values indicate better model performance.
- AUC is maximized trough pairwise rank proxy:
$$
\begin{aligned}
&\arg \max_\theta AUC(y,\hat{y})
\\
\approx & \arg \max_\theta \sum_{p \mid y_p = 1} \sum_{n \mid y_n = 0} \sigma(\tilde{f}(x_p;\theta)-\tilde{f}(x_n;\theta))
\end{aligned}
$$
- This equation iterates over all pairs of positive (p) and negative (n) samples, and for each pair, evaluates how well the positive sample ($x_p$​) is ranked higher than the negative sample ($x_n$​).
#### Alternative
- **Precision**:
	- Proportion of true positives among predicted positives:
	- What ratio of predicted positives are correctly predicted
  $$
  Precision = \frac{\text{TP}}{\text{TP} + \text{FP}}
  $$

- **Recall:
	- Proportion of true positives detected:
	- What ratio of total positives(ground truth positives) are correctly detected
  $$
  Recall = \frac{\text{TP}}{\text{TP} + \text{FN}}
  $$

-  **F1-Score**:
	- Harmonic mean of precision and recall:
	- F1 proxies are tricky because 𝐹 1 is both non-differentiable and non-decomposable
  $$
  F1 = 2 \cdot \frac{Precision \cdot Recall}{Precision + Recall}
  $$
	  - A practical workaround:
		  - Oversample the positive (minority) class
		  - Train the model with a proxy of the MCR (e.g. logistic loss, hinge loss, exponential loss)
		  - Tune all the hyperparameters (including 𝜖) for the validation F1 score
- **Precision-Recall Curve (PR Curve)**
	- Useful for imbalanced datasets.
	- Area under PR curve complements AUC in certain cases.
![[roc_vs_auc.png|500]]

| **Criteria**      | **ROC Curve**                                                                          | **PR Curve**                                                                      |
| ----------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| **Best Used For** | Balanced datasets with similar numbers of positives and negatives.                     | Imbalanced datasets, especially with rare positive classes.                       |
| **Focus**         | Trade-off between True Positive Rate (TPR) and False Positive Rate (FPR).              | Trade-off between Precision (positive predictive value) and Recall (sensitivity). |
| **When to Use**   | When both types of errors (false positives and false negatives) are equally important. | When the focus is on evaluating performance on the minority class.                |
## Regression Metrics
- **Mean Absolute Error (MAE)** 
	- Measures average absolute deviation:
	- Also called [[Cost Function#L1 Loss (Absolute Error)]]
  $$
  MAE = \frac{1}{N} \sum_{n=1}^{N} |y_n - \hat{y}_n|
  $$

* **Root Mean Square Error (RMSE)**
	- Measures the square root of average squared deviation:
	- Also called [[Cost Function#L2 Loss (Squared Error)]]
  $$
  RMSE = \sqrt{\frac{1}{N} \sum_{n=1}^{N} (y_n - \hat{y}_n)^2}
  $$

- **Mean Absolute Percentage Error (MAPE)**
	- Not used practically
	- Measures percentage error, but not defined for $y_n = 0$:
  $$
  MAPE = \frac{1}{N} \sum_{n=1}^{N} \left| \frac{y_n - \hat{y}_n}{y_n} \right|
  $$
	  - May generate extreme values when $y_n = 0$ therefore we use scaled version of it.
- **Mean Absolute Scaled Error (MASE)**
	- Scaled version of MAE, overcoming issues with zero or near-zero targets.
	- Both nominator and denominator are on the same scale, but cannot be perceived percentually
	- It expresses the model's error relative to a baseline model's error
  $$
  MASE = \frac{1}{N} \sum_{n=1}^{N} \left| \frac{y_n - \hat{y}_n}{\frac{1}{1-N}\sum^N_{n'=2}|y_{n'}-y_{n'-1}|} \right|
  $$
## Ranking Metrics
- **Normalized Discounted Cumulative Gain (NDCG)**
	- NDCG evaluates the quality of a ranked list, especially in tasks like information retrieval or recommender systems, where the order of items is crucial.
	- It rewards rankings where relevant items are positioned higher in the list.
	- **DCG**:
  $$
  DCG@K = \sum_{i=1}^K \frac{2^{l_i} - 1}{\log(i + 1)}
  $$
	- **IDCG**: 
		- Similar to DCG but now we are not sorting based on the predicted values but sorting the documents according to the ground-truth relevances $l \in \mathbb{R}^n$ to get the ideal DCG@K.
		- IDCG is maximum value any sorting can get.
	- **NDCG**:
		- This is a normalized version of DCG which ensures that NDCG values range between 0 and 1, making it easier to compare across datasets or models.
		- A higher NDCG indicates a better ranking, as it closely matches the ideal ranking.
  $$
  NDCG@K = \frac{DCG@K}{IDCG@K}
  $$

### Pairwise Ranking Loss
- Pairwise ranking loss measures how well pairs of items are ranked relative to each other:
  $$
  \mathcal{L}_{i,j} = \frac{1}{2}(1 - S_{i,j})(s_i - s_j) + \log(1 + e^{-(s_i - s_j)})
  $$
- Where:    
	- $S_{i,j}$: Pairwise label indicating the correct order between items i and j:
		- $S_{i,j} = 1:l_i > l_j$ (item i is more relevant).
		- $S_{i,j} = -1: l_i < l_j$ (item j is more relevant).
		- $S_{i,j} = 0: l_i = l_j$ (both items have the same relevance).
	- $s_i, s_j$: Predicted scores for items i and j.
	- $\log(1 + e^{-(s_i - s_j)})$: Smooth approximation to the pairwise ranking loss.
- **Objective**:
	- Penalize pairs that are incorrectly ranked (e.g., $s_i < s_j$ when $l_i > l_j$).
    - Encourage a model to rank higher-relevance items above lower-relevance ones.
- **Why Pairwise Loss is Non-Optimal for NDCG ?**
	- Pairwise loss is suboptimal for NDCG because it lacks global ranking awareness and positional importance, potentially misallocating moderately relevant items higher in the ranking instead of focusing on maximizing relevance at the top-K positions. This can lead to suboptimal performance for tasks where the top-ranked items are critical.


