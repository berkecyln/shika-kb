#ReinforcementLearning 
## Defintion:
- One of the [[Reinforcement Learning]] algorithm in [[Function Approximation#Off-Policy Function Approximation]].
- It extends the [[Q-Learning]] and NFQ.
- It uses deep [[Neural Networks]] while approximating Q functions.
- **Improvements Over Standard Q-Learning**:
    - Can handle **large state-action spaces** due to the use of deep neural networks.
    - The **experience replay** and **target network** improve the stability of Q-learning.
    - Successfully learns from **raw pixel inputs** in environments like Atari games.
## Properties:
- Replaces Q-tables with [[Neural Networks]]: $Q(s, a; \theta) \approx Q^*(s, a)$ where $\theta$ are the weights.
- **Experience Replay**:
    - Stores past transitions$(s, a, r, s')$ in a **replay buffer** D.
    - Randomly samples mini-batches for training to break correlations and stabilize learning.
- **Target Network**:
	- There are two identical network exist to prevent oscillations in target.
	- The target network parameters are fixed.
    - Helps stabilize Q-value updates.
    - Compute Q-learning targets w.r.t. old, fixed parameters $\textbf{w}^-$
    $$ r + \gamma \arg \max_{a'} Q(s',a',\textbf{w}^-)   $$
	- Optimize MSE between Q-network and Q-learning targets:
	$$L(\textbf{w})) = E_{s,a,r,s' \sim D}\left[(r+\max_a' Q(s',a',\textbf{w}^-)-Q(s,a,\textbf{w}))^2\right]$$
	- Periodically update fixed parameters $\textbf{w}^- \gets \textbf{w}$:
		- Hard Update: update target network every N steps
		- Slow Update: slowly update weights of target network every step by: 
			- $\textbf{w}^- \gets (1- \tau)\textbf{w}^- + \tau\textbf{w}$
## Algorithm:
- Initialize replay memory D to capacity N
- Initialize action-value function q with random weights.
- for episode  i = 1, ...,M do
	-  for iteration  t = 1, ..., T do
		- Select action  $a_t \ \epsilon$-greedily 
		- Store transition $(s_t,a_t,s_{t+1},r_{t})$ in D
		- Sample minibatch of transitions $(s_j,a_j,r_{j},s_{j+1})$ from D
		   $$
		   y_j =
		   \begin{cases} 
		   r_j & \text{if } s_j \text{ is terminal,} \\
		   r_j + \gamma \max_{a'} \underbrace{Q(s_{j+1}, a', \textbf{w}^-)}_\text{Fixed Q network} & \text{else}
		   \end{cases}
		   $$
		- Update parameters of Q according to:
			$$\nabla \textbf{w}_i L_i(\textbf{w}_i) = E_{s,a,r,s' \sim D}\left[(y_j-Q(s,a,\textbf{w}_i)) \nabla \textbf{w}_i Q(s,a,\textbf{w}_i) \right]$$
		- Update target network
	   - end for
   - end for
### Challenges:
-  **Overestimation Bias**:
    - DQN suffers from the **deadly triad** (off-policy learning, function approximation, bootstrapping).
    - **Double DQN** was introduced to address overestimation by decoupling action selection and value estimation.
- **Hyperparameter Sensitivity**:
    - Performance depends on carefully tuning parameters like learning rate, replay buffer size, and exploration strategy.
- **Sample Inefficiency**:
    - Training requires large amounts of data and computational resources.