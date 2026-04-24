#ArtificialIntelligence  
## Definition:
- **What is Action Planning?**  
	- Action planning in AI is the process of determining a sequence of actions that transforms a given initial state into a desired goal state using a declarative problem specification and a general-purpose planning algorithm.  
	- Action planning is not:  
		- Problem solving by search, where one imperatively defines a state space and implements a bespoke search program.  
		- Program synthesis, which generates reusable programs from specifications; action planning focuses on solving a single problem instance with straightforward action compositions.  
		- Scheduling, where all jobs, time intervals, and resources are predefined; in action planning, the planner must both identify the necessary actions and determine their correct ordering.  
	- Of course, action planning interacts with search algorithms, program synthesis techniques, and scheduling methods in many applications.
- A planning problem is specified by four components: a set of states, a set of actions (each with preconditions and effects), an initial state, and a goal condition to satisfy.  
- With these foundational concepts in place, we now explore the STRIPS representation, which formalizes actions via logical preconditions and effects to support efficient plan generation.  
## [[STRIPS]]
- A classical action formalism where each operator is defined by a set of logical preconditions and positive/negative effects over a closed‐world state representation.  
- Actions are instantiated by grounding parameters, and applying an action updates the state by adding its positive effects and removing its negative effects when all preconditions hold.  
- Simplified into DATALOG‐STRIPS (no function terms) and Propositional STRIPS (no variables) for efficient search, and extended in PDDL to support richer constructs like conditional effects and durative actions.  
## Algorithms:
- **Planning as a Transition System**  
	- Planning problems can be viewed as searching for goal nodes in a transition system—a graph where each node is a state (an assignment of fluents) and each labeled edge is an action that changes those fluents.  
	- Because the full state graph can be astronomically large (e.g., $2^{50}\approx10^{15}$ states for 50 Boolean fluents), planners build the transition system on the fly and explore only states reachable from the initial state or relevant to the goal.  
- **Progression Planning (Forward Search)**  
	- Progression planning constructs a plan by starting at the initial state and applying actions until the goal is reached.  
	- Process:  
		1. Initialize the plan $\Delta$ to the empty sequence $\langle\rangle$ and set the current state $S$ to the initial state $I$.  
		2. If $S$ satisfies the goal ($G \subseteq S$), return $\Delta$.  
		3. Otherwise, select an applicable action $o$ whose preconditions hold in $S$, compute the successor state $S' = \mathrm{App}(S, o)$, extend $\Delta$ by appending $o$, and recurse on $S'$.  
		4. Replace nondeterministic action choice with a search strategy (e.g., breadth-first, depth-first, or heuristic-guided) to ensure completeness and efficiency.  
		![[progression_planning.png]]
- **Regression Planning (Backward Search)**  
	- Regression planning works backward from the goal, identifying actions that can achieve current subgoals and computing the necessary preconditions as new subgoals.  
	- Process:  
		1. Initialize the plan $\Delta$ to $\langle\rangle$ and set the current subgoal set $S$ to the goal $G$.  
		2. If the initial state $I$ covers $S$ ($I \supseteq S$), return the reverse of $\Delta$.  
		3. Otherwise, choose an action $o$ whose positive effects intersect $S$ without conflicting negative effects, compute the regressed subgoals $S' = (S \setminus \mathrm{eff}^+(o)) \cup \mathrm{pre}(o)$, prepend $o$ to $\Delta$, and recurse on $S'$.  
		4. Use a systematic search strategy to avoid redundant regressions and ensure termination.  
		![[regression_planning.png]]
- **Other Types of Search**  
	- **Plan-Space Forward Search:** Explores the space of partial plan prefixes, adding actions to satisfy unmet preconditions while maintaining established causal links.  
	- **Plan-Space Backward Search:** Explores partial plan suffixes, inserting actions to achieve remaining goals and backtracking when conflicts arise.  
	- **Partial-Order Planning:** Constructs plans as partially ordered sets of actions, postponing ordering decisions until necessary, which maximizes concurrency and flexibility.  
## Computational Complexity
- We measure planning complexity to understand the inherent difficulty of deciding solvability and to guide the design of efficient algorithms for realistic problem sizes.
- **Plan existence problem (PLANEX):**  
	- Asks whether any plan exists that achieves the goal from the initial state.  
	- **Formal definition:**  
	    - Instance: $\Pi = \langle S, O, I, G\rangle$  
	    - Question: Does there exist a plan $\Delta$ such that $\mathrm{Res}(I,\Delta)\supseteq G$?
- **Bounded plan existence problem (PLANLEN):**  
	- Restricts PLANEX to plans of length at most $n$, reflecting practical limits on plan size.  
	- **Formal definition:**  
		- Instance: $\Pi = \langle S, O, I, G\rangle$ and positive integer $n$  
		- Question: Is there a plan $\Delta$ of length $\le n$ with $\mathrm{Res}(I,\Delta)\supseteq G$?
- From a practical perspective, we also care about:  
	- **PLANGEN:** actually generating a plan that solves $\Pi$.  
	- **PLANLENGEN:** generating a plan of length $\le n$.  
	- **PLANOPT:** producing an optimal (shortest) plan.  
	- Each of these is at least as hard as the corresponding decision problem.
- **Complexity analysis examples:**  
	- **STRIPS with first-order terms:**  
	    - Here the state space is infinite because function symbols can encode unbounded structures (e.g., tape cells of a Turing machine).  
	    - PLANEX becomes equivalent to the Halting problem, so PLANEX is undecidable.  
	  - **Propositional STRIPS:**  
		- All fluents and operators are grounded, yielding a finite (though potentially very large) state graph.  
	    - PLANEX is PSPACE-complete (we can guess and simulate actions in polynomial space; hardness via reduction from Turing-machine acceptance).  
	    - PLANLEN is likewise PSPACE-complete under the same arguments.
- **Restrictions on plan length:**  
	- If we limit plans to be polynomially bounded in the task size, PLANEX and PLANLEN drop to NP-complete.  
	- **Membership:** guess a plan of polynomial length and verify in polynomial time.  
	- **Hardness:** reduction from SAT or generic NP-complete constructions.  
	- This motivates focusing on “short” plans and applying NP-complete problem-solving techniques when appropriate.  
## Current Approaches
- **Planning as Satisfiability (SAT):**  
	- Encode the planning task into a series of propositional formulas for increasing plan lengths and invoke a SAT solver to find a satisfying assignment, effectively performing iterative deepening on plan length.  
- **Answer Set Programming (ASP) Planning:**  
	- Translate planning problems into logic programs whose stable models correspond to valid plans, leveraging powerful ASP solvers to handle non-determinism and complex constraints.  
- **Symbolic Planning with BDDs:**  
	- Represent sets of states symbolically using Binary Decision Diagrams to explore large or non-deterministic transition systems compactly and to generate multiple plans simultaneously.  
- **Heuristic Forward-Search Planning:**  
	- Use automatically derived heuristic estimators to guide a forward search from the initial state toward the goal, trading off optimality for efficiency in large domains (e.g., Logistics).  
- **Deriving Heuristics via Relaxation:**  
    - Simplify the planning problem (e.g., ignore negative effects) to compute a relaxed-plan length $h^+(s)$, which serves as an admissible heuristic estimating distance-to-goal.  
    - Example (Logistics): allowing “load” and “drive” to have only positive effects inflates the state space but makes the relaxed plan solvable by ignoring delete effects.  
- **Current Research Trends:**  
	- Designing and analyzing more informative heuristics and pruning techniques to reduce search effort.  
	- Developing novel search paradigms that balance completeness, optimality, and scalability.  
	- Extending planning formalisms and algorithms for:  
	    - Temporal and durative actions  
	    - Non-deterministic and probabilistic effects  
	    - Partial observability  
	    - Multi-agent coordination  
	- Integrating planning with learning methods to improve domain modeling and cost estimation.  
	- Advancing plan reasoning tasks such as failure diagnosis, moral reasoning, and plan explanation.  
