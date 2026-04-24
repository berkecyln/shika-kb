#ReinforcementLearning

## Definition
- TD Prediction is a estimate method in [[Temporal Difference Learning]] used to estimate the **state value function** $V(s)$ for a given policy $\pi$. 
- It predicts the expected future cumulative reward from a state $s$, using an update rule that combines **bootstrapping** (estimating future values using current estimates) and **sampling** (using observed rewards).
- **Objective**
	- To estimate the state value function:
	$$
V_\pi(s) = \mathbb{E}_\pi \left[ \sum_{t=0}^\infty \gamma^t R_{t+1} \middle| S_0 = s \right]
$$
	- This represents the expected cumulative reward starting from state $s$, following policy $\pi$.

## TD Prediction Update Rule ($TD(0)$)
- The update rule for TD Prediction is:
$$
V(S_t) \leftarrow V(S_t) + \alpha \left[ R_{t+1} + \gamma V(S_{t+1}) - V(S_t) \right]
$$

- Where:
	- **$V(S_t) \rightarrow$** Current estimate of the **state value function** for state $S_t$.
	- **$R_{t+1} \rightarrow$** **Reward** received after taking action in state $S_t$ and transitioning to the next state $S_{t+1}$.
	- **$\gamma \rightarrow$** The **discount factor**, range between $0 \leq \gamma \leq 1$.
		- Measure of how much the agent values future rewards compared to immediate rewards.
		- $\gamma = 0$: Agent only considers immediate rewards.
		- $\gamma = 1$: Agent considers all future rewards equally.
	- **$V(S_{t+1}) \rightarrow$**: Current estimate of the **state value function** for the next state $S_{t+1}$.
		- Used to bootstrap (i.e., approximate) the value of $S_t$ based on the value of $S_{t+1}$.
	- **$R_{t+1} + \gamma V(S_{t+1}) \rightarrow$** The **target** value for the update (TD Target)
	- $\delta_t = R_{t+1}+\gamma V(S_{t+1})- V(S_t) \rightarrow$ **TD error**. ^635175
		- Measures the difference between the current value estimate ($V(S_t)$) and the more accurate estimate ($R_{t+1} + \gamma V(S_{t+1})$).
## Process:
- The agent observes:
	- Current state $S_t$,
	- Takes an action $A_t$,
	- Receives a reward $R_{t+1}$, and
	- Transitions to the next state $S_{t+1}$.
- It updates value estimate for $S_t$ using the observed reward $R_{t+1}$ and the estimated value $V(S_{t+1})$.
- Updates are incremental and refined as the agent interacts with the environment.
- **Tabular $TD(0)$ for estimating $v_\pi$**
``` psuedo
Input: the policy π to be evaluated  
Algorithm parameter: step size α∈(0,1]  
Initialize V(s)V(s), for all s∈S+, arbitrarily except that V(terminal) = 0

Loop for each episode:  
	Initialize S  
	Loop for each step of episode:  
		A ← π (action given by π for S)  
		Take action A, observe R,S′ 
		V(S)←V(S) + α[R + γV(S′) − V(S)]
		S ← S′
	until S is terminal
```
