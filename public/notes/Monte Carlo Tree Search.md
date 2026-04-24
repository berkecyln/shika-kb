#ReinforcementLearning
## Definition:
- Monte Carlo Tree Search (MCTS) is a [[Reinforcement Learning]] algorithm.
- It was proposed by Kocsis and Szepesvari in 2006 to improve decision-making, particularly for complex games like computer Go.
- It incrementally builds a search tree containing visited states and actions by simulating episodes starting from the current state using a model.
- **Key Difference**: 
	- Unlike traditional search methods such as [[Game Tree Search#MinMax Search]], which search symmetrically, MCTS explores the search tree **asymmetrically**, focusing on promising regions.
- **Two Policies**:
	- **Tree Policy**: 
		- Model Based part
		- Used during **selection** and **expansion** to explore within the tree 
		- e.g., [[Upper Confidence Bound (UCB)|UCB]] or [[Epsilon-Greedy]]
	- **Rollout Policy**: 
		- Model free part
		- Used during **simulation** for out-of-tree exploration, typically **random**.
- [[Monte Carlo Control]] is applied to the simulated experience to iteratively improve value estimates.
- MCTS became a key component of **AlphaGo (2016)**
## Process:
- MCTS consists of four main steps: **Selection**, **Expansion**, **Simulation**, and **Backup**.
 ![[Attachments/mcts_process.png]]
### Selection
- **Goal**: 
	- Starting from the root of the search tree, traverse the tree to a leaf node using the **tree policy**.
	- At each step, we select an action that balances exploration (less-visited actions) and exploitation (actions with higher value estimates).
- **Visit Count**:
  $$
  N(s, a) = \sum_{i=1}^n 1(s, a, i)
  $$
	- $N(s, a)$: Total number of times action $a$ has been taken in state $s$.
	- $1(s, a, i)$: Indicator function that equals 1 if action $a$ was taken in state $s$ during the $i$-th simulation else 0.
- **Tree Policy Example**: 
	- Adaptation of **Upper Confidence Bound (UCB)** for tree search:
  $$
  A_t = \arg\max_a Q(s, a) + c \sqrt{\frac{\log N(s)}{N(s, a)}}
  $$
	- $Q(s, a)$: Current action-value estimate for action $a$ in state $s$.
	- $N(s)$: Total number of times state $s$ has been visited.
	- $N(s, a)$: Number of times action $a$ has been taken in state $s$.
	- $c$: Exploration constant that balances exploration and exploitation.
- The UCB term ensures that actions with higher values $Q(s, a)$ are selected more often.
- Less-visited actions (low $N(s, a)$) get an exploration bonus to encourage further exploration.
### Expansion
- **Goal**: 
	- When a new leaf node $s_L^i$ (a state not yet in the tree) is reached during selection, expand the tree by adding this state as a **child node**.
- This step allows the search tree to grow progressively, adding new states as the agent explores the environment.
### Simulation
- **Goal**: 
	- From the new leaf node $s_L^i$, simulate an entire episode (trajectory) using the rollout policy.
- The rollout policy is typically **random**, meaning actions are selected randomly without relying on the search tree.
- The [[Monte Carlo Prediction]] is used to calculate value of new node.
- Rollouts provide an approximate value of the newly expanded node $s_L^i$ without needing an exact value function or full knowledge of the environment.
### Backup
- **Goal**: 
	- Use the value obtained from the rollout $V(s_L^i)$ to update the action-value estimates $Q(s, a)$ for all nodes(not simulation nodes) (state-action pairs) visited during selection.
- **Backup Equation**:
  $$
  Q(s, a) = \frac{1}{N(s, a)} \sum_{i=1}^n 1(s, a, i) V(s_L^i)
  $$
	- $Q(s, a)$: Updated action-value estimate for action $a$ in state $s$.
	- $N(s, a)$: Number of times action $a$ has been taken in state $s$.
	- $V(s_L^i)$: Monte Carlo value of the leaf node $s_L^i$ obtained from the simulation.
	- $1(s, a, i)$: Indicator function marking whether the node was visited.
- The new value $Q(s, a)$ is computed as the **average return** of all rollouts that passed through $(s, a)$.
- This iterative update ensures that action-values improve over time as more simulations are performed.
- **Assumption**: For simplicity, it is assumed that rewards are received **only at terminal states**, so the rollout value $V(s_L^i)$ is the cumulative reward obtained at the end of the simulated episode.
## Why MCTS Is Powerful
- **Efficient Exploration**: 
	- MCTS focuses on promising parts of the search space by balancing exploration and exploitation.
- **Incremental Tree Building**: 
	- It grows the search tree asymmetrically, avoiding unnecessary exploration of unimportant branches.
- **Combines Model-Based and Model-Free Learning**: 
	- Model-based: Uses the model to expand and simulate the search tree.
	- Model-free: Uses Monte Carlo rollouts to approximate values.
- **Scalable to Complex Environments**: 
	- It does not require a full search of the state space, making it ideal for games like Go and other large decision problems.

