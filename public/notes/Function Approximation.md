#ReinforcementLearning 
## Definition:
- Function approximation in [[Reinforcement Learning]] is used to represent **value functions** $(V(s), Q(s,a))$, **models**, or **policies** in a more compact and generalizable way, especially for environments with large or infinite state-action spaces.
- We estimate $v_\pi(\odot)$ and $q_\pi(\odot)$ by function approximators $\hat{v}(\odot,w)$ and $\hat{q}(\odot,\odot,w)$ parameterized by weights w.
	- We update the weight via [[Gradient Descent]]
- Instead of storing values explicitly in a table, we approximate them using parameterized functions.
![[function_approximation.png]]
- **Why Function Approximation?**
	- Table-based methods are infeasible for large or continuous spaces.
	- Approximators allow inference for unseen states based on similarities to seen states.
	- Function approximation reduces memory and computational costs.
## Types:
- **Linear Combination of Features**:
	- Represent state $s$ as a **feature vector** $\mathbf{x}(s)$.
	- Value function approximation:
     $$
     \hat{v}(s, \mathbf{w}) = \mathbf{w}^\top \mathbf{x}(s) = \sum_{i=1}^d w^i x^i(s)
     $$
     - $\mathbf{w}$: Weight vector.
     - $\mathbf{x}(s)$: Feature vector.
     - For both gradient monte carlo and semi-gradient TD, convergence is guaranteed for linear functions.
 - **Non-Linear Approximators**
	- **[[Neural Networks]]**:
		- Non-linear approximators capable of handling complex relationships in high-dimensional spaces.
		- One of the most used function approximators
		- In the usage of non-linear functions convergence is not guaranteed and stable.
	- **[[Decision Trees]]**:
		- Tree-based models for value or policy approximation.
		- One of the most used function approximators
	- **Gaussian Processes**:
		- Probabilistic models to estimate uncertainty.
	-  **Nearest Neighbor Methods**:
		- Approximates values based on similarity to nearby states.
- **Coarse Coding**:
	- Feature representation where overlapping regions of the state space are used to represent states.
	- States that activate the same features share similar value function estimates.
	  - Coarse coding and tile coding help represent continuous state spaces using discrete features, enabling function approximation in RL.  
	- They are used to approximate value functions like V(s) or Q(s,a) when the state space is too large for tabular methods.  
	-  Instead of storing values for each state, they approximate a function using weighted feature activations.
- **Memory-Based Function Approximation**:
	- Memory-based methods simply store collected examples and their values in memory and retrieve samples in order to estimate the value for a query state
	- The simplest examples are the nearest neighbor method or the weighted average method over a subset of nearest neighbors
	- Similarity between states can be defined by a kernel $k(s,s′)$
	- The value of a query state then is:
			$$
			\hat{v}(s,D) = \sum_{s' \in D} k(s,s')g(s')
			$$
		- where $g(s′)$ is the stored value of $s′$
## Gradient Update:
$$
w_{t+1} = w_t + \alpha [v_\pi(S_t)-\hat{v}(S_t,w_t)]\nabla\hat{v}(S_t,w_t)
$$
- In the above formula there is a problem since in practice we don't know $v_\pi(S_t)$ since it is true value function -> if we did now we don't need to do this update at all.
- To estimate $v_\pi(S_t)$ we can use on and off policy methods:
### On-Policy Function Approximation:
- **Gradient Monte Carlo (MC):**
	- Weight update rule using **[[Monte Carlo Prediction]]**:
		$$
		\mathbf{w} \gets \mathbf{w} + \alpha [G_t - \hat{v}(s_t, \mathbf{w})] \nabla_\mathbf{w} \hat{v}(s_t, \mathbf{w})
		$$
	- $G_t$: Return from full trajectory.
	- Gradient updates minimize the Mean Squared Error (MSE) of the prediction.
- **Semi-Gradient on policy TD(0):**
	- Weight update rule using **bootstrapped [[TD Prediction]]**:
		$$
		\mathbf{w} \gets \mathbf{w} + \alpha \left[ R_{t+1} + \gamma \hat{v}(s_{t+1}, \mathbf{w}) - \hat{v}(s_t, \mathbf{w}) \right] \nabla_\mathbf{w} \hat{v}(s_t, \mathbf{w})
		$$
	- The gradient is taken with respect to the prediction, but the target (TD target) is treated as constant during the update.
	- Thats why it is called semi gradient since we do not take the gradient of $\hat{v}(s_{t+1}, \mathbf{w})$ since we don't know the next state (in pytorch use .detach() to exclude this from backprop)
- **Least-Squares TD (LSTD)**:
	- A **batch method** that solves for the weights $\mathbf{w}$ in a **closed-form** by minimizing the least-squares Bellman error i.e it directly calculates A and b:
	$$
	\mathbf{A} \mathbf{w} = \mathbf{b} \rightarrow \mathbf{w}_{TD} = A^{-1}b
	$$
	- $\mathbf{A} = \mathbb{E}[\mathbf{x}_t (\mathbf{x}_t - \gamma \mathbf{x}_{t+1})^\top]$: Describes transition dynamics and feature interactions.
	- $\mathbf{b} = \mathbb{E}[R_{t+1} \mathbf{x}_t]$: Describes rewards weighted by features.
	$$
	\begin{aligned}
		\hat{A}_t &= \sum^{t-1}_{k=0}x_k(x_k-\gamma x_{k+1})^T+\epsilon \mathbf{I}
		\\
		\hat{b}_t &= \sum^{t-1}_{k=0}R_{k+1}x_k
	\end{aligned}
	$$

	- **Advantages**:
		- Sample-efficient: Uses all data at once.
		- No learning rate ($\alpha$) to tune.
		- Stable and provides a guaranteed solution for linear function approximation.
	- **Limitations**:
		- Computationally expensive due to matrix inversion ($\mathcal{O}(d^2)$).
		- Not suitable for online learning.
-  The on policy control with function approximation for semi gradient SARSA becomes:
$$
\mathbf{w} \gets \mathbf{w} + \alpha \left[ R_{t+1} + \gamma \hat{q}(s_{t+1},a_{t+1}, \mathbf{w}) - \hat{q}(s_t, a_t,\mathbf{w}) \right] \nabla_\mathbf{w} \hat{q}(s_t, a_t,\mathbf{w})
$$
- **Episodic Semi-gradient SARSA for estimating $\hat{q} \approx q$**:
``` psuedo
Input: a differentiable action-value function parameterization q̂ : S × A × ℝ^d → ℝ
Algorithm parameters: step size α > 0, small ϵ > 0
Initialize value-function weights w ∈ ℝ^d arbitrarily (e.g., w = 0)

Loop for each episode:
    S, A ← initial state and action of episode (e.g., ϵ-greedy)
    
    Loop for each step of episode:
        Take action A, observe R, S'
        If S' is terminal:
            w ← w + α [R − q̂(S, A, w)] ∇q̂(S, A, w)
            Go to next episode
        Choose A' as a function of q̂(S', ⋅, w) (e.g., ϵ-greedy)
        w ← w + α [R + γq̂(S', A', w) − q̂(S, A, w)] ∇q̂(S, A, w)
        S ← S'
        A ← A'

```
### Off-Policy Function Approximation:
- Off-policy methods estimate value functions for a target policy while learning from behavior policy data.
- We call the (optimal) policy to be learned the target policy $\pi$ and the policy used to generate behaviour the behaviour policy $b$
- **Semi-Gradient off-policy TD(0):**
	- Weight update rule using **bootstrapped [[TD Prediction]]** with [[Off-Policy Learning#Importance Sampling|importance sampling]]:

	$$
	\begin{aligned}
	\rho_t = \frac{\pi(A_t\mid S_t)}{b(A_t\mid S_t)}\quad\quad \quad&
	\\
	\\
	\mathbf{w} \gets \mathbf{w} + \alpha\times \rho_t\times \left[ R_{t+1} + \gamma \hat{v}(s_{t+1}, w) - \hat{v}(s_t, \mathbf{w}) \right]& \nabla_\mathbf{w} \hat{v}(s_t, \mathbf{w})
	\\
	
	\end{aligned}
	$$

	- The gradient is taken with respect to the prediction, but the target (TD target) is treated as constant during the update.
	- Thats why it is called semi gradient since we do not take the gradient of $\hat{v}(s_{t+1}, \mathbf{w})$ since we don't know the next state (in pytorch use .detach() to exclude this from backprop)
- NFQ and DQN are considered **off-policy function approximation methods** because they learn Q-values from a dataset of past experiences rather than directly from the current policy’s actions.
- **Neural Fitted-Q Iteration (NFQ)**:
	- Model free off-policy RL algorithm that works on continuous state and discrete action spaces.
	- One of the first algorithms that combine RL and DL
	- It use [[Q-Learning|Q function]] and it is represented by [[Multi-Layer Perceptrons (MLPs)]]
	- Predecessor of [[Deep Q-Networks (DQN)]]
	- **Algoritm:**
		- for iteration  i = 1, ..., N do
			- Sample trajectory with $\epsilon$-greedy exploration and add to memory $D$.  
			- Initialize network weights randomly.  
			- Generate pattern set $P = \{(x_j, y_j) \,|\, j = 1, \ldots, |D|\}$, where:
		
		   $$
		   x_j = (s_j, a_j)  \quad \text{ and } \quad y_j =
		   \begin{cases} 
		   r_j & \text{if } s_j \text{ is terminal,} \\
		   r_j + \gamma \max_{a'} \underbrace{Q(s_{j+1}, a', w_i)}_\text{represented by MLP} & \text{else}
		   \end{cases}
		   $$
			- for iteration  k = 1, ..., K do
				- Fit weights $w_i$ by minimizing the loss function:
		   $$L(w_i) = \frac{1}{|D|} \sum_{j=1}^{|D|} \left( y_j - Q(x_j, w_i) \right)^2$$
			   - end for
		   - end for
- **[[Deep Q-Networks (DQN)]]:**
	- Deep Q-Networks (DQN) is uses a neural network to approximate the Q-function, combined with techniques like experience replay and target networks, to achieve stable and efficient learning in complex, high-dimensional environments.so
- Semi-Gradient off-policy TD(0), NFQ, and DQN suffer from **The Deadly Triad**:
    - The combination of **Function Approximation**, **Bootstrapping**, and **Off-policy Learning**, which can lead to instability and divergence during training.
    - This situation can be shown with **Baird's Counterexample**, a classic scenario that demonstrates divergence due to the interaction of these three components.
	![[braids_counterexample.png]]
