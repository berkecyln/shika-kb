#MachineLearning 
## Definition:  
- Dual prediction model in [[Support Vector Machines]] is a method that reformulates the primal SVM problem into a dual form. 
- This transformation:
	- Simplifies the computation
	- Enables the use of kernel functions for non-linear classification tasks
	- Create support vectors
![[Attachments/dual_prediction_model.png]]
- n the dual formulation, to predict the label of a new instance, we only need to compute its similarity (dot product) with the support vectors.
## Dual Formulation:
- Starting from the primal objective, we aim to maximize the margin while meeting constraints for all points:
- **Primal Objective**:
$$
\arg \min_{w, w_0} \frac{1}{2} w^T w
$$$$
s.t. \forall i\quad y_i (w^T x_i + w_0) \geq 1,
$$
- **Dual Formulation**:
	- By introducing **Lagrange multipliers** $\alpha_i$ for each constraint, we convert the problem into the dual form:
$$
\arg \max_{\alpha} \sum_{i=1}^N \alpha_i - \frac{1}{2} \sum_{i=1}^N \sum_{j=1}^N \alpha_i \alpha_j y_i y_j x_i^T x_j
$$
$$
s.t. \quad \sum_{i=1}^N \alpha_i y_i = 0, \quad 0 \leq \alpha_i \leq C
$$

	- Here, $C$ is a regularization parameter controlling tolerance for misclassification.
	- In **Kernel Trick** $x_i^Tx_j = \phi(xi)^T\phi(x_j)=K(x_i,x_j)$
- **Decision Function:
	- Once the optimal $\alpha_i$ values are found, the decision function for a new point $x$ is:
$$
f(x) = \text{sign} \left( \sum_{i=1}^N \alpha_i y_i K(x_i, x) + w_0 \right)
$$
		- where $w_0$ is computed using the support vectors. 
	- Only support vectors (points with $\alpha_i > 0$) contribute to the decision function
	- Improves efficiency
## Benefits:
- **Identifies Support Vectors**: 
	- Non-zero $\alpha_i$ values indicate support vectors, which define the hyperplane.
- **Computational Efficiency**: 
	- Solving in the dual space can be more efficient, especially when the number of features is high.
- **Enables Non-Linear Classification**: 
	- The kernel trick extends SVM to non-linear cases by implicitly mapping data to higher dimensions.