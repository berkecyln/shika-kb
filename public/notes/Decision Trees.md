#MachineLearning 
## Definitions:
- Decision trees are a [[Machine Learning]] algorithm used for both classification and regression tasks.
- They are represented as step functions in the model, making splitting the data an optimization problem.
  ![[Attachments/decision_tree.png]]
- **Depth ($D$)**: The distance from the root node to a specific node in the tree.
- **Height**: The maximum depth of any node in the tree.
- Most of the time decision trees has high variance and low bias.
	- So, they tend to [[Overfitting|overfit]].
- **Complexity of CART:**
	- CART is a well known decision tree algorithm, so we based on that.
	- Time Complexity: 
		- Finding the best split at root: $O(M\cdot N)$
		- Best Case (balanced tree):
			- Process for fitting to model:  $T(N)= O(M \cdot N)+ 2\cdot T(N/2)$
			- Computational Complexity of Fitting: $O(M \cdot N \log N)$
			- Prediction of a point: $O(\log N)$
		- Worst Case (left or right  tree):
			- Process for fitting to model:  $T(N)= O(M \cdot N)+ 2\cdot T(N-1)$
			- Computational Complexity of Fitting: $O(M \cdot N^2)$
			- Prediction of a point: $O(N)$
## Decision Trees as Boolean Expressions
- Any Boolean decision tree can be rewritten as a Boolean expression where each **positive outcome path** contributes a conjunctive clause.
- For example, consider a simplified decision tree for predicting whether someone will wait for a table at a restaurant (`WillWait`) based on the following binary features:
	- `IsHungry`
	- `HasReservation`
	- `WaitTimeShort`
- Suppose the tree classifies `WillWait = true` if **either**:
	- The person **is hungry** and the **wait time is short**, or
	- The person **has a reservation**
- This decision tree corresponds to the Boolean formula:
	$$
	WillWait(s) \Leftrightarrow (IsHungry(s) \land WaitTimeShort(s)) \lor HasReservation(s)
	$$
- In general, a decision tree that outputs **true** in $n$ different leaf paths can be expressed as:
	$$
	\forall s \; WillWait(s) \Leftrightarrow (P_1(s) \lor P_2(s) \lor \dots \lor P_n(s))
	$$
	- Each $P_i(s)$ is the **conjunction of tests** along the path from the root to a leaf node labeled "true".
- Any Boolean function can be captured this way because each row in its truth table can be translated into one path in the tree where the output is true.
- This also implies the expressive power of decision trees is **equivalent to that of propositional logic**.
## Pros & Cons:
- **Pros:**
	- Flexible framework with exchangeable components:
		- splitting criterion, leaf model, type of split
	- Interpretability
		- We can track exact reason why model classify a point like that.
	- Handle categorical input values natively
	- Handle unimportant features well
	- Scalable for large datasets
- **Cons:**
	- Tends to overfit
	- Deterministic -> not suitable for ensemble methods
		- If we train model with same data and hyperparameters we will always get same result.
## Feature Partitioning:
- The method used by decision trees to split data into subsets based on feature values.
- The split is chosen to maximize **information gain** or minimize **impurity**.
- Splits can be:
	- **Binary**: Faster and often yields better predictions.
	- **Non-binary**: Handles splits into more than two subsets.
- A good split maximizes purity:
$$
I(x \leq v) = \underbrace{|\mathcal{D}| \cdot \mathcal{H}(\mathcal{D})}_{\text{Impurity before split}}- \underbrace{\left( |\mathcal{D}^{(L)}| \cdot \mathcal{H}(\mathcal{D}^{(L)}) + |\mathcal{D}^{(R)}| \cdot \mathcal{H}(\mathcal{D}^{(R)}) \right)}_{\text{Impurity after split}}
$$
- where:
	- $I(x \leq v)$: Information gain or impurity reduction.
	- $|\mathcal{D}|$: Number of samples in the entire dataset.
	- $\mathcal{H}(\mathcal{D})$: Impurity measure of the dataset.
	- $|\mathcal{D}^{(L)}|$: Number of samples in the left child node.
	- $\mathcal{H}(\mathcal{D}^{(L)})$: Impurity of the left child node.
	- $|\mathcal{D}^{(R)}|$: Number of samples in the right child node.
	- $\mathcal{H}(\mathcal{D}^{(R)})$: Impurity of the right child node.
- The result that we got here shows us how much we achieve to reduce impurity, thats why we want to maximize this expression so we can reduce to impurity more.
	- Shortly bigger values are desired
## Regression Trees:
- Output: A numerical value for each instance based on the mean of the target values in the leaf.
- Used when the target variable is continuous.
- **Impurity Measurement**:
	- In regression, impurity is bound to **variance**.
		- The goal is to minimize the difference between predicted values and actual target values.
	- A good split reduces variance within the subsets.
- Variance is given as:
	$$
	|D^{(L)}| \cdot\mathcal{H}(\mathcal{D}^{(L)}) = \sum_{(x,y) \in D^{(L)}} (y- \hat{y}^{(L)}(x))^2
	$$
$$
	|D^{(R)}| \cdot\mathcal{H}(\mathcal{D}^{(R)}) = \sum_{(x,y) \in D^{(R)}} (y- \hat{y}^{(R)}(x))^2
	$$
- Best split for regression:
$$
	\arg\max_{x\leq v} |\mathcal{D}| \cdot H(\mathcal{D}) - \left( |\mathcal{D}^{(L)}|\cdot H(\mathcal{D}^{(L)}) + |\mathcal{D}^{(R)}|\cdot H(\mathcal{D}^{(R)}) \right)
	$$
	- or equivalently:
$$
	\arg\min_{x\leq v} \left( |\mathcal{D}^{(L)}|\cdot H(\mathcal{D}^{(L)}) + |\mathcal{D}^{(R)}|\cdot H(\mathcal{D}^{(R)}) \right)
	$$

## Classification Trees:
- Output: A class label for each instance.
- Used when the target variable is categorical.
	- Handles both binary and multi-class classification.
- At each leaf node, the predicted class is the one with the highest proportion of data points (majority vote).
- **Impurity Measurement**:
	- In classification, impurity is bound to **Entropy** or **Information Gain**.
		- Entropy measures uncertainty in class label distributions.
		- Information Gain is the reduction in uncertainty after a split.
	- In classification trees:
		- Maximizing [[KL Divergence]] = minimizing [[Entropy]].
		- Maximizing KL Divergence clusters points into smaller spaces (homogeneous groups), which minimizes entropy and reduces impurity.
- Using Entropy for impurity:
	$$
	|D| \cdot\mathcal{H}(\mathcal{D}) = - N \times\sum_{v_k \in V} p(v^k) \log_2p(v^k)
	$$
$$
	|D^{(L)}| \cdot\mathcal{H}(\mathcal{D}^{(L)}) = - N^{(L)}\times\sum_{v_k^{(L)} \in V^{(L)}} p(v^k) \log_2p(v^k)
	$$
$$
	|D^{(R)}| \cdot\mathcal{H}(\mathcal{D}^{(R)}) = - N^{(R)}\times\sum_{v_k^{(R)} \in V^{(R)}} p(v^k) \log_2p(v^k)
	$$
	- In here:
		- $v^k$ -> the $k$-th class label in the target variable $V$
		- $p(v^k)$ -> proportion the class label in the dataset
- Best split for classification:
	$$
	\arg\max_{v} |\mathcal{D}| \cdot H(\mathcal{D}) - \left( |\mathcal{D}^{(L)}|\cdot H(\mathcal{D}^{(L)}) + |\mathcal{D}^{(R)}|\cdot H(\mathcal{D}^{(R)}) \right)
	$$
$$
	\arg\max_{v} \left( - N \times\sum_{v_k \in V} p(v^k) \log_2p(v^k) + N^{(L)}\times\sum_{v_k^{(L)} \in V^{(L)}} p(v^k) \log_2p(v^k) + N^{(R)}\times\sum_{v_k^{(R)} \in V^{(R)}} p(v^k) \log_2p(v^k) \right)
	$$
	- or equivalently:
$$
	\arg\min_{v} \left( |\mathcal{D}^{(L)}|\cdot H(\mathcal{D}^{(L)}) + |\mathcal{D}^{(R)}|\cdot H(\mathcal{D}^{(R)}) \right)
	$$


