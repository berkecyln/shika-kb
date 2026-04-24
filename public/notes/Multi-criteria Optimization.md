#AutoML 
## Definition
- Also know as multi-objective optimization, Pareto optimization.
- [[Black-box Search|Black box]] [[Hyperparameter Optimization (HPO)|HPO]] often require optimizing multiple conflicting objectives.
- So our goal is minimizing multiple target functions simultaneously.
	- We assume all objectives are minimized, because any maximization problem can be converted to a minimization problem without changing the essence of the task.
- This leads to a **multi-criteria optimization problem**, formally defined as:
    $$\min_{\lambda \in \Lambda} c(\lambda) \iff \min_{\lambda \in \Lambda} \left(c_1(\lambda), c_2(\lambda), \dots, c_m(\lambda)\right)$$
    - Where $\Lambda \subset \mathbb{R}^n$ is the configuration space and $c: \Lambda \to \mathbb{R}^m$, $m \geq 2$.
- The vector-valued function $c(\lambda) = (c_1(\lambda), \dots, c_m(\lambda))$ evaluates a configuration $\lambda$ and returns a vector of $m$ objective values — placing $\lambda$ as a point in objective space $\mathbb{R}^m$
- Each black dot here represent one of the $c(\lambda_i)$:![[multicriteria-cvalue.png|450]]
- However in most real-world cases:
    - Objectives conflict, so there is no total order in $\mathbb{R}^m$ which means we can't directly choose minimum value
- **Pareto Optimality and Sets*:*
	- **Dominance**: $\lambda^{(1)}$ dominates $\lambda^{(2)}$ if:
	    1. $c_i(\lambda^{(1)}) \leq c_i(\lambda^{(2)})$ for all $i \in {1, \dots, m}$, and
	    2. $c_j(\lambda^{(1)}) < c_j(\lambda^{(2)})$ for at least one $j$.
	- A candidate $\lambda^*$ that is not dominated by any other candidate is called **Pareto optimal.**
    
- **Pareto set** $\mathcal{P}$: $$\mathcal{P} := \{ \lambda \in \Lambda \mid \nexists \ \  \tilde{\lambda} \text{ such that } c(\tilde{\lambda}) \prec c(\lambda) \}$$
- **Pareto front** $\mathcal{F}$: $$\mathcal{F} := \{ c(\lambda) \mid \lambda \in \mathcal{P} \}$$
- The key challenge with the Pareto set is that it contains **multiple equally valid trade-offs**, making it impossible to select a single best solution without incorporating additional user preferences.
- Example of this challenge, here we cannot decide whether choose $c^{(1)}$ or $c^{(2)}$ without additional  user preference: 
![[challenge-pareto.png|450]]
- Two solution paradigms:
    - **A-priori**: User defines preferences before optimization.
    - **A-posteriori**: Preferences are applied after generating the Pareto front.
## A-Priori Procedure:
- Converts multi-objective problem to single-objective using external preferences.
- Assumes user preferences are known and can be encoded.    
- A-priori methods typically return **only one solution** based on user-defined preferences, so they miss many Pareto-optimal alternatives.
	- Therefore output is biased toward the chosen weights or priority order.
	- Usually not all non-dominated candidates can be found by these methods.
#### Weighted Sum Method:
- Define a scalar objective:
$$c(\lambda) = \sum_{i=1}^m w_i \cdot c_i(\lambda), \quad w_i \geq 0, \ \sum w_i = 1$$
- Search for one optimal solution using this combined function.
- Can be used iteratively with different weights to sample the front.
![[weighted-sum.png|450]]
- **Limitation**: 
	- It can only discover Pareto-optimal solutions along the **convex parts** of the front.
	- It **misses non-convex regions**, where trade-offs are more complex and curved.
#### Lexicographic Method:
- Objectives are ranked in strict priority order.
- Optimization solves for most important objective first.
- Secondary objectives are optimized under the constraint that higher-ranked ones are not worsened.
![[lexicographic-method.png|450]]
$$
\begin{aligned}
c_1^\ast &= \min_{\lambda \in \Lambda} c_1(\lambda) \\\\
c_2^\ast &= \min_{\lambda \in \Lambda \mid c_1(\lambda) = c_1^\ast} c_2(\lambda) \\\\
c_3^\ast &= \min_{\lambda \in \Lambda \mid c_1(\lambda) = c_1^\ast \land c_2(\lambda) = c_2^\ast} c_3(\lambda) \\
& \  \ \vdots
\end{aligned}
$$

- Simple but inflexible — no trade-offs allowed.
- Due to this inflexibility different sequences provide different solutions.
## A-Posteriori Procedure:
- Aims to compute the **full Pareto set/front**.
- Allows decision-maker to select a solution **after** inspecting trade-offs.
- Assumes specifying preferences is easier **after** seeing options.
- Uses [[Evolutionary Algorithms (EAs)]] to explore objective space.
- **Evolutionary Multi-objective Algorithms (EMOAs):**
	- Use population-based search to approximate the Pareto front.
	- Each individual evaluated with respect to dominance and diversity.
	- Two popular methods:
		- **NSGA-II**
		- **SMS-EMOA**
- A common metric for evaluating the performance of a set of candidates $\mathcal{P} \subseteq \Lambda$ is the **dominated hypervolume**:

$$
S(\mathcal{P}, R) = \Lambda\left(\left\{ \tilde{\lambda} \mid \exists \lambda \in \mathcal{P} \text{ such that } \tilde{\lambda} \prec \lambda \prec R \right\} \right)
$$

- Where $R$ is a reference point and $\Lambda(\cdot)$ is the **Lebesgue measure** (i.e., volume in objective space).
- It measures the volume of the objective space **dominated** by the Pareto front.
	- HV is calculated w.r.t the reference point R, which often reflects in each component the natural maximum of the respective objective(grey boxes)
	- The dominated hypervolume is also often called **S-Metric**.
![[dominated-hypervalume2.png|250]]
#### NSGA-II (Non-dominated Sorting Genetic Algorithm II)
- Uses $(\mu + \lambda)$ strategy.
- **Goal**: Maintain both **Pareto-optimality** and **diversity** in the next generation.
- Parent and survival selection based on:
    1. **Non-dominated sorting**: Group solutions into fronts $\mathcal{F}_1 \prec \mathcal{F}_2 \prec \dots$
    2. **Crowding distance**: Encourages spread in objective space(tie breaker).
	    - Crowding distance is a **secondary selection tool** in NSGA-II, used within a front to **maintain a well-distributed Pareto front**.
    ![[survival-selection-nsga.png]]
- **Above diagram shows:**
	1. **Non-dominated Sorting**:
		- Combine parent ($P_t$) and offspring ($Q_t$) into $R_t = P_t \cup Q_t$
		- Sort all individuals into Pareto fronts: $F_1$, $F_2$, $F_3$, ...
	2. **Front-wise Filling**:
		- Add entire fronts ($F_1$, $F_2$, ...) to $P_{t+1}$ until the population size limit ($\mu$) is about to be exceeded.
	3. **Crowding Distance Selection**  
		- If the last Pareto front (e.g., $F_3$) does **not fully fit** in the next population $P_{t+1}$
		- NSGA-II uses **crowding distance** to select the most diverse individuals.
		- **Purpose**: Promote **diversity** by keeping solutions in less crowded regions.
		- For each objective: 
			- Sort solutions.
			- Normalize scores.
			- Assign distance between neighbors.
		- Sum over objectives to get total crowding score.
		- **Higher distance = better diversity**.
#### SMS-EMOA (S-Metric Selection EMOA)
- Uses $(\mu + 1)$ strategy.
- **Goal**: Select individuals that contribute most to the **dominated hypervolume**, ensuring both **convergence** to the Pareto front and **coverage** of diverse trade-offs.
- Maintains good spread and convergence to the Pareto front.
- Evaluates individuals based on **hypervolume contribution**:
    $$\Delta s(\lambda, \mathcal{P}) = S(\mathcal{P}, R) - S(\mathcal{P} \setminus \{\lambda\}, R)$$
    - $S(\cdot, R)$: Hypervolume covered with reference point $R$.
- Worst contributor (lowest $\Delta s$) is removed each iteration.
![[sms-emoa-removing.png|500]]



