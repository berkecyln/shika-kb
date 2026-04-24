
#DeepLearning 
==Important:== Its actually called mini-batch but in lecture it named as SGD so we will use it like that.
In this note I will solely base on batch size range from 1 < k < m.
## Definition:
- A type of [[Gradient Descent]] that updates model parameters using small, randomly selected batches of data (mini-batches), rather than the entire dataset or a single data point.
- Balances the computational efficiency of Stochastic Gradient Descent (SGD) with the stability of Batch Gradient Descent.
- **Motivation:** Why we divide data to mini-batches ? -> Diminishing Returns
	- We divide data into mini-batches because, due to diminishing returns, using all data points together does not significantly improve gradient accuracy. 
	- Mini-batches allow for efficient updates with similar accuracy, enabling faster convergence and better computational performance without sacrificing the quality of the gradient estimate, provided an optimal batch size is chosen.
- **How to choose batch size ?**
	- Pick the largest batch size that fits in memory, balance it with a suitable learning rate, and adjust for stability and performance.
	- Batch size interacts with learning rate $\alpha$:
		- Small batch sizes require lower learning rates
		- Larger batch sizes require higher learning rates
- **Why batch size interacts with learning rate $\alpha$ ?**
	- Batch size interacts with learning rate because it affects the noise level in gradient estimates.
	- Smaller batch sizes introduce more noise and variance into the gradient calculations, as each mini-batch provides only an approximation of the true gradient. 
	- This higher variance means smaller batches require **lower learning rates** to stabilize updates and avoid overshooting. 
	- In contrast, larger batch sizes yield more accurate gradient estimates with less noise, allowing for **higher learning rates** and faster convergence without risking instability.
	- But too high batch sizes can reduce model performance due to poorer generalization and computational inefficiency due to diminishing returns.
### Process (Standard):
- Start with random or specific initial values for parameters (weights and biases).
- Shuffle the data at the beginning of each epoch to ensure that mini-batches unbiased.
	- ==By doing this we prevent being affected by bias comes from data==
- Iterate over Mini-Batches:
	- Divide the dataset into mini-batches of size $m$.
	- For each mini-batch:
	     - Calculate the gradient of the cost function using only the data in the mini-batch.
	     - Adjust parameters using the mini-batch gradient:
        $$
        \theta \leftarrow \theta - \alpha \nabla_\theta J(\theta)_{\text{mini-batch}}
        $$
- This introduces a controlled amount of noise to help escape local minima and avoid saddle points.
- Repeat for multiple epochs until convergence.
#### Pseudo Code (Standard):
```pseudo
Require: Learning rate α, mini-batch size m
Initialize parameters θ
while not converged do
    Shuffle dataset D
    for each mini-batch B of size m in D do
        Compute gradient: ĝ ← ∇θ J(θ) on B
        Update parameters: θ ← θ - α * ĝ
    end for
end while
```

---
### Process (With Momentum):
- **Goal**: Make updates smoother by incorporating a “history” of past gradients
- It uses similar methodology that we explained here [[Momentum]]
- **Velocity Term ($v$)**: 
	- Exponentially decaying moving average of past gradients, which helps guide the updates.
- **Update Steps**:
	- Update the velocity:
     $$
     v \leftarrow \beta v - \nabla_\theta J(\theta)_{\text{mini-batch}}
     $$
	- where $\beta$ is the momentum factor, typically close to 1 (e.g., 0.9)
		- Control the influence of previous gradients
		- If $\beta$ is too high might cause additional zig-zagging
	- Update the parameters using the velocity:
     $$
     \theta \leftarrow \theta + v
     $$
- **Equivalent Form**: The momentum update is equivalent to:
   $$
   \theta_{k+1} = \theta_k - \alpha \sum_{i=0}^{k} \beta^{k-i} \hat{g}_i
   $$
	- where $\hat{g}_i$ represents the gradients over iterations
	- $\beta^{k-i}$ applies exponentially decaying weights to past gradients

- By keeping a history of gradients, momentum helps the optimizer move faster along direction:
![[mini_batch_gd_momnetum.png]]
#### Pseudo Code (With Momentum):
```pseudo
Require: Learning rate α, momentum β, mini-batch size m
Initialize parameters θ
Initialize velocity v ← 0
while not converged do
    Shuffle dataset D
    for each mini-batch B of size m in D do
        Compute gradient: ĝ ← ∇θ J(θ) on B
        Update velocity: v ← β * v - ĝ
        Update parameters: θ ← θ + v
    end for
end while
```

---
### Process (With Warm Restarts):
- Initialize parameters (weights and biases).
- Define a learning rate schedule with **warm restarts**
	- i.e. Learning rate periodically resets to a higher value.
- Shuffle the data and divide it into mini-batches at the beginning of each epoch. (prevent data bias)
- Iterate over Mini-Batches:
	- For each mini-batch within a cycle:
	     - Calculate the gradient of the cost function for the mini-batch.
	     - Adjust parameters using the current learning rate in the schedule:
	        $$
	        \theta \leftarrow \theta - \alpha(t) \nabla_\theta J(\theta)_{\text{mini-batch}}
	        $$
	        where $\alpha(t)$ follows a cyclical or warm restart schedule.
- After each cycle, reset the learning rate to its maximum starting value for the next cycle.
	- **only the learning rate** gets “reset” — **not** the model parameters.
- Warm restarts encourage the model to explore new areas in the loss landscape, potentially improving convergence.
#### Pseudo Code (With Warm Restarts):
```pseudo
Require: Learning rate schedule α(t), mini-batch size m
Initialize parameters θ
while not converged do
    Shuffle dataset D
    for each mini-batch B of size m in D do
        Compute gradient: ĝ ← ∇θ J(θ) on B
        Update parameters with scheduled α(t): θ ← θ - α(t) * ĝ
    end for
    Update α(t) according to warm restart schedule
end while
```
