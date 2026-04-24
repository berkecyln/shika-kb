#MachineLearning 
## Definition:
- Gradient Boosted Decision Trees is an [[Ensemble Methods|ensemble]] learning method that combines [[Decision Trees]] (as weak learners) in a sequential [[Boosting]] framework using [[Gradient Descent]] to minimize a differentiable loss function.
- At each step, a new decision tree is trained to predict the negative gradient of the loss function (residuals) with respect to the current model’s predictions.
- The trees are added iteratively to correct errors from previous steps, improving the overall model.
- In general, to use this model effectively, we want high bias and low variance trees because boosting focuses on reducing the bias of the model.  
    - However, decision trees typically have high variance and low bias.  
    - Therefore, regularization is added to the loss function to reduce the variance of each individual model.
## Process:
- **Initialization**:
    - Start with an initial prediction model:
    $$
    F^{(0)}(x) = 0
    $$
- **Compute Gradients and Hessians**
	- Before building each tree, compute the **gradients** and **Hessians**:
	$$
		\begin{aligned}
		L_n^{(k)} = & L_n^{(k-1)} + G_n f^{(k)}(x_n) + \frac{1}{2} H_n \left(f^{(k)}(x_n)\right)^2 
		\\ \\
		\text{Where:} & \quad G_n = \frac{\partial L_n^{(k-1)}}{\partial \hat{y}_n^{(k-1)}}\quad, \quad H_n = \frac{\partial^2 L_n^{(k-1)}}{(\partial \hat{y}_n^{(k-1)})^2}
		\end{aligned}
	$$
	- **$G_n$**: First derivative of the loss function (gradient).
	- **$H_n$**: Second derivative of the loss function (Hessian).
- **Define the Objective Function**
	- At each iteration, the objective is to minimize the following loss:
	$$
	\arg\min_{f^{(k)}} \sum_{n=1}^N \left[L_n^{(k)} \right] + \Omega(f^{(k)})
	$$
	- Regularization Function $\Omega$:
		$$\Omega(f^{(k)}) = \gamma T + \frac{\lambda}{2} \sum_{j=1}^T w_j^2$$
	    - **$T$**: Number of leaf nodes.
	    - **$\gamma$**: Controls the complexity (minimum split gain).
	    - **$\lambda$**: Controls the regularization of leaf weights.
	- Since we do not update previous trees, exclude $L_n^{(k-1)}$ and taking $f^{(k)}(x_n)$  as weights ($w_j$):
$$
	\begin{equation}
	\begin{aligned}
	\arg \min_{w_1\dots ,w_T} \sum^T_{j=1}[Aw_j+\frac{1}{2}Bw_j^2]+\gamma T
	\\ \\
	\text{Where: }\quad A = \sum_{n \in I_j}G_n\quad,\quad B =\lambda + \sum_{n \in I_j}H_n
	\end{aligned}
	\end{equation}
$$
- **Optimal Leaf Weights**
	- Solve for the optimal weights $w_j$ of each leaf node:
$$
\begin{equation}
\begin{aligned}
\overset{*}{w} &= \arg\min_w Aw+\frac{1}{2}Bw^2
\\
\\
\frac{d\overset{*}{w}}{dw} = 0 \rightarrow (Aw+&\frac{1}{2}Bw^2)' = A+Bw =0 \rightarrow w =\frac{-A}{B}
\\
\\
w_j &= -\frac{\sum_{n \in I_j}G_n}{\lambda + \sum_{n \in I_j}H_n}, j =1, \dots,T
\end{aligned}
\end{equation}
$$
- **Optimal Objective Function**
	- Knowing that $\overset{*}{w} = -\frac{A}{B}$:
$$
\arg\min_w A \overset{*}{w} + \frac{1}{2} B \overset{*}{w}^2 = -\frac{A^2}{2B}
$$
	- Then optimal value function becomes:
		$$
		\begin{equation}
		\begin{aligned}
		&\quad O(G,H) = \sum^T_{j=1}O_j
		\\
		\\
		O_j &= \text{per leaf objectives}
		\\
		\\
		O_j &= -\frac{1}{2}\frac{\left(\sum_{n \in I_j}G_n\right)^2}{\lambda + \sum_{n \in I_j}H_n} +\gamma T
		\end{aligned}
		\end{equation}
		$$
	- The Gain becomes:
$$
\large Gain_j=O_j -(O_{j^{Left}}-O_{j^{Right}})
$$
- **Split Rule Search**
	- **Split Candidates**:
	    - For each feature $m$ in the data $X \in \mathbb{R}^{N \times M}$:
	        - Sort the instances $n = 1, ..., N$ of the $m$-th feature.
	        - Generate unique sorted values $V_m \in \mathbb{R}^{N'}$.
	        - Generate all split rules:
        $$
        \left[x_{:,m}, \; \frac{\mathcal{V}_{m, n'} + \mathcal{V}_{m, n'+1}}{2}\right], \quad \text{for } n' = 1, ..., N' - 1
        $$

	- **Select the Split Rule**:
	    - Choose the split rule that maximizes the **gain**:
    $$
    \arg \max \left[ \mathcal{O}_j - \left( \mathcal{O}_{j^{\text{(Left)}}} + \mathcal{O}_{j^{\text{(Right)}}} \right) \right]
    $$
	    - **Split Regions**:
        $$
        I_j^{\text{(Left)}} = \{ n \mid x_{n,m} \leq \frac{\mathcal{V}_{m,n'} + \mathcal{V}_{m,n'+1}}{2} \}, \quad I_j^{\text{(Right)}} = \{ n \mid x_{n,m} > \frac{\mathcal{V}_{m,n'} + \mathcal{V}_{m,n'+1}}{2} \}
        $$
- **Gain Calculation**
	- The gain measures the improvement in the objective function after splitting:
$$
\text{Gain}_j := \frac{1}{2} \left[
\underbrace{\frac{\left( \sum_{n \in I_j^{\text{(Left)}}} G_n \right)^2}{\lambda + \sum_{n \in I_j^{\text{(Left)}}} H_n}}_{\text{Objective of left child}}
+
\underbrace{\frac{\left( \sum_{n \in I_j^{\text{(Right)}}} G_n \right)^2}{\lambda + \sum_{n \in I_j^{\text{(Right)}}} H_n}}_{\text{Objective of right child}}
-
\underbrace{\frac{\left( \sum_{n \in I_j} G_n \right)^2}{\lambda + \sum_{n \in I_j} H_n}}_{\text{Objective of parent}}
\right] - \gamma
$$
- **Stopping Criterion**
	- If the **gain** after splitting is negative, do not split further:
$$
\left[
\frac{\left( \sum_{n \in I_j^{\text{(Left)}}} G_n \right)^2}{\lambda + \sum_{n \in I_j^{\text{(Left)}}} H_n}
+
\frac{\left( \sum_{n \in I_j^{\text{(Right)}}} G_n \right)^2}{\lambda + \sum_{n \in I_j^{\text{(Right)}}} H_n}
-
\frac{\left( \sum_{n \in I_j} G_n \right)^2}{\lambda + \sum_{n \in I_j} H_n}
\right] \leq 2 \gamma
$$
	- **$\gamma$**: Controls the minimum split gain.
## Advantages:
- Handles both regression and classification tasks.
- Work out of the box, no need for data preprocessing
- Work well with categorical features
- Ability to work with arbitrary loss functions
- Very low-bias, yet relatively low-variance
- Very fast algorithm $O (kMNlog(T))$
- XGBoost platform won numerous data science competitions
- Off-the-shelf tool for tabular data
	- Provides excellent accuracy for structured/tabular data.