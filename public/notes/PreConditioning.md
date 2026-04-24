#DeepLearning 
## Definition:
 - Preconditioning modifies [[Gradient Descent]] by applying a preconditioning matrix to scale updates in each direction, making the cost function landscape more circular (isotropic). 
 - This adjustment improves the speed and stability (adjusts step sizes based on curvature) of convergence.
 - It helps to solve [[Gradient Descent#Ill-Conditioning]] problem
 - Popular optimizers like [[Learning Rate Schedules#Adaptive Learning Rate Schedules|Adagrad, RMSProp and Adam]] uses this method in their algorithms.
## Process:
- We will use a preconditioning matrix $D_k$ with $D_k \succ 0$ (positive definitive matrix) and symmetric
- We pre-multiply the gradient by $D_k$
$$
  x_{k+1} = x_k - \alpha D_k \nabla f(x_k)
$$
 
  - The method will keep reducing the cost function as long as $\alpha$ is kept small enough.
  ![[gradient_descent_preconditioning.png]]
## How to Choose $D_k$:
- **Best Preconditioner**: 
	- The inverse Hessian $D_k^{-1}$ perfectly adjusts for curvature.
		- Inverse Hessian -> makes condition number = Identity matrix = 1
		- Max eigenvalue = min eigenvalue -> landscape becomes well-conditioned
	- But it is usually too expensive to compute.
- **Practical Approximations**:
	- **Diagonal Preconditioner**: Uses only the diagonal of the Hessian, providing a simple approximation.
	- **Quasi-Newton Methods**: Approximates the Hessian with methods like **L-BFGS** for a balance between accuracy and efficiency.
![[gradient_descent_preconditionig_graph.png]]
## Benefits
- **Faster Convergence**: 
	- Preconditioning reduces the effect of high condition numbers, allowing gradient descent to move more efficiently in all directions.
- **Less Oscillation**: 
	- It smooths out oscillations in narrow valleys by scaling updates to match the curvature.
