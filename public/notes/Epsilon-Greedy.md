#ReinforcementLearning 
## Definition
- One of the simplest ways to define a [[Reinforcement Learning#Policy $( pi)$|policy]] for a [[Reinforcement Learning]] model.
- It is a action selection strategy which try to balance between exploration and exploitation.
- The agent chooses a random action with probability $\epsilon$ (exploration) and chooses the action with the highest estimated value with probability $1-\epsilon$ (exploitation).
- It can be used with decay schedule.
## Process (without decay schedule)
- **Exploration** $\epsilon$: 
	- The agent selects a random action, allowing it to discover potentially better actions it hasn't tried as often.
- **Exploitation** $1-\epsilon$: 
	- The agent chooses the action that currently has the highest value, according to its current estimates.
- Example implementation:
```Python
# Initialize action probabilities equally respect to epsilon and number of actions
# This means that each action has a baseline epsilon / mab.num_actions chance of being selected.
# By doing this we ensure that each action has a chance to be selected (exploration)
action_probabilities = np.full(mab.num_actions, epsilon / mab.num_actions)
# action_probabilities = [epsilon / mab.num_actions,...,epsilon / mab.num_actions]

# Find best action to exploit
best_action = np.argmax(mab.bandit_est_q_values)
# Give extra probability to best action to exploit
# Lets say best action is index i and action_probabilities[i] = A

action_probabilities[best_action] += 1 - epsilon
# action_probabilities = [epsilon / mab.num_actions,...,A + (1 - epsilon),...,epsilon / mab.num_actions]

return action_probabilities
```
## Process (with decay schedule)
- A decay schedule in $\epsilon-\text{greedy}$  allows the agent to explore more at the beginning and gradually reduce exploration over time, focusing more on exploiting the best-known actions as it learns.
- Several [[Learning Rate Schedules#Standard Learning Rate Schedules|learning rate schedules]] can be used (e.g. Linear, Exponential, Step)
- Example decay schedule:
	$$
	\epsilon_{t+1} = (1-\frac{t}{T})\times \epsilon_{init}
	$$
	- t is current round
	- T is the maximum considered number of rounds
- Example Implementation(uses epsilon-greedy function introduced above):
```Python
# Calculate the decay
epsilon = epsilon_init * (1 - (current_step / max_steps))
# Send new epsilon to normal epsilon-greed algorithm
action_probabilities = epsilon_greedy(mab, epsilon)

return action_probabilities
```
## Advantages & Disadvantages
- **Advantages**:
	- Simple to implement
	- Balances exploration and exploitation
	- Flexible, several different decay schedule can be adapted
- **Disadvantages**:
	- Exploration is fully random, which can be inefficient in complex environments.
	- Choosing the right $\epsilon$ or decay schedule can be challenging.
	-  If $\epsilon$ is too high or too low, the agent may not find the best actions efficiently.