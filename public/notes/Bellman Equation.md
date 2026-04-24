#ReinforcementLearning
## Definition:
- The Bellman Equation is a fundamental equation in [[Reinforcement Learning]] that provides a recursive way to calculate the [[Reinforcement Learning#Value Function]] for states or state-action pairs.
- The Bellman Equation breaks down the long-term cumulative reward into simpler, immediate components, allowing the agent to evaluate and optimize its actions over time.
- There are two types of Bellman equations, each corresponding to a different type of value function.
### Bellman Equation for $V_\pi$:
- **State value function**:  
$$
V_\pi(s) = E[G_t|S_t=s] = E_\pi \left[\sum_{k=0}^\infty (\gamma^k R_{t+k+1}|S_t=s)\right]
$$
- **Bellman equation for $V_\pi(s)$**:
$$
V_\pi(s) = E_\pi[G_t|S_t=s] = E_\pi [R_{t+1}+\gamma G_{t+1}|S_t=s]
$$

$$
V_\pi(s) = \sum_{a} \pi(a|s) \sum_{s', r} p(s', r | s, a) \left[ r + \gamma V_\pi(s') \right]
$$
- **Explanation of Terms**:
	- **$V_\pi(s)$**: The value of state $s$ under policy $\pi$, representing the expected cumulative reward from that state.
	- **$\pi(a | s)$**: The probability of taking action $a$ in state $s$ under policy $\pi$.
	- **$p(s', r | s, a)$**: The probability of moving to state $s'$ and receiving reward $r$ after taking action $a$ in state $s$.
	- **$r$**: The **immediate reward** for taking action $a$ in state $s$.
	- **$\gamma$**: The **discount factor**, which determines how much future rewards are valued relative to immediate rewards (with $0 \leq \gamma \leq 1$).
	- **$V_\pi(s')$**: The value of the next state $s'$, assuming the agent continues following policy $\pi$.
- **What It Means**:
	- The Bellman equation for $V_\pi(s)$ says that the value of a state $s$ is the **expected immediate reward** plus the **discounted value of the next state** $s'$, given that the agent follows policy $\pi$. 
	- This equation is recursive because $V_\pi(s)$ depends on $V_\pi(s')$, which in turn depends on future states.
### Bellman Equation for $Q_\pi$:
- **Action Value Function**:
$$
Q_\pi(s,a) = E[G_t|S_t=s,A_t=a] = E_\pi \left[\sum_{k=0}^\infty (\gamma^k R_{t+k+1}|S_t=s, A_t =a) \right]
$$
- **Bellman Equation for $Q(s,a)$**:
$$
Q_\pi​(s,a)=E_\pi[R_{t+1}​+\gamma G_{t+1}​|​S_t​=s,A_t​=a]
$$
$$
Q_\pi(s, a) = \sum_{s', r} p(s', r | s, a) \left[ r + \gamma \sum_{a'} \pi(a' | s') Q_\pi(s', a') \right]
$$
- **Explanation of Terms**:
	- **$Q_\pi(s, a)$**: The value of taking action $a$ in state $s$ and then following policy $\pi$.
	- **$p(s', r | s, a)$**: The probability of reaching state $s'$ and receiving reward $r$ after taking action $a$ in state $s$.
	- **$r$**: The **immediate reward** received after taking action $a$ in state $s$.
	- **$\gamma$**: The **discount factor**, indicating the importance of future rewards.
	- **$\pi(a' | s')$**: The probability of taking action $a'$ in the next state $s'$ under policy $\pi$.
	- **$Q_\pi(s', a')$**: The action value of the next state-action pair $(s', a')$, assuming the agent continues following policy $\pi$.
* **What It Means**:
	- The Bellman equation for $Q_\pi(s, a)$ states that the value of taking action $a$ in state $s$ is the **expected immediate reward** plus the **discounted action value of the next state** $s'$, where the agent follows policy $\pi$ afterward. 
	- Like the state value equation, this is recursive, as $Q_\pi(s, a)$ depends on the values of future actions and states.
## Bellman Optimality Equations:
- We consider a policy as optimal if the value (i.e. its expected return under the policy) in every state is at least as high as for any other policy:
- A policy $\pi^*$ is called optimal $\iff$ $V_{\pi^*}(s) \geq V_\pi(s)$ for all $\pi$
- The corresponding optimal value function is denoted by $V^*$
		- **Bellman Optimality Equation for the State Value Function $V^*(s)$**:
			$$
			V^*(s) = \max_a Q_\pi(s,a)
			$$$$
			V^*(s) = E_\pi[R_{t+1}​+\gamma G_{t+1}​|​S_t​=s,A_t​=a]
			$$$$
			V^*(s) = E_\pi[R_{t+1}​+\gamma V^*(S_{t+1})​|​S_t​=s,A_t​=a]
			$$$$
			V^*(s) = \max_{a \in A} \sum_{s', r} p(s', r | s, a) \left[ r + \gamma V^*(s') \right]
			$$
	- This equation shows that the optimal state value $V^∗(s)$ is the **expected immediate reward** plus the **discounted value of the best future state values**.
- **Bellman Optimality Equation for the Action Value Function $Q^*(s, a)$**:
		
		$$
		Q^*(s, a) = E \left[ R_{t+1} + \gamma G_{t+1} \mid S_t = s, A_t = a \right]
		$$
		$$
		Q^*(s, a) = E \left[ R_{t+1} + \gamma \max_{a'} Q^*(S_{t+1}, a') \mid S_t = s, A_t = a \right]
		$$
		$$
		Q^*(s, a) = \sum_{s', r} p(s', r \mid s, a) \left[ r + \gamma \max_{a'} Q^*(s', a') \right]
		$$

	- This equation shows that the optimal action value $Q^*(s, a)$ is the **expected immediate reward** plus the **discounted value of the best future actions**.
