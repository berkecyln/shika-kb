#ReinforcementLearning
## Definition
- The **Multi-Armed Bandit (MAB)** problem is a foundational problem in [[Reinforcement Learning]] that models the trade-off between **exploration** (trying new actions to gather information) and **exploitation** (choosing the best-known action for maximum reward).
## Standard Problem:
- The agent has multiple actions (arms) it can choose from, each with an unknown and possibly different reward distribution.
- The goal is to maximize cumulative rewards by learning which action (arm) gives the best payoff over repeated trials.
	- Maximize cumulative reward = minimize total regret
- Unlike in a full [[Markov Decision Problem|Markov Decision Process (MDP)]], there is no concept of states or transitions between states. 
	- The problem is stateless, with only a single decision step for each action.
### Process
- A multi-armed bandit is a tuple $\langle A,p\rangle$
	- $A \rightarrow$ finite set of actions (arms)
	- $p(r|a)=Pr(R_t=r|A_t=a) \rightarrow$ unknown probability distribution over rewards
- In each step $t$, the agent:
	- The agent selects an action $A_t$
	- The environment then generates reward $R_t$
- The agent aims to maximize cumulative reward by using action selection strategies such as:
	- [[Epsilon-Greedy]]: 
		- Chooses the best-known arm with probability $1 - \epsilon$ and a random arm with probability $\epsilon$.
	- [[Softmax]]:
		- Assigns probabilities to each arm based on their estimated values, favoring higher-value arms while still allowing exploration.
	- [[Upper Confidence Bound (UCB)]]:
		- Selects arms based on both their estimated reward and a confidence bonus, which encourages exploration of less-tested arms.
## Contextual Bandits:
- In contextual bandits, the agent observes a context (or state) before selecting an action (arm).
- The goal is to maximize cumulative rewards by learning the best action for each context, using the context information to improve decisions.
	- Maximize cumulative reward ≡minimize total regret
- Unlike in standard multi-armed bandits, contextual bandits include a notion of context (or state) for each decision but lack state transitions, making it a simplified form of a [[Markov Decision Problem|Markov Decision Process (MDP)]] without full temporal dependencies.
	- The problem is semi-stateless, with each context providing additional information for each decision.
-  ==Note:== If actions are allowed to affect the next state as well as the immediate reward, then we have the full reinforcement learning problem
### Process
- A contextual bandit is a tuple $\langle A,pS,pR\rangle$
	- $A \rightarrow$ finite set of actions (arms)
	- $pS(a) = Pr(S_T=s) \rightarrow$ is unknown distribution over states (or contexts)
	- $pR(r | s, a) = Pr(R_t = r | S_t = s, A_t = a) \rightarrow$ unknown probability distribution over rewards for each context-action pair
- In each step $t$, the agent:
	- Observes a context $S_t$
	- Selects an action $A_t$ based on the context
	- The environment generates a reward $R_t$ based on the context-action pair $(S_t, A_t)$
- The agent aims to maximize cumulative reward by choosing the best action for each context, using action selection strategies such as:
	- [[Epsilon-Greedy]]:
		- Chooses the best-known arm for the given context with probability $1 - \epsilon$ and a random arm with probability $\epsilon$.
	- [[Softmax]]:
		- Assigns probabilities to each arm for the given context based on their estimated values, favoring higher-value actions while still allowing exploration.
	- [[Upper Confidence Bound (UCB)]]
		- Selects arms based on both their estimated reward and a confidence bonus within each context, encouraging exploration of less-tested actions in each context.
