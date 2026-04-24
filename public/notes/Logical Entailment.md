#ArtificialIntelligence 

## Definition
- Logical entailment is a fundamental concept in logic that connects **syntax** (formulas) with **semantics** (models). 
- It defines when a sentence or formula must be true, given the truth of others.
- It is a core concept in [[Propositional Logic]] and also applies to [[First Order Predicate Logic]].
- Logical entailment means **guaranteed truth**:
	- If your assumptions (KB) are true, then $\alpha$ **must also be true**.
- It's a universal guarantee over all possible interpretations.
### Formal Definition:
$$
KB \models \alpha \quad \iff \quad \text{in every model } I \text{ where } I \models KB, \text{ it also holds that } I \models \alpha
$$
- Let $\alpha$ and $\beta$ be logical sentences.
- We say: $\alpha \models \beta$
- This means: In **every model** (interpretation) where $\alpha$ is true, $\beta$ is also true.
- Or in set terms:
	  $$
	  M(\alpha) \subseteq M(\beta)
	  $$
	- $M(\phi)$ denotes the set of models that make $\phi$ true.
	- i.e. Models of $\alpha$ are a subset of models of $\beta$.
- In words:
	- $\alpha$ logically entails $\beta$ if $\alpha$ is a **stronger condition** than $\beta$
	- $\alpha$ rules out **more possible worlds** than $\beta$
- **Thorems:**
	- These theorems describe **valid equivalences** involving logical entailment ($\models$). They allow us to restructure statements while preserving semantic meaning.
	- **Deduction Theorem**  
		  $$
		  KB \cup \{\phi\} \models \psi \iff KB \models \phi \Rightarrow \psi
		  $$
		- Assumptions can be moved into implications.  
		- *"If $\phi$ lets me prove $\psi$, that’s logically equivalent to $\phi \Rightarrow \psi$."*
	- **Contraposition Theorem**  
	  $$
	  KB \cup \{\phi\} \models \lnot \psi \iff KB \cup \{\psi\} \models \lnot \phi
	  $$
		- You can flip the implication and negate both parts.  
		- *"If $\phi$ implies not-$\psi$, then $\psi$ implies not-$\phi$."*
	- **Contradiction Theorem** (Proof by contradiction)  
		- When we prove first two above we got this theorem automatically
		- Make possible to implement [[Propositional Logic#Resolution]]
	  $$
	  KB \cup \{\phi\} \text{ is unsatisfiable} \iff KB \models \lnot \phi
	  $$
		- If $\phi$ leads to contradiction when added to KB, then $\phi$ must be false.  
		- *"If $\phi$ makes the whole thing explode, it can’t be true."*
- **Example:**![[logical-entailment-example.jpeg]]
---
## Inference
- **Inference** is the process of **deriving new conclusions** from known formulas using a set of syntactic **inference rules**.
- Denoted as:
  $$
  KB \vdash_i \alpha
  $$
	- This means: $\alpha$ is **derivable** from $KB$ using inference system $i$
- Unlike entailment (which is about truth in all models), inference is about what we can compute or prove using rules.
- Example (Modus Ponens):
	- Given:
	- $P \Rightarrow Q$
	- $P$
	- We can **infer** $Q$:
$$
\{P \Rightarrow Q, P\} \vdash Q
$$
	- Inference is **mechanical** (rule-based), while entailment is **semantic** (model-based).
---
## Soundness and Completeness
- An **inference system** connects **syntactic derivation** (proofs) with **semantic truth** (entailment).
- These two properties — **soundness** and **completeness** — define the **correctness and power** of an inference system.
- ==IMPORTANT:== Together, soundness and completeness ensure that the inference system is both **correct** (doesn't lie) and **powerful** (doesn't miss truths).
### Soundness
- An inference system $i$ is **sound** if:
  $$
  KB \vdash_i \alpha \quad \Rightarrow \quad KB \models \alpha
  $$

- **What it means**:  
	- Every formula that can be derived using the system is actually **true in all models** of $KB$.
- Guarantees **no false conclusions** are ever derived.
### Completeness
- An inference system $i$ is **complete** if:
  $$
  KB \models \alpha \quad \Rightarrow \quad KB \vdash_i \alpha
  $$

- **What it means**:  
	- If formula is semantically entailed, then there exists a proof for it using inference rules.
- Guarantees that **all truths** can eventually be derived.

