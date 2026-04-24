#ArtificialIntelligence  
## Definition:
- Building on the general [[Planning]] framework, STRIPS provides a concrete action representation that separates preconditions and effects to drive efficient plan generation.  
- STRIPS (Stanford Research Institute Problem Solver) is a formalism in which actions are described by logical preconditions and effects over a first-order vocabulary, enabling a planner to derive a sequence of actions that achieves the goal from the initial state.
## Formalism:
- STRIPS uses a [[First Order Predicate Logic|first-order]] signature $S$ of predicate and function symbols; the set $\Sigma_S$ comprises all ground atoms (facts or fluents).  
- With a variable set $V$, $\Sigma_{S,V}$ denotes atoms that may include variables.  
- A STRIPS state $S$ is a subset of $\Sigma_S$ under the Closed World Assumption: atoms listed are true, all others false.  
- A planning task is a 4-tuple $\Pi = \langle S, O, I, G\rangle$:  
	- $S$: signature of atoms  
	- $O$: set of operators (action schemas)  
	- $I \subseteq \Sigma_S$: initial state  
	- $G \subseteq \Sigma_S$: goal conditions  
- An operator $o = \langle \text{para}, \text{pre}, \text{eff}\rangle$ consists of:  
	- $\text{para}\subseteq V$: parameter variables  
	- $\text{pre}\subseteq \Sigma_{S,V}$: preconditions  
	- $\text{eff}\subseteq \Sigma_{S,V}\cup \lnot\Sigma_{S,V}$: effects (positive and negative literals)  
	- Every variable in pre and eff appears in para.  
- Applying an instantiated action $o$ to state $S$:  
  $$
    \mathrm{App}(S,o) = 
    \begin{cases}
      S \cup \mathrm{eff}^+(o)\setminus \mathrm{eff}^-(o)
        &\text{if } \mathrm{pre}(o)\subseteq S \text{ and consistent}\\
      \text{undefined}
        &\text{otherwise}
    \end{cases}
  $$  
- A plan $\Delta$ is a sequence $\langle o_1, o_2, \dots, o_n\rangle$; its execution on $S$ yields $\mathrm{Res}(S,\Delta)$, defined recursively by applying each action in turn.
## Example:
- **Atoms**:  
	- `at(O, L)`, `in(O, V)`, `airconn(L1, L2)`, `street(L1, L2)`, `plane(V)`, `truck(V)`  
- **Action: LOAD**  
	- Parameters: $(O, V, L)$  
	- Precondition: `at(O, L)`, `at(V, L)`, `truck(V)`  
	- Effects: `¬at(O, L)`, `in(O, V)`  
- **Action: DRIVE**  
	- Parameters: $(V, L1, L2)$  
	- Precondition: `at(V, L1)`, `truck(V)`, `street(L1, L2)`  
	- Effects: `¬at(V, L1)`, `at(V, L2)`  
- **Domain Constants**:  
	- `v1`, `s`, `t` with `truck(v1)` and `street(s, t)`  
- **Instance**:  
	- Initial state $I$: `at(p1, c)`, `at(p2, s)`, `at(t1, c)`, `at(t2, c)`, `street(c, s)`, `street(s, c)`  
- Goal $G$: `at(p1, s)`, `at(p2, c)`  
- Solution $\Delta$:  
	1. `load(p1, t1, c)`  
	2. `drive(t1, c, s)`  
	3. `unload(p1, t1, s)`  
	4. `load(p2, t1, s)`  
	5. `drive(t1, s, c)`  
	6. `unload(p2, t1, c)`
## Simplifications on STRIPS:
- To keep planning tractable, we introduce two common restrictions:  
- **DATALOG-STRIPS**  
	- Disallows function terms (only constant symbols remain), avoiding infinitely many ground atoms.  
- **Propositional STRIPS**  
	- Further removes variables from operator schemas, yielding purely propositional actions. 
- Modern planners typically use propositional STRIPS for search efficiency, while domain authors model in DATALOG-STRIPS.
## Beyond STRIPS:
- Real applications demand richer expressiveness; these extensions culminate in PDDL.  
- **General logical preconditions:** 
	- Allow arbitrary Boolean formulas and quantifiers rather than just conjunctions of atoms.  
- **Conditional effects:** 
	- Trigger effects only when extra conditions hold (e.g., pressing the accelerator yields different outcomes based on selected gear).  
- **Multi-valued state variables:** 
	- Replace Boolean fluents with variables that can take on multiple discrete values.  
- **Numerical resources:** 
	- Resources (fuel, time) become trackable quantities, usable in preconditions and modified by effects.  
- **Durative actions:** 
	- Span intervals and may overlap, supporting concurrent execution.  
- **Axioms/Constraints:** 
	- Introduce derived predicates and state invariants to capture domain rules without bloating action descriptions.
- **PDDL (Planning Domain Definition Language)** arose to standardize these extensions for the international planning competitions (IPC).  
	- Since 1998, PDDL has evolved (now at version 3.1) to include most classical and many advanced features.  
	- Example (Logistics domain snippet):  
    ```lisp
    (define (domain logistics)
      (:types truck airplane - vehicle
              package vehicle - physobj
              airport location - place
              city place physobj - object)
      (:predicates (in-city ?loc - place ?city - city)
                   (at ?obj - physobj ?loc - place)
                   (in ?pkg - package ?veh - vehicle))
      (:action LOAD-TRUCK
        :parameters (?pkg - package ?truck - truck ?loc - place)
        :precondition (and (at ?truck ?loc) (at ?pkg ?loc))
        :effect (and (not (at ?pkg ?loc)) (in ?pkg ?truck)))
      …)
    ```
