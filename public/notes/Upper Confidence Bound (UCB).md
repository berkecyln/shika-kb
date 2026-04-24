#ReinforcementLearning 
## Definition
- One of the ways to define a [[Reinforcement Learning#Policy $( pi)$|policy]] for a [[Reinforcement Learning]] model.
- Practical application of the **Optimism in the Face of Uncertainty (OFU)** principle
- UCB selects actions based on both the estimated value of the action and an additional **confidence bonus** that encourages the agent to explore less-tested actions. 
- Actions that are less explored receive a higher bonus, making them more likely to be selected.
## Process
$$
a_t = \arg \max_a \left[ Q(a) + c \sqrt{\frac{\ln t}{N(a)}} \right]
$$

where:
- $Q(a)$ is the current estimated reward for action $a$
	- Comes from [[Reinforcement Learning#Value Function|value function]]
- $N_t(a)$ is the number of times action $a$ has been chosen at step t
	- When this is increase model give less change to select that action.
- $t$ is the current time step
- $c$ controls the degree of optimism (higher values encourage more exploration)
## Advantages & Disadvantages
- **Advantages**:
    - Automatically balances exploration and exploitation based on how much each action has been tried.
    - Helps reduce regret by exploring promising actions that haven’t been fully tested yet.
    - Efficient in environments where exploration is important but excessive random exploration can lead to high regret.
- **Disadvantages**:
    - Requires tuning the parameter $c$, which affects the balance between exploration and exploitation.
    - May not perform as well in environments with high variability in rewards, where confidence estimates become less reliable.