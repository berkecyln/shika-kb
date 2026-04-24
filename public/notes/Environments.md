#ArtificialIntelligence 
## Definition
- The environment in AI refers to the external context or space in which an [[Agents]] interacts. 
- It includes everything in the agent's surroundings that can affect or be affected by the agent's actions. 
- The environment gives signals that the agent's sensors detect and where the agent's actuators take action.
## Properties
- **Observability**:
	- **Fully Observable**: 
		- Every aspect relevant to the agent's decision-making is available to it.
	- **Partially Observable**: 
		- Some information is missing or only partially available to the agent.
- **Determinism**:
	- **Deterministic**: 
		- The next state of the environment is completely determined by the current state and the action executed by the agent.
	- **Stochastic**: 
		- There is some randomness involved, meaning the next state cannot be completely predicted.
- **Episodic vs. Sequential**:
	- **Episodic**: 
		- The agent's experience is divided into atomic "episodes", where each episode consists of the agent perceiving and then performing a single action.
	- **Sequential**: 
		- The current decision could affect all future decisions.
		- The environment is not reset after each action.
- **Static vs. Dynamic**:
	- **Static**: 
		- The environment does not change while the agent is working.
	- **Dynamic**: 
		- The environment can change while the agent is working.
		- Possibly affecting the outcome.
- **Discrete vs. Continuous**:
	- **Discrete**: 
		- There are a finite number of distinct states and actions.
	- **Continuous**: 
		- The number of possible states or actions is uncountably infinite.
- **Known vs. Unknown**:
	- **Known**: 
		- The outcomes of all actions are given.
	- **Unknown**: 
		- The agent must learn how its actions affect the environment.
- ==**NOTE:**== Real world is partially observable, stochastic, sequential, dynamic, continuous, multi-agent.
### Example of Environments:
![[env_examples.png]]
### Importance in Agent Design
- Understanding the nature of the environment is critical in designing an effective agent. 
- Different types of agents are better suited for different types of environments.
- For example:
	- A simple reflex agent might perform adequately in a static, fully observable environment
	- More sophisticated agent (like a utility-based agent) might be needed in a complex, dynamic, and partially observable environment. 
- The environment's characteristics directly impact the agent's ability to perceive, learn, and act effectively.