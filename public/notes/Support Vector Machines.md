 #MachineLearning  
## Definition:
- A Support Vector Machine (SVM) is a [[Machine Learning]] algorithm, specifically a [[Supervised Machine Learning]] technique.
- It classifies data by finding an optimal line or hyperplane that maximizes the separation distance (margin) between classes in an N-dimensional space.
- SVMs linearly separate data into two classes by creating a hyperplane with maximum margin.
- Support Vectors are the data points that lie closest to the hyperplane and help define this margin.
	- Support vectors are identified with [[Dual Prediction Model]] adapted to SVM
- SVMs can handle both linear and non-linear classification tasks.
 ![[Attachments/SVM.png]]
## Types:
- **Linear SVM**:
    - Suitable when data is linearly separable. Finds a straight line (in 2D) or a flat hyperplane (in higher dimensions) that separates the classes.
    - Linear SVMs are relatively simple and fast, especially when a clear linear boundary exists.
- **Non-Linear SVM (Kernel SVM)**:
    - Used when data is not linearly separable by mapping data into a higher-dimensional space using the **kernel trick**.
    - Use [[Dual Prediction Model]] and $\phi()$ base functions to increase dimensionality and classify non-linear data.
## Process:

### Definition of the Hyperplane:
- The hyperplane is defined as:
$$
  H(w, w_0 | x) := w^T x + w_0 = 0
  $$
- Multiplying $w$ and $w_0$ by any non-zero scalar produces the same hyperplane.
- The vector $w$ is orthogonal to all vectors on the hyperplane.
    - $w$ points in the direction perpendicular to the hyperplane, helping define the SVM decision boundary.
     ![[Attachments/svm_w_orthogonal.png]]
### Distance Between a Point and the Hyperplane:
- The distance from a point $x$ to the hyperplane $H(w, w_0)$ is:
  $$
  d(x, w, w_0) = \frac{|w^T x + w_0|}{\|w\|_2}
  $$
- The **margin** is the smallest distance between any point $x \in \{x_1, \dots, x_N\}$ and the hyperplane.
- Scaling $w$ and $w_0$ by any scalar $\beta$ does not change this distance:
  $$
  d(x, \beta w, \beta w_0) = \frac{|\beta w^T x + \beta w_0|}{\|\beta w\|_2} = \frac{|w^T x + w_0|}{\|w\|_2}
  $$
 ![[Attachments/distance_plane_point.png]]
### Margin Maximization:
- The main objective of SVM is to find a hyperplane that maximizes the **margin**, which is the distance between the hyperplane and the closest data points from each class (support vectors).
- This maximization can be expressed as:
$$
\arg \max_{w, w_0} \min_{x \in \{x_1, \dots, x_N\}} \frac{|w^T x + w_0|}{\|w\|_2}
$$
$$
s.t.\forall i: y_i (w^T x_i + w_0) \geq 0
$$$$
s.t. \min_{x \in \{x_1, \dots, x_N\}} |w^T x + w_0| = 1
					$$
- **Removing Scaling Ambiguity:**
	- To simplify, we set the smallest distance (margin) between any point and the hyperplane to 1, denoted as $\hat{M} = 1$.
	    - This eliminates ambiguity since scaling $w$ and $w_0$ by any factor would otherwise yield the same hyperplane.
- **Final Optimization Function:**
	- After setting $\hat{M} = 1$, the objective becomes:
  $$
  \arg \max_{w, w_0} \frac{1}{\|w\|_2} = \arg \min_{w, w_0} \|w\|_2^2 = \arg \min_{w, w_0} w^T w
  $$$$
  s.t. \forall i: y_i (w^T x_i + w_0) \geq 1
  $$
- This yields the objective function for a **Linear SVM** on a linearly separable task.
- ==Important Note:==
	- We minimize $w^T w$ because, with $\hat{M}$ fixed at 1, any scaling up of $w$ will decrease the actual margin $M$, hence minimizing $w^T w$ maximizes the margin.
![[Attachments/svm_objective_function.png]]
#### Violations to the Linear Separability:
- In cases where the data is not perfectly linearly separable, a hard-margin SVM cannot find a hyperplane that satisfies the constraint:
$$
\forall i: y_i (w^T x_i + w_0) \geq 1
$$
- To address this, SVMs introduce slack variables $\xi_i$ to allow some misclassifications or margin violations, resulting in a **slack margin SVM**.
![[Attachments/slack_margin_svm.png]]
- **Soft Margin with Slack Variables**:
	- **Slack variables** $\xi_i \geq 0$ represent the amount by which each point $x_i$ violates the margin requirement.
	- The modified constraint with slack variables becomes:
$$
\forall i: y_i (w^T x_i + w_0) \geq 1 - \xi_i
$$
	  - For correctly classified points, $\xi_i = 0$.
	  - For points inside the margin (or misclassified), $\xi_i > 0$.
- **Objective Function with Slack Variables**:
	- Objective function is modified to balance margin maximization and penalty for misclassification:
$$
\arg \min_{w, w_0} \frac{1}{2} w^T w + C \sum_{i=1}^{N} \xi_i
$$
  $$
  \xi_i = \max(0, 1 - y_i (w^T x_i + w_0))
  $$
  - Here, $C \in \mathbb{R}_+$ is a regularization parameter that controls the trade-off between maximizing the margin and minimizing the classification error:
	- Larger $C$: less tolerance for violations, leading to fewer misclassified points but a narrower margin.
    - Smaller $C$: more tolerance for violations, resulting in a wider margin with possible misclassifications.
- For each point $x_i$:
	- $\xi_i = 0$: The point is correctly classified and outside the margin.
	- $0 < \xi_i < 1$: The point is within the margin but on the correct side of the hyperplane.
	- $\xi_i \geq 1$: The point is misclassified (on the wrong side of the hyperplane).


