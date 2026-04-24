#ReinforcementLearning 
## Definition
- One of the ways to define a [[Reinforcement Learning#Policy $( pi)$|policy]] for a [[Reinforcement Learning]] model.
- Actions are chosen with probabilities proportional to their estimated values, allowing a mix of exploration and exploitation.
- Actions are not chosen equally like in the $\epsilon-\text{greedy}$
- Modeled by Boltzmann distribution over the Q-values
## Process
- **Formula**:
  $$
  \large
  softmax(x)_i = \frac{\exp(\frac{Q(a)}{\tau})}{\sum_{i =1}^k \exp(\frac{Q(i)}{\tau}) }
  $$
	 - where:
		- $Q(s, a)$: Estimated value of action $a$ in state  $s$.
			- Comes from [[Reinforcement Learning#Value Function|value function]] calculation.
		- $\tau$ (temperature): Controls exploration.
		    - **High $\tau$** (more exploration): Actions have similar probabilities.
		    - **Low $\tau$** (more exploitation): Focuses on the highest-value action.
- ==Note:==
	- During implementation to make softmax more stable we generally decrement maximum value in the array from current value in array (for more [information](https://jaykmody.com/blog/stable-softmax/))
	```Python
	x = (mab.bandit_est_q_values / tau) - np.max(mab.bandit_est_q_values / tau)
	```
## Advantages & Disadvantages:
- **Advantages**:
	- Balances exploration and exploitation smoothly.
	- Ensures all actions have some probability of being chosen.
- **Disadvantages**:
	- Choosing the right $\tau$ can be tricky.
	- Slightly more computationally intensive due to exponentials.