#DeepLearning 
## Definition:
- Momentum is an optimization technique used to accelerate [[Gradient Descent]] by adding a fraction of the previous update vector to the current update. 
- It helps to solve [[Gradient Descent#Ill-Conditioning|Ill-Conditioning]] problem
- It helps the optimization process move faster along dimensions with consistent gradients, effectively smoothing out oscillations in steep, narrow valleys of the cost function.
## Process:
- Momentum modifies the gradient descent update rule by adding $\beta$ hyperparameter to equation.
   $$
   x_{k+1} =  \alpha \nabla f(x_k) + \beta(x_k-x_{k+1})=x_k - \alpha\sum^k_{i=0}\beta^{k-i}g_i    
$$
- where:
	- $x_k$ is the current parameter value at iteration $k$
	- $x_{k+1}$ is the next parameter value after applying the update
	- $x_k - x_{k+1} = v^k \rightarrow$ velocity at step k
	- $\alpha$ is the learning rate
	- $\nabla f(x_k) = g_k$ represents the gradient of the cost function
	- $\beta$ is the momentum coefficient.
		- Mostly chosen range from 0.5 to 0.99, with 0.9 being a typical choice.
		- Higher values increase the influence of past gradients, which can lead to faster convergence but also potential overshooting if too high.
![[gradient_descent_momentum.png]]
- **Contraction Rate of Gradient Descent with Momentum:**
  $$
  \| x_{k+1} - x^* \| \leq \left( \frac{\sqrt{\kappa(Q)} - 1}{\sqrt{\kappa(Q)} + 1} \right) \| x_k - x^* \|
  $$
	- Square root of the condition number more accurately represents the adjusted contraction rate due to momentum’s acceleration effect.
## Benefits:
- **Faster Convergence**: 
	- By adding the accumulated velocity, momentum can help speed up convergence, especially in challenging regions of the cost function.
- **Overcomes Small Local Minima**: 
	- Momentum can help escape shallow local minima by adding the effect of previous updates, allowing it to maintain direction even if the current gradient is small.
![[gradient_descent_momentum_graph.png]]
## Example Pseudocode
```pseudo
Require: Cost function f, learning rate α > 0, momentum coefficient β ∈ (0, 1)
Ensure: Parameters x converge to a local minimum of f
    1: Initialize x and set initial velocity v = 0
    2: while abs(∇f(x)) not close to 0 do
    3:      x_next = β * (x - x_prev ) + α * ∇f(x)  
    4: end while
    5: return x
```