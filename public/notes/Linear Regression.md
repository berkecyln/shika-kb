#MachineLearning 
## Definition:
- Is a [[Machine Learning]] algorithm more specifically it is a [[Supervised Machine Learning]] algorithm.
- Learns from the labeled datasets and maps the data points to the most optimized linear functions that can be used for prediction on new datasets.
- Linear regression can be used estimating  the strength of the correlation  however this correlation does not allow causal interoperation 
- **Formal Definition:**
	- Given a  dataset of N instances each instance consisting of:
		- A feature vector $x_i \in R^D$ are D-dimensional vectors $\forall i \in \{1,\dots,N\}$ 
		- Target is $y_i \in R$ one-dimensional $\forall i \in \{1,\dots,N\}$ 
	- Objective: 
		- Find a prediction model $\hat{y}:= f: R^D \times W \rightarrow R$ that estimates $y$ by minimizing a loss $J: R \times R \rightarrow R_+$ 
		$$J(w)={\arg \min}_{w \in W} \sum_{i =1}^{N}L(y_i,f(x_i;w))$$
		- In here:
			- $\hat{y} = f(x_i;w)$ and $f(x_i;w) = w_0 + w_1x_{i,1}+ \dots +w_Dx_{i,D} =w_0 + w^Tx_i$
				- $w_0$ is fixed offset called bias
				- $w$ is weight or parameter vector
			- As a cost junction $J(w)$ we use [[Cost Function#Mean Squared Error (MSE)]]) 
			- Residual Error:
				- $\epsilon_i = y_i - f(x_i;w)$
				- square of epsilon $(\epsilon_i^2)$ gives us $L(y_i,f(x_i;w))$ which is the MSE or L2 loss
## Properties:
- Nonlinear functions can be represented with a linear function if we use basis functions.
	- Basis functions transform the original features into a higher-dimensional space, effectively adding or modifying features to enable linear models to capture complex, nonlinear relationships.
	- $f(x_i,w) = w_0 + \sum_{j = 1}^Mw_j\phi(x_i)_j$
		- $f(x_i,w)$ is still a linear function of weights (parameters $w_i$)
		- $f(x_i,w)$ is a nonlinear function of the input dimensions (variables $x_i$ ) 
	- $\phi(x_i)_j$ is the basis function
- The weights $w$ can be derived via different method:
	- Determining the weights analytically
		- We are making 3 assumptions :
			- A1: The expected value of the residual errors $(\epsilon)$ is zero: $\forall i:E(\epsilon_i)=0$ 
			- A2: The residual errors are uncorrelated and share same variance: $\forall i:Var(\epsilon_i)=0$ 
			- A3: The residual errors follow a normal (gaussian) distribution: $\epsilon_i \sim N(0,\sigma^2)$ 
		- We can reach w if these assumptions are satisfied via $x = (X^TX)^{-1}X^Ty$
			- But calculating inverse of a function $((X^TX)^{-1})$ is very costly for high dimensions.
	- Guessing the entries of w and try to improve them iteratively.
		- Use [[Gradient Descent]] when calculating $(X^TX)^{-1}$  is costly.
## Summary:
Linear regression is a supervised machine learning algorithm that learns a linear relationship between input features and a target by minimizing a cost function, typically Mean Squared Error, using either analytical or iterative methods. While linear models inherently capture only linear relationships, basis functions allow linear regression to approximate nonlinear relationships by transforming features into higher dimensions.