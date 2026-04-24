#MachineLearning #DeepLearning 
## Definition:
- Gradient descent is an optimization algorithm which is commonly-used to train [[Machine Learning]] models and [[Neural Networks]]. 
- It trains the models by minimizing the [[Cost Function]] (also called the loss function) of a model by iteratively adjusting its parameters, such as weights and biases.
## Proces:
$$
x'_i=x_i - \alpha \frac{\partial f}{\partial x_i}
$$
- $x_i$ is the original parameter
	- $x'_i$ is the parameter that we apply gradient descent
	- In neural networks and machine learning this $(x_i,x'_i) = (w,w') \text{ or } (b,b')$
	- $\frac{\partial f}{\partial x_i}$ is derivative of loss function respect to parameter $x$
	- In neural networks and machine learning this $\frac{\partial f}{\partial x_i} = \frac{\partial J(w)}{\partial w} \text{ or } \frac{\partial J(b)}{\partial b}$
	- if $\frac{\partial f}{\partial x_i} > 0$ x will decrease
	- if $\frac{\partial f}{\partial x_i} < 0$ x will increase
	![[gradient_descent.png]]
- $\alpha > 0 \rightarrow$ is a learning rate 
	- The learning rate controls the step size, balancing speed and stability of convergence.
	- $\alpha$ is a hyperparameter and it should me tuned based on one of the [[Learning Rate Schedules]]
	- ![[learning_rate.png]]
## Types:
### Batch Gradient Descent:
- **Definition:**
	- Uses the entire dataset to calculate the gradient at each step, which can be computationally expensive but gives a precise direction.
```Psuedo
	Require: mathematical function f, learning rate α > 0
	Ensure: returned vector is close to a local minimum of f
    1: choose an initial point x
    2: while abs(∇f(x)) not close to 0 do
    3:     x <- x - α * ∇f(x)
    4: end while
    5: return x

```
### Stochastic Gradient Descent (SGD):
- **Definition:**
	- Uses only one data point per update, making it faster but noisier, which can help escape local minima.
	- Since it add little noise it has a little bit regularization effect over data
```
	Require: mathematical function f, learning rate α > 0, dataset D
	Ensure: returned vector is close to a local minimum of f
	    1: choose an initial point x
	    2: while abs(∇f(x)) not close to 0 do
	    3:     randomly select a data point xi from D
	    4:     x <- x - α * ∇f(xi)
	    5: end while
	    6: return x
	
```
### [[Stochastic Gradient Descent (SGD)|Mini-Batch Gradient Descent]]:
- **Definition:**
	- Uses small batches of data at each step, balancing efficiency and stability.
	- Smaller batch sizes more tend to add noise to the data.
		- They have are regularizing effect (not much like side effect).
	- Mini batches shuffled every time we iterate:
		- At the beginning of each epoch, **shuffle the entire dataset**.
		- Split the shuffled dataset into mini-batches of the specified size.
		- Perform gradient updates on each mini-batch sequentially, using the shuffled order.
	- By doing this we prevent being affected by bias comes from data
```
	Require: mathematical function f, learning rate α > 0, dataset D, batch size b
	Ensure: returned vector is close to a local minimum of f
		1: choose an initial point x
		2: while abs(∇f(x)) not close to 0 do
		3:     randomly select a mini-batch B of size b from D
		4:     x <- x - α * ∇f(B)
		5: end while
		6: return x

```
## Problems:
- **[[Ill-Conditioning]]**:
	- Occurs when the cost function’s landscape has steep, narrow valleys, causing slow and unstable convergence in gradient descent due to large variations in curvature along different directions.