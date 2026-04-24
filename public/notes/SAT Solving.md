#ArtificialIntelligence 
## Definition
- **Sat Problem/Solving:**
	- The **SAT (Satisfiability)** problem is the problem of determining whether there exists an assignment of truth values to propositional variables such that a given Boolean formula evaluates to true.
	- So SAT solving is the process of determining whether a given Boolean formula is satisfiable and, if so, producing a satisfying assignment.
		- SAT solving typically assumes the input formula is in **Conjunctive Normal Form**
		- Example: $\phi = (A \lor \lnot B) \land (B \lor C)$
	- Formally: 
		- Given a formula $\phi$ in [[Propositional Logic]] (typically in Conjunctive Normal Form), is there a truth assignment $v: \text{Vars} \rightarrow \{\text{true}, \text{false}\}$ such that $v(\phi) = \text{true}$?
	- Intuitively: 
		- Can we make a complex Boolean expression true by choosing values for the variables? If yes, it is satisfiable.
- **NP / NP Hard / NP-Complete:**
	![[np-problems-diagram.png|400]]
	- **What is NP?**
		- NP = *Nondeterministic Polynomial time*.
		- A problem is in NP if, **given a solution**, we can **verify** it in polynomial time.
		- Think of a jigsaw puzzle: It's hard to solve, but easy to check once completed.
	- **What is NP-Hard?**
		- A problem is NP-Hard if **every problem in NP can be reduced to it** in polynomial time.
		- It might not be in NP itself—often **unverifiable** in polynomial time.
		- Example: Turing Halting Problem — we can't even check a solution in bounded time.
	- **What is NP-Complete?**
		- A problem is NP-Complete if:
			- It is in NP (solutions are verifiable efficiently)
			- It is NP-Hard (as hard as any problem in NP)
		- These are the **“hardest” problems in NP** — if any one of them is solved in polynomial time, all NP problems can be.
		- Example: **SAT**, **Vertex Cover**, **3-Coloring**
	- **SAT as NP-Complete:**
		- **SAT** was the first problem proven to be NP-complete (**Cook-Levin Theorem**).
		- It is in NP (check an assignment quickly) and NP-Hard (any NP problem can be transformed into SAT).
		- Solving SAT efficiently would imply **P = NP**, which is still an open question.
- Sat can be formulated as [[Constraint Satisfaction Problems (CSPs)]]
	- SAT can be seen as a special case of CSP:
		- **CSP Variables:** Propositional symbols (e.g., $a$, $b$, $c$)
		- **Domain of Values:** $\{ \text{True}, \text{False} \}$
		- **Constraints:** Encoded as clauses (disjunctions of literals) in CNF
		- **CNF Form:** The full formula is a conjunction of clauses, each clause is a disjunction of literals.
			- Example: $(a \lor \lnot b) \land (\lnot a \lor c)$
## Algorithms
#### Davis-Putnam-Logemann-Loveland (DPLL) Procedure:
- **Idea:**
	- Recursive backtracking search algorithm.
	- Tries to construct a model by choosing variable assignments.
	- Applies unit propagation and pure literal elimination to simplify the formula.
- **Properties:**
	- **Complete**: Will find a satisfying assignment if one exists, or prove unsatisfiability.
	- **Correct**: Only returns SAT when assignment satisfies all clauses.
	- **Terminates**: No infinite loops.
	- Builds a model incrementally.
	- May require exponential time in worst case (due to recursive splitting).
		- Heuristics (e.g., variable ordering) are crucial for practical performance.
	- Polynomial time for [Horn clauses](https://en.wikipedia.org/wiki/Horn_clause).
	- Does not learn from conflicts (no backjumping or clause learning).
	- Deep recursion may lead to stack overflows on large problems.
- **Algorithm:**
  ```pseudo
  function DPLL(clauses, assignment):
      clauses ← unit_propagate(clauses, assignment)
      if clauses contain empty clause:
          return false
      if all clauses are satisfied:
          return assignment
	literal ← choose_literal(clauses)
	// Try assigning the chosen literal to true and recurse
	// If that fails, try assigning the literal to false and recurse
	return DPLL(clauses ∧ literal, assignment ∪ {literal}) 
		or DPLL(clauses ∧ ¬literal, assignment ∪ {¬literal})
	```
- **Example:**
    - $\Delta = \{\{a, b,\lnot c\}, \{\lnot a, \lnot b\}, \{c\}, \{a, \lnot b\}\}$
    - Solution:
        - Unit propagate: From ${c} \rightarrow$  assign $c = \text{true}$
        - ${a, b, \lnot c}$ becomes ${a, b}$ since $\lnot c$ is false.
        - Simplified clauses: $\{a, b\}, \{\lnot a, \lnot b\}, \{a, \lnot b\}$
        - Split: Try $a = \text{true}$
            - ${a, b}$ satisfied
            - ${a, \lnot b}$ satisfied
            - ${\lnot a, \lnot b}$ becomes ${\lnot b}$
		- Unit propagate: $\lnot b \Rightarrow b = \text{false}$
		- All clauses satisfied → satisfiable
#### Conflict-Driven Clause Learning (CDCL):
- **Idea:**
    - Non-recursive algorithm using a trail of assignments.
    - Splits are implicit and marked in the trail with $\dagger$.
    - Applies unit propagation aggressively before making splits.
    - Upon encountering a conflict, analyzes the cause and **learns a new clause** to prevent the same mistake.
    - Backtracks **non-chronologically** to the decision level relevant to the conflict.
	    - It **jumps back** directly to the **highest level involved in the conflict**, skipping irrelevant levels.
- **Properties:**
    - Complete, correct, and guaranteed to terminate.
    - Builds models incrementally like DPLL.
    - Also requires heuristics for decision literals.
    - Learning and backjumping significantly improve efficiency.
    - Scales better than DPLL for large industrial SAT instances.
- **Algorithm:**
    ```pseudo
	# Main CDCL loop
	trail ← []                       # empty assignment stack
	while true:
	    # 1. Unit-propagation
	    repeat
	        if a unit clause U exists in Δ:
	            assign its literal
	            push literal^reason onto trail
	            if an empty clause appears:
	                conflict_clause ← that clause
	                goto CONFLICT
	        else:
	            break
	
	    # 2. All variables set?
	    if every variable has a value:
	        return SAT
	
	    # 3. Decision (splitting)
	    pick an unassigned variable v
	    choose a truth value t
	    push (v = t)^† onto trail
	    continue
	# ----------------------------------------------------
	CONFLICT:
	    learned ← Analyze(conflict_clause)   # First-UIP clause
	
	    if learned is empty:
	        return UNSAT                     # contradiction at level 0
	
	    add learned to Δ                     # clause learning
	
	    if learned contains ≥ 2 literals from current level:
	        pop one literal from trail       # stay in level, keep resolving
	        goto CONFLICT
	    else:
	        backjump_level ← highest level of the other literals in learned
	        undo trail to that level
	        push the single literal of learned^learned onto trail   # unit
	        continue
	# ----------------------------------------------------
	Analyze(C):
	    # resolves until one literal of current level remains
	    while number_of_literals_from_current_level(C) > 1:
	        p ← last literal on trail that is in C
	        R ← reason(p)                    # clause that implied p
	        C ← resolve(C, R, p)             # remove p, merge the rest
	    return C
    ```
- **Example:**
	$$\Delta = \{
	\underbrace{\{a, b\}}_{C1},\ 
	\underbrace{\{\lnot a, c\}}_{C2},\ 
	\underbrace{\{\lnot d, e\}}_{C3},\ 
	\underbrace{\{\lnot e, e'\}}_{C4},\ 
	\underbrace{\{\lnot e, \lnot e'\}}_{C5},\ 
	\underbrace{\{\lnot f, d, \lnot a, g\}}_{C6},\ 
	\underbrace{\{\lnot g, h\}}_{C7},\ 
	\underbrace{\{\lnot f, i\}}_{C8},\ 
	\underbrace{\{\lnot g, \lnot i\}}_{C9},\ 
	\underbrace{\{\lnot e\}}_{C10}
	\}$$
	- Solution:
		- Unit propagate: $\lnot e$ from $C10$ 
			- $\text{Trail} =[\lnot e^{C10}]$
			- $C3$ -> $\{\lnot d,F\}$ (basically $C3$ depends on $\lnot d$ so it is unit)
			- $C4$ -> satisfied
			- $C5$ -> satisfied
			- $C10$ -> satisfied
		- Unit propagate: $\lnot d$ from $C3$ 
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3}]$
			- $C3$ -> satisfied
			- $C6$ -> $\{\lnot f, F, \lnot a, g\}$
		- Split $a^\dagger$ decide $a =\text{true}$
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger]$
			- $C1$ -> $\{b\}$
			- $C2$ -> $\{F,c\}$ (basically $C2$ depends on $c$ so it is unit)
			- $C6$ -> $\{\lnot f, F, F, g\}$
		- Unit propagate: $b$ from $C1$
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}]$
			-  $C1$ -> satisfied
		- Unit propagate: $\lnot c$ from $C2$
			-  $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}]$
			- $C2$ -> satisfied
		- Split $f^\dagger$ decide $f =\text{true}$
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}, f^\dagger]$
			- $C6$ -> $\{F, F, F, g\}$ (basically $C6$ depends on $g$ so it is unit)
			- $C8$ -> $\{F, i\}$ (basically $C8$ depends on $i$ so it is unit)
		- Unit propagate: $g$ from $C6$
			-  $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}, f^\dagger g^{C6}]$
			- $C6$ -> satisfied
			- $C7$ -> $\{F,h\}$
			- $C9$ -> $\{F,\lnot i\}$
		- Unit propagate: $h$ from $C7$
			-  $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}, f^\dagger, g^{C6},h^{C7}]$
			- $C7$ -> satisfied
		- Unit propagate: $\lnot i$ from $C9$
			-  $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}, f^\dagger, g^{C6},h^{C7}, \lnot i^{C9}]$
			- $C9$ -> satisfied
			- Conflict detected -> $C8 = \{\lnot f, i\} = \{F,F\}$ is False
		- Resolve C8
			- Reason of conflict: $C9 = \{\lnot g, \lnot i\}$
			- Conflict:  $C8 = \{\lnot f, i\}$
			- Apply Resolution: $\Large \frac{\{\lnot f, i\} \ \{\lnot g, \lnot i\}}{\{\lnot f, \lnot g\}}$
			- Add this new clause to $\Delta$ as $C11$
		- Since the new clause consist two elements in the current level we remove literals one by one.
		- Remove last literal in trail:
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}, f^\dagger, g^{C6},h^{C7}, \underline{\lnot i^{C9}}]$
		- Remove last literal in trail:
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}, f^\dagger, g^{C6}, \underline{h^{C7}}]$
			- Conflict detected  ->  $C11 = \{\lnot f, \lnot g\} = \{F,F\}$ is False
		- Resolve C11
			- Reason of conflict: $C6 = \{\lnot f, d, \lnot a, g\}$
			- Conflict:  $C11 = \{\lnot f, \lnot g\}$
			- Apply Resolution: $\Large \frac{\{\lnot f, d, \lnot a, g\} \ \{\lnot f, \lnot g\}}{\{\lnot f, d, \lnot a\}}$
			- Add this new clause to $\Delta$ as $C12$
		- Since the new clause consist single element in current level we jump to previous level
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2}]$
		- Since $d = False$ and $a = True$ based on the trail 
			- $C12 = \{\lnot f, F, F\}$ (basically $C12$ depends on $\lnot f$ so it is unit)
		- Unit propagate: $\lnot f$ from $C12$
			-  $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2},\lnot f^{C12}]$
			- $C6$ -> satisfied
			- $C8$ -> satisfied
			- $C11$ -> satisfied
			- $C12$ -> satisfied
		- Split $g^\dagger$ decide $g =\text{true}$
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2},\lnot f^{C12}, g^\dagger]$
			- $C7$ -> $\{F,h\}$
			- $C9$ -> $\{F,\lnot i\}$
		- Unit propagate: $h$ from $C7$
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2},\lnot f^{C12}, g^\dagger ,h^{C7}]$
			- $C7$ -> satisfied
		- Unit propagate: $\lnot i$ from $C9$
			- $\text{Trail} =[\lnot e^{C10},\lnot d^{C3},a^\dagger, b^{C1}, c^{C2},\lnot f^{C12}, g^\dagger ,h^{C7}, \lnot i^{C9}]$
			- $C9$ -> satisfied
		- All clauses become satisfiable return:
		$a = T, b = T, c = T, d = F, e = F, e′ = T/F, f = F, g = T, h = T, i = F$
		
## Comparison

| Property                 | DPLL               | CDCL                            |
| ------------------------ | ------------------ | ------------------------------- |
| Recursion                | Explicit recursion | Non-recursive with trail        |
| Clause Learning          | No                 | Yes                             |
| Backtracking             | Chronological      | Non-chronological (backjumping) |
| Conflict Analysis        | None               | Yes                             |
| Heuristics               | Needed             | Needed (e.g., VSIDS)            |
| Model Construction       | Yes                | Yes                             |
| Performance on large SAT | Poor               | Excellent                       |
| Memory Usage             | Lower              | Higher (due to clause database) |
| Termination              | Guaranteed         | Guaranteed                      |