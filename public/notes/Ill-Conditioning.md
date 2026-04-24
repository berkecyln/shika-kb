#DeepLearning 
## Definition: 
- Ill-conditioning in [[Gradient Descent]] happens when the cost function has narrow, steep valleys, causing gradients to oscillate and slow down convergence. 
- This occurs when the **Hessian matrix** has very large and very small eigenvalues, making the optimization path inefficient.
- Ill-conditioning causes the typical but undesired zig-zag behavior
- Condition number issues are the biggest problem for gradient methods in practice
![[ill_conditioning.png]]
#### Positive Definite Matrix:
- An  $n \times n$ matrix $M$ is called positive definite if the scalar $z^T M z$ is greater than zero for all non-zero $n \times 1$ vectors $z$. 
- We write $M \succ 0$ to denote that $M$ is positive definite.
- A matrix is positive definite if all its eigenvalues are positive, meaning it represents a convex function without flat regions or negative curvature.
- Positive definiteness is desired in optimization, as it implies that the function is convex, which simplifies convergence to a global minimum.
#### Condition Number:
- The condition number $\kappa(Q)$ of a matrix $Q$ with largest eigenvalue $\lambda_{\text{max}}$ and smallest eigenvalue $\lambda_{\text{min}}$ is defined as $\kappa(Q) = \frac{\lambda_{\text{max}}}{\lambda_{\text{min}}}$ 
- Matrices with large condition numbers are called ill-conditioned.
- ==Important:==
	- Ill-conditioning happens when the matrix is positive definite but has a large condition number, which disrupts efficient optimization.
- **Contraction Rate of Gradient Descent:**
  $$
  \| x_{k+1} - x^* \| \leq \left( \frac{\kappa(Q) - 1}{\kappa(Q) + 1} \right) \| x_k - x^* \|,
  $$
	- This rate shows how quickly the distance between the current point $x_k$ and the optimal point $x^*$ reduces with each iteration.
	- The term $\left( \frac{\kappa(Q) - 1}{\kappa(Q) + 1} \right)$ indicates that:
		- If the condition number $\kappa(Q)$ increases, the contraction rate slows down
			- When $\kappa(Q)$ is large, fraction approach 1, meaning convergence becomes very slow.
		- If the condition number $\kappa(Q)$ decreases, the contraction rate speed up
			- When $\kappa(Q)$ is low, fraction approach 0, meaning convergence becomes very fast.
## Solutions
- **[[Momentum]]**:
	- Speeds up convergence by smoothing out oscillations, especially in steep, narrow valleys of the cost function.
- **[[PreConditioning]]**:
	- Adjusts the parameter space to make the cost landscape more circular, improving the condition number and speeding up convergence.
	- Normalizes scaling in each direction, reducing issues caused by steep, narrow valleys. 
	- Adam, RMSProp and AdaGrad use different methods of preconditioning