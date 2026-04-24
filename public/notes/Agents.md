#ArtificialIntelligence 
## Definition
- Agent is an entity that perceives its [[Environments]] through sensors and acts upon that environment using actuators. 
	- Actuators are what an AI agent uses to affect the world.
- There is two main agents: omniscient and rational agents.
	- Omniscient agents knows the actual outcome of all actions before performing them which is impossible in real world.
	- Rational agents have limited information so they chooses the best expected action based on what it knows.
- The primary goal of an agent is to perform actions that maximize its chances of success, based on its design and objectives.  
- To achieve this, agents must solve problems by deciding which actions to take in various situations, a process known as problem solving.
## Problem Solving in Agents
- AI agents solve problems by searching through possible actions.
    - **Classical Search Methods**:
        - [[Uninformed Search]]: Search without using problem-specific knowledge.
        - [[Heuristic Search]]: Search using problem-specific heuristics to speed up finding solutions.
    - **[[Constraint Satisfaction Problems (CSPs)]]**:
        - Special kind of problem-solving: search for **variable assignments** satisfying constraints.
        - Usually solved with [[Backtracking Search]] and related methods.
    - **[[Local Search]]**:
        - A different approach where the agent searches **in the space of complete states**.
        - No need to remember paths; focus only on **improving current state**.
        - Suitable for large search spaces and optimization problems.
        - Examples: Hill Climbing, Simulated Annealing, Genetic Algorithms.
	- **[[Game Tree Search]]**:
        - Search in environments with multiple agents holding opposing goals.
        - Builds a **game tree** of possible moves for each player.
        - Core algorithms:
            - **Minimax**: Evaluate terminal states and back-up values, choosing moves that maximize your minimum gain.
            - **Alpha–Beta Pruning**: Eliminate branches that won’t affect the final decision, vastly reducing search effort.
        - Applications: Chess, Go, Checkers, general two-player zero-sum games.
## Types
### Simple reflex agents:
- **Definition**: 
	- Simple reflex agents select actions on the basis of the current percept, ignoring the rest of the percept history. 
		- **Percept**: Is the input the agent receives from its environment at a single moment in time.
		- direct use of perceptions is often not possible due to large space required to store them.
	- They are the simplest kind of agent.
	- Not model-based
- **Key Properties**:
    - Respond directly to percepts(inputs).
    - Typically implement condition-action rules (if-then rules).
    - Do not have an internal model of the world, they react to stimuli.
    - Limited in capability due to lack of memory or history of percepts.
	![[Attachments/simple-reflex-agents.png|400]]
- **Algorithm**:
```
functionSIMPLE-REFLEX-AGENT(percept) returns an action
	persistent: rules, a set of condition–action rules
	state <- INTERPRET-INPUT(percept 
	rule <- RULE-MATCH(state,rules)
	action <-rule.ACTION
	return action
```
## Model-based reflex agents:
- **Definition**: 
	- These agents maintain some kind of internal state that depends on the percept history and thereby reflects some of the unobserved aspects of the current state.
	- Model-based.
- **Key Properties**:
    - Have an internal model of the world.
    - Use history to determine action, adding memory to their decision process.
    - Respond to changes in the environment that aren't immediately perceivable.
    - More flexible and capable than simple reflex agents.
    ![[model_based_reflex_agents.png|400]]
- **Algorithm:**
```
function MODEL-BASED-REFLEX-AGENT(percept) returns action
	presistent: state, the agent's current conception of the world state
				model, descrip. of how next state depends on current state and action
				rules, a set of condition-action rules
				action, the most recent action, initially none
```
## Goal-based agents:
- **Definition**: 
	-  **They also known as problem solving agents**
	- Goal-based agents expand upon the capabilities of the model-based agents by having a goal information. 
	- Goals describe desirable situations, allowing the agent to choose among multiple possibilities, selecting the one which reaches a goal state.
	- Model-based.
	- Generally they require:
		- Fully observable, Deterministic, Static Environment
		- Discrete state
		- Single agent setting
- **Key Properties**:
    - Utilize goal information to make decisions.
    - Consider future actions and the outcomes they might yield.
	    - Usually, there are several possible actions that can be taken in a given situation.
	    - In those cases we use utility function which results to Utility based agents.
    - More flexible than reflex agents as they can adapt their actions to achieve specific goals.
    - Require a predictive model of the environment's dynamics.
    ![[goal_based_agents.png|400]]
- **Simple Algorithm:**
```
function PROBLEM-SOLVING-AGENT(percept) reurns an action
	persistent: seq, an action sequance, initially empty
				state, some description of the current world state
				goal, a goal, initially null
				problem, a problem formulation
	state <- UODATE-STATE(state, percept)
	if seq empty then
		goal <- FORMULATE-GOAL(state)
		problem <- FORMULATE-PROBLEM(state, goal)
		seq <- SEARCH(problem)
		if seq = failure then return null action
	action <- FIRST(seq)
	seq <- REST(seq)
	return action
```
### Utility-based agents:
- **Definition**: 
	- Utility-based agents go a step further than goal-based agents by not just pursuing goals but also considering "how good" the different states are. 
	- They use a utility function to measure the desirability of a state or a sequence of states.
		- A utility function is a way to measure preferences.
	- Model-based.
- **Key Properties**:
    - Have a utility function that measures how desirable a particular state is.
    - Not only strive to achieve goals but also to maximize overall utility.
    - Can make trade-offs between conflicting goals.
    - Best suited for situations where there are competing goals or goals with different levels of desirability.
    ![[Attachments/utility-based-agents.png|400]]
### Learning Agents:
- **Definition**:
    - Learning Agents are AI entities that continuously improve their performance based on experience.
    - They adapt their behavior or knowledge over time in response to the environment and feedback.
    - Mostly model-free but there some model-based implementations.
- **Key Properties**:
    - Learning agents evolve by learning from their experiences and feedback.
	    - As they gain more experience, make more informed and effective decisions.
    - They use feedback mechanisms to evaluate and refine their actions.
    - Capable of adjusting to changes in the environment
	    - This makes them suitable for dynamic, complex and uncertain environments.
- **Component Structure**:
	- **Learning Element**: Responsible for updating the agent’s strategies or knowledge.
		- This can be a [[Reinforcement Learning]] algorithm
	- **Performance Element**: Executes actions based on learned information and current strategy.
	- **Critic**: Assesses actions and provides feedback, which is crucial for the learning process.
	- **Problem Generator**: Suggests or explores new actions that may provide new learning opportunities.
    ![[Attachments/learning-agents.png]]