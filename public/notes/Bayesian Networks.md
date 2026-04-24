#ArtificialIntelligence
## Definition
- **What are Bayesian Networks?**
	- A Bayesian Network is a **graphical model** that represents a set of random variables and their conditional dependencies using a **directed acyclic graph (DAG)**.
	- Each node in the graph corresponds to a variable, and each edge indicates a **direct probabilistic influence**.
	- Each variable has a **Conditional Probability Table (CPT)** that specifies the probability of the variable given its parents.
- **How do we use them in AI to make simple decisions?**
	- Bayesian Networks allow [[agents]] to **[[Uncertainty in AI|reason under uncertainty]]** by making probabilistic inferences and updating beliefs based on new evidence.
	- They are foundational in tasks such as diagnosis, prediction, and decision-making (e.g. medical AI, fault detection, sensor fusion).
- **Compactness of Bayesian Networks**
	- If every variable depends on all others, we need a **full joint distribution** with $2^n$ entries (for $n$ Boolean variables), which is infeasible for large $n$.
	- However, if each variable has at most $k$ parents, we only need $n$ CPTs of size $2^k$, drastically reducing complexity.
	- We exploit **conditional independence** to reduce complexity from exponential ($2^n$) to manageable size ($n \cdot 2^k$).
	- **Example**: If $n = 20$ and $k = 5$, instead of $2^{20} = 1,048,576$ entries, we only need $20 \times 2^5 = 640$ probabilities.
	- Hence, Bayesian networks **compactly encode large joint distributions** by exploiting conditional independence.
- **Importance of Network Design**
	- The efficiency and clarity of inference **depends heavily on the network structure**.
	- Poorly designed networks with unnecessary connections can lead to **increased complexity and poor performance**, especially during inference.
	- **Skill in network design** is crucial—bad topology leads to large CPTs and inefficient inference.
- **Markov Blankets**
	![[markov-blanket.png]]
	- The **Markov blanket** of a variable $X$ consists of its **parents**, **children**, and **children’s other parents**.
	- Given the Markov blanket, a node is **conditionally independent of all other variables** in the network.
	- This concept allows us to **simplify reasoning**: to update the belief about $X$, we only need to consider its Markov blanket.
	- *Example*: In the Burglary network, once we know **Alarm** and **Earthquake**, the variable **Burglary** becomes independent of **JohnCalls** and **MaryCalls**.
## Inference
![[bayesian-networks-infereance.png]]
- **How we use Bayesian Networks**
	- To answer queries like $P(X \mid e)$, where $X$ is a query variable and $e$ is observed evidence, we **marginalize over hidden variables** using the network’s structure.
	- This means computing probabilities for all possible assignments of hidden variables that are not observed.
	- Bayesian Networks make this process **tractable** by using **local CPTs** and the structure of the network to reduce unnecessary computations.
- **Complexity of Inference**
	- If the network is **singly connected** (a polytree: only one undirected path between nodes), **exact inference** is **linear** in the number of variables.
	- The Burglary example is such a network: efficient and exact inference is feasible.
	- In **multiply connected** networks (with loops), **inference is NP-hard**. Exact solutions become impractical as the network grows.
	- In such cases, we use **approximate inference techniques** like **sampling** or **Markov Chain Monte Carlo (MCMC)**.
## Algorithm
- The `ENUMERATION-ASK` algorithm performs inference by **enumerating all possibilities** of hidden variables in a depth-first recursive manner.
- **Space complexity**: 
	- Linear in the number of variables (we only need to track one path at a time).
- **Time complexity**:
	- $O(2^n)$ in the worst case, since we may need to evaluate all possible combinations of Boolean variables.

### Pseudocode:

```
function ENUMERATION-ASK(X, **e**, bn) **returns** a distribution over X

inputs: 
- X: the query variable
- e: observed values for variables E
- bn: a Bayesian network over variables {X} ∪ E ∪ Y  // Y = hidden variables

Q(X) ← a distribution over X, initially empty

for each value xᵢ of X do
	Q(xᵢ) ← ENUMERATE-ALL(bn.VARS, e extended with X = xᵢ)

return NORMALIZE(Q(X))


function ENUMERATE-ALL(vars, e) returns a real number

if EMPTY?(vars) then return 1.0

Y ← FIRST(vars)

if Y has value y in e  
	return P(y | parents(Y)) × ENUMERATE-ALL(REST(vars), e)

else return ∑_y [ P(y | parents(Y)) × ENUMERATE-ALL(REST(vars), e extended with Y = y) ]
