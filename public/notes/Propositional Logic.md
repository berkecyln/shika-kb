#ArtificialIntelligence 
## Rational Agents & Knowledge Bases
- Rational [[Agents]] act by **logical reasoning**.
- They store beliefs in a **knowledge base (KB)** written in **propositional logic (PL)**.
- Three core KB operations  
	- **Ask (KB, α)** -> returns `true` iff α **follows logically** from KB.  
	- **Tell (KB, α)** -> asserts α into KB.  
	- **Forget (KB, α)** -> removes α (non-monotonic; out of scope).
- **Skeleton KB agent**:
```python
function KB-AGENT(percept):
    persistent KB, t = 0
    TELL(KB, MAKE-PERCEPT-SENTENCE(percept, t))
    action <- ASK(KB, MAKE-ACTION-QUERY(t))
    TELL(KB, MAKE-ACTION-SENTENCE(action, t))
    t <- t + 1
    return action
````
## Syntax of PL
- **Connectives table**

| Sign                        | Meaning     | Example                     |
| --------------------------- | ----------- | --------------------------- |
| $P\in\Sigma$                | atomic prop | $Rain$                      |
| $\top$                      | truth       | always true                 |
| $\bot$                      | falsity     | always false                |
| $\lnot\phi$                 | negation    | $\lnot Rain$                |
| $\phi\wedge\psi$            | conjunction | $Rain\wedge Wet$            |
| $\phi\vee\psi$              | disjunction | $Rain\vee Sprinkler$        |
| $\phi!\Rightarrow!\psi$     | implication | $Rain!\Rightarrow! Wet$     |
| $\phi!\Leftrightarrow!\psi$ | equivalence | $Rain!\Leftrightarrow! Wet$ |
- **Terminology**
    - Atom = single propositional symbol ($P$).
    - Literal = atom **or** its negation ($P$, $\lnot Q$).
    - Clause = disjunction of literals ($P\vee\lnot Q$).
## Semantics
- In logic, semantics tells us what a formula means—that is, under which circumstances (interpretations/models) the formula is true or false.
- Notation $I\models\phi$ = “φ is true in model $I$”.

|Formula pattern|Condition for $I\models$ …|
|---|---|
|$\top$|always true|
|$\bot$|always false|
|$P$|iff $I(P)=T$|
|$\lnot\phi$|iff $I\not\models\phi$|
|$\phi\wedge\psi$|iff $I\models\phi$ **and** $I\models\psi$|
|$\phi\vee\psi$|iff $I\models\phi$ **or** $I\models\psi$|
|$\phi!\Rightarrow!\psi$|**false only when** $\phi$ true **and** $\psi$ false|
|$\phi!\Leftrightarrow!\psi$|true when both have same truth value|
- **Semantic Properties** see [[Logical Entailment]] first
	- **Satisfiable** -> some model makes $\phi$ true.
	- **Unsatisfiable** -> no model makes $\phi$ true.
	- **Falsifiable** -> some model makes $\phi$ false.
	- **Valid (tautology)** -> $\phi$ is true in all models.
		- Relations
		    - If a model is valide then it is also satisfiable.
		    - If a formula $\phi$ is **unsatisfiable**, then its negation $\lnot\phi$ is **valid**, vice-versa.
## Logical Derivation
- **Goal:** derive new knowledge from a KB without exhaustively testing every model.
- Two main steps  
	1. Transform the KB into a standard form that is easy to manipulate.  
	2. Apply syntactic rules that preserve semantic correctness
- **Normal Forms**
	- **Conjunctive Normal Form (CNF)**  
		- A conjunction of disjunctions of literals  
		    $$
		      \bigwedge_{i=1}^{n}\,\bigl(\,\bigvee_{j=1}^{m_i} l_{i,j}\bigr)
		    $$
	- **Disjunctive Normal Form (DNF)**  
		- A disjunction of conjunctions of literals  
		    $$
		      \bigvee_{i=1}^{n}\,\bigl(\,\bigwedge_{j=1}^{m_i} l_{i,j}\bigr)
		    $$
	- Every formula is **equivalent** to at least one CNF and one DNF.
	- DNF is **satisfiable** iff **one** disjunct is satisfiable (linear test).
	- CNF is **valid** iff **every** conjunct is valid (linear test).
- **Steps to create CNF or DNF**
	1. **Eliminate** $\Rightarrow,\Leftrightarrow$ $(\alpha\!\Rightarrow\!\beta)\;\equiv\;(\lnot\alpha\vee\beta)$  
	2. **Push ¬ inward** (De Morgan) $\;\lnot(\alpha\wedge\beta)\;\equiv\;(\lnot\alpha\vee\lnot\beta)$  
	3. **Distribute ∨ over ∧** or vice versa $((\alpha\wedge\beta)\vee\gamma)\;\equiv\;(\alpha\vee\gamma)\wedge(\beta\vee\gamma)$  
	4. **Simplify** duplicates $\;\alpha\vee\alpha\;\equiv\;\alpha$  
- Conversion can blow up exponentially, but if we only need to preserve satisfiability, a polynomial-time variant exists.
## Resolution
- **Idea:**
	- To show that $KB \models \varphi$ (i.e., that $\varphi$ logically follows from the knowledge base), we assume the opposite of what we want to prove ($\lnot \varphi$ ) and add it to the KB.  
	- If this new set $KB \cup {\lnot \varphi}$ turns out to be unsatisfiable (i.e., leads to a contradiction in all models), then $\varphi$ must be logically entailed by $KB$.
	- To prove this we need to use Contradiction theorem in [[Logical Entailment]]
		- If we reach □(empty set) -> The combined KB is unsatisfiable for $\lnot\varphi$
			- So $\phi$ must entail KB
		- If we cannot reach □(empty set) -> The combined KB is satisfiable for $\lnot\varphi$
			- So $\phi$ cannot entail KB
	- Condition: all formulas must be in **CNF**.
- **Representation**
	- Treat a KB as a set of clauses.  
	- Example: $(P\!\vee\!Q)\wedge(R\!\vee\!\lnot P)\wedge S$  
		- $\{\{P,Q\},\; \{R,\lnot P\},\; \{S\}\}$
	- Clause = set of literals. 
		- Empty clause $\square$ denotes contradiction.
- **The Resolution Rule**
	- **Goal:** Derive new clauses by eliminating a literal and its negation.
	- If two clauses contain **complementary literals** $l$ and $\lnot l$:
  $$
  (A \vee l),\;\; (B \vee \lnot l) \;\;\rightsquigarrow\;\; (A \vee B)
  $$
		- $A$ and $B$ are the remaining literals in each clause.
		- The new clause is called the **resolvent**.
	- **Example:**
		- Clause 1: $\{a, b, \lnot c\}$
		- Clause 2: $\{a, d, c\}$
		- Resolving on $c$ gives: $\{a, b, d\}$
	- This works because $c$ and $\lnot c$ can't both be true — so if both parent clauses are true, then **at least one** of the other literals in $A$ or $B$ must also be true.
- **Is resolution Sound and Complete?** 
	- Resolution is sound
		- This means: everything it derives is guaranteed to be true (if the KB is true).
		- It never makes mistakes or derives false conclusions.
	- Resolution is not fully complete, but it is refutation-complete
		- That means:
			- If a sentence really does follow from the KB, then resolution can prove it — by showing that the opposite leads to a contradiction.
			- So, instead of directly proving $\varphi$, it proves that $\lnot \varphi$ can’t be true.
- **Resolution Algorithm (PL-RESOLUTION)**
```python
function PL-RESOLUTION(KB, α) -> bool
    clauses <- CNF(KB ∧ ¬α)
    new <- {}
    loop:
        for every pair (Ci, Cj) in clauses:
            for each resolvent R of (Ci, Cj):
                if R == □: return True   # contradiction found
                new <- new ∪ {R}
        if new ⊆ clauses: return False    # no progress ⇒ α not entailed
        clauses <- clauses ∪ new
````
- **Full Example Solution based on algortihm:**
- ==FILL THIS PART==

