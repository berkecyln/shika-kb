#ReinforcementLearning
## Definition:
- The **Markov Decision Process (MDP)** is a mathematical framework for modeling decision-making under uncertainty.
- [[Reinforcement Learning]] use MDP framework to model interaction between agent and environment.
## Framework:
- A finite Markov Decision Process (MDP) is a 4-tuple $\langle S,A,p,R \rangle$
	- $S \rightarrow$ Finite number of states.
	- $A \rightarrow$ Finite number of actions.
	- $p \text{ or } P(s′∣s,a)\rightarrow$ State transition function.
		- Defines the probability of moving to state $s′$ when agent takes action $a$ in state $s$
			- $P(s′∣s,a)=Pr(s_{t+1}​=s′∣s_t​=s,a_t​=a)$
		- It maps (state, reward) and(state, action) tuples between $[0,1]$
			- $p: S\times R\times S \times A \rightarrow [0,1]$ 
	- $R \rightarrow$ Finite set of scalar rewards.
		- Gives the expected immediate reward for taking action $a$ in state $s$
		- $R(s,a)=E[r_{t+1}​∣s_t​=s,a_t​=a]$
		- $R(s,a,s')=E[r_{t+1}​∣s_t​=s,a_t​=a,s_{t+1}=s']$
- A [[Reinforcement Learning#Policy $( pi)$|policy]] $(\pi)$ (potentially probabilistic) mapping from state space $(S)$ to action space $(A)$.
## Markov Property:
- States that the future is independent of the past, given the present state. 
- In other words, the next state and reward depends only on the current state and action, not on any previous states or actions. 
- Mathematically, this is expressed as:
$$
\large Pr(s_{t+1}​=s',r_{t+1}∣s_t​,a_t​,s_{t−1}​,a_{t−1}​,…,s_0​,a_0​)=Pr(s_{t+1​}=s',r_{t+1}∣s_t​,a_t​)
$$
### Example:
- **Question:**
	- Imagine a house cleaning robot. It can have three charge levels: high, low and none. At every point in time, the robot can decide to recharge or to explore unless it has no battery. When exploring, the charge level can reduce with probability ρ. Exploring is preferable to recharging, however it has to avoid running out of battery.
- **Solution:**
![[Attachments/mdp_representation_example.png]]
![[Attachments/mdp_trasation_graph.png]]