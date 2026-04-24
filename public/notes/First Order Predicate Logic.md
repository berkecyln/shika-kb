#ArtificialIntelligence 

## Definition
- **Why we need predicate logic if we have propositional logic?**
	- [[Propositional logic]] treats each statement as an atomic “black box,” so it cannot express relationships between objects.
	-  **Propositional logic** is the special case in which all predicates are 0-ary (no arguments) and there are no variables or quantifiers, so formulae reduce to $P$, $¬P$, $P∧Q$, etc.
- Example in propositional logic:
	- “All blocks are red” as proposition $P$
	- “Block A exists” as proposition $Q$
	- From $P$ and $Q$ we cannot derive “A is red.”
- Predicate logic fixes this by introducing:
	- **Individual variables** (e.g. $x,y$) to refer to objects
	- **Predicates** (e.g. $\mathrm{Block}(x)$, $\mathrm{Red}(x)$) to express properties or relations
	- **Functions** (e.g. $\mathrm{parent}(x)$) to build complex terms
- In First-Order Predicate Logic (PL₁) we can write:
  $$\begin{aligned}
    \forall x\,[\mathrm{Block}(x)&\;\Rightarrow\;\mathrm{Red}(x)]\\
    \mathrm{Block}(a)&\vdash\;\mathrm{Red}(a)
  \end{aligned}$$
- This captures “for each object that is a block, that object is red,” then applies it to the constant $a$.
## Syntax
- **Symbols of $PL_1$:**

| Category               | Notation                                       | Description                                                  | Example                                 |
|------------------------|------------------------------------------------|--------------------------------------------------------------|-----------------------------------------|
| **Logical operators**  | $¬$, $∧$, $∨$, $⇒$, $⇔$                       | Negation, conjunction, disjunction, implication, biconditional | $¬P$, $P ∧ Q$, $P ⇒ Q$                  |
| **Quantifiers**        | $∀$, $∃$                                       | Universal (“for all”) and existential (“there exists”)       | $∀x\,P(x)$, $∃y\,Q(y)$                  |
| **Equality**           | $=$                                            | Binary relation asserting identity of two terms              | $x = y$                                 |
| **Logical constants**  | $⊤$, $⊥$                                       | “True” and “False”                                           | $P ∨ ⊤$ is always true                  |
| **Variables**          | $x, x_1, x_2, \dots, y, z, \dots$              | Placeholders ranging over domain elements                    | $P(x)$, $∃z\,Q(z)$                      |
| **Constants**          | $a, b, c, \dots$                               | 0-ary function symbols naming specific domain elements       | $Red(a)$, $parent(b)$                   |
| **Function symbols**   | lowercase identifiers                          | n-ary functions mapping n terms to a term                    | $f(t_1,\dots,t_n)$, $weight(x)$         |
| **Predicate symbols**  | uppercase identifiers                          | n-ary relations over domain elements                         | $P(t_1,\dots,t_n)$, $Block(x)$          |
| **Parentheses / commas** | $(\,)$, $,$                                  | Grouping and separating arguments                            | $P(f(a),b)$                             |
| **Brackets**           | $[\,]$, $\{\,\}$                               | Alternative grouping, set notation                            | $[φ ⇒ ψ]$, $\{x \mid P(x)\}$            |
| **Meta-notation**      | $φ, ψ, t, s$                                   | Variables ranging over formulae ($φ,ψ$) or terms ($t,s$)     | If $φ$ is a formula, so is $¬φ$         |
| **Arity**              | $n$                                            | Number of arguments a function or predicate takes            | arity($P$)=2 for $P(x,y)$               |

- **Terms (objects):**  
	- Every variable (e.g.\ $x,y,z$) is itself a term.  
	- If $t_{1},\dots,t_{n}$ are terms and $f$ is an $n$-ary function symbol, then $f(t_{1},\dots,t_{n})$ is also a term—this lets us build complex objects like $\mathrm{father}(\mathrm{john})$.  
	- Terms containing no variables (only constants/functions) -> **Ground terms** 
		- e.g. -> $a$, $\mathrm{weight}(b)$.
- **Atomic formulae (basic statements):**  
	- If $t_{1},\dots,t_{n}$ are terms and $P$ is an $n$-ary predicate symbol, then $P(t_{1},\dots,t_{n})$ is an atomic formula.
		- e.g. -> $\mathrm{Block}(x)$ or $\mathrm{Loves}(\mathrm{alice},b)$.  
	- If $t_{1},t_{2}$ are terms, then $t_{1}=t_{2}$ is an atomic formula expressing identity
		- e.g. -> $x=y$.  
	- Atomic formulae with no variables -> **Ground atoms**
		- e.g. -> $\mathrm{Red}(a)$ or $a=b$.
- **Formulae (built from atomic formulae):**  
	- Every atomic formula is a formula.  
	- If $\varphi$ and $\psi$ are formulae and $x$ a variable, then the following are also formulae:  
		- Negation: $¬\varphi$  
		- Conjunction: $\varphi∧\psi$  
		- Disjunction: $\varphi∨\psi$  
		- Implication: $\varphi⇒\psi$  
		- Bi-conditional: $\varphi⇔\psi$  
		- Existential quantification: $\exists x\,\varphi$  
		- Universal quantification: $\forall x\,\varphi$  
	- Quantifiers ($\forall,\exists$) bind just as tightly as negation ($¬$).
- **Free vs. bound variables & closed formulae:**  
	- A variable occurrence is **bound** if it lies within the scope of its quantifier ($\forall x$ or $\exists x$) otherwise it is **free**.  
	- Example: In $\forall x\,P(x,y)\;∧\;Q(z)$
		- $x$ inside $P(x,y)$ is bound by $\forall x$
		- $y$ and $z$ are free
	- A formula with no free variables is **closed** (also called a **sentence**). 
	- Closed formulae can be evaluated under an interpretation without needing any external assignment for variables.  
## Semantics
- **Interpretation** $I = \langle D,\cdot^{I}\rangle$  
	- Assigns concrete meaning to symbols, making it possible to evaluate any formula against a “world”:  
	- A nonempty domain $D$ of objects.  
	- A mapping $f^{I}:D^{n}\to D$ for each $n$-ary function symbol $f$.  
	- A mapping $a^{I}\in D$ for each constant symbol $a$.  
	- A relation $P^{I}\subseteq D^{n}$ for each $n$-ary predicate symbol $P$.
		![[predicate-interpretation.png]]
- **Term evaluation** under $I$ and assignment $\alpha:V\to D$  
	- Computes the object denoted by any term:  
	- $x^{I,\alpha} = \alpha(x)$  
	- $a^{I,\alpha} = a^{I}$  
	- $f(t_{1},\dots,t_{n})^{I,\alpha} = f^{I}(t_{1}^{I,\alpha},\dots,t_{n}^{I,\alpha})$
	![[predicate-variable-assignment.png]]
- **Satisfaction** of atomic formulae  
	- Defines when a basic statement holds in a model:  
  $$I,\alpha\models P(t_{1},\dots,t_{n})\quad\text{iff}\quad\bigl(t_{1}^{I,\alpha},\dots,t_{n}^{I,\alpha}\bigr)\in P^{I}$$
- **Connectives & quantifiers**  
	- Extends satisfaction to all formulae, allowing composition and generalization:  
	- $I,\alpha\models ¬\varphi$ iff not $I,\alpha\models\varphi$  
	- $I,\alpha\models \varphi∧\psi$ iff $I,\alpha\models\varphi$ and $I,\alpha\models\psi$  
	- … similarly for $∨,⇒,⇔$  
	- $I,\alpha\models ∀x\,\varphi$ iff for every $d\in D$, $I,\alpha[x\mapsto d]\models\varphi$  
	- $I,\alpha\models ∃x\,\varphi$ iff there exists $d\in D$ such that $I,\alpha[x\mapsto d]\models\varphi$
## Reduction to Propositional Theories
- **Resolution approach:** transform a PL₁ problem into a purely propositional one so we can use standard resolution  
	- **Prenex + CNF:** pull all quantifiers to the front (prenex form) and convert the matrix into conjunctive normal form (a conjunction of disjunctions of literals).  
	- **Skolemization:** eliminate existential quantifiers by introducing new function symbols (Skolem functions). For each $\exists x\,\varphi(x)$ under $\forall y_1\dots y_k$, replace $x$ by $f(y_1,\dots,y_k)$.  
	- **Resolution with unification:** treat the resulting clauses as propositional by using unification to match literals with variables, then apply the usual resolution rule to derive a contradiction (or confirm satisfiability).
- **Herbrand (grounding) approach:** build an (often infinite) propositional theory of all possible ground instances  
	- **Herbrand universe:** collect all ground terms you can form from your constants and function symbols (e.g.\ $\{a,\,f(a),\,f(f(a)),\dots\}$).  
	- **Instantiation:** systematically replace each variable in your clauses with every term from the Herbrand universe, yielding a set of ground (variable-free) clauses.  
	- **Propositional theory:** the result is a propositional problem over ground atoms; you then check satisfiability by propositional methods. Because the universe may be infinite, this approach can diverge unless cleverly controlled.
- **Undecidability of general $PL_1$:** there is no algorithm that decides all logical implication problems in first-order logic.  
	- **Finite-domain exception:** if you restrict attention to a finite set of objects $\{c_1,\dots,c_n\}$, you can decide implication by full instantiation:  
	- **Domain Closure Axiom (DCA):**  
		  $$\forall x\,[\,x=c_{1}\lor x=c_{2}\lor\cdots\lor x=c_{n}\,]$$  
		- This states that **every** element $x$ in the domain **must** equal one of the listed constants $c_{1},\dots,c_{n}$.  
		- In effect, it **forces the domain** to be **exactly** $\{c_{1},\dots,c_{n}\}$ with **no additional “hidden” objects**.  
		- When you combine DCA with quantifier elimination, you know you only need to consider those $n$ constants when checking universals or existentials.  
    - **Unique Names Assumption (UNA):**  
      $$c_{i}\neq c_{j}\quad(i\neq j)$$  
		- guarantees each constant names a distinct object.  
    - **Quantifier elimination:**  
		- Replace $\forall x\,\varphi(x)$ by $\varphi(c_{1})\land\cdots\land\varphi(c_{n})$.  
		- Replace $\exists x\,\varphi(x)$ by $\varphi(c_{1})\lor\cdots\lor\varphi(c_{n})$.  
    - **Caveat:** the number of clauses grows exponentially in both the number of constants and the arity of predicates.
- **Example of finite instantiation:**  
	- Original: $\forall x\,[\mathrm{Block}(x)\Rightarrow\mathrm{Red}(x)]$, domain $\{a,b,c\}$.  
	- Eliminating quantifiers gives  
    $$(\mathrm{Block}(a)\Rightarrow\mathrm{Red}(a))\;\land\;(\mathrm{Block}(b)\Rightarrow\mathrm{Red}(b))\;\land\;(\mathrm{Block}(c)\Rightarrow\mathrm{Red}(c)).$$
  - You now have a propositional conjunction over ground atoms and can decide its truth by simple evaluation.  

