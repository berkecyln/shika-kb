#AutoML 
## Definition:
- Evolutionary Algorithms (EAs) are population-based, metaheuristic optimization methods inspired by biological evolution (natural selection, mutation, and recombination). 
- They are used to solve [[Black-box Search|black-box optimization]] problems where:
	- The objective function is complex, noisy, or non-differentiable.
	- The search space is high-dimensional, mixed (discrete + continuous), or non-convex.
	- EAs used in [[Hyperparameter Optimization (HPO)|HPO]] since they are powerful enough to solve complex problems.
- **History of evolutionary algorithms:**
	- **Genetic Algorithms (GA):** 
		- Evolves fixed-length solutions via selection, crossover, and mutation.
	- **Evolution Strategies (ES):** 
		- Optimizes real-valued vectors using adaptive mutations like [[Black-box Search#^b93ea3|CMA-ES]]
	- **Genetic Programming (GP):** 
		- Evolves tree-structured programs to solve problems automatically, extension of GA
	- **Evolutionary Programming (EP):**
		- Mutates solutions without crossover, focusing on self-adaptation.
- **Multi-objective Evolutionary Algorithms (MOEAs)**
	- Many real-world problems involve multiple competing objectives.
	- MOEAs extend standard EAs to approximate **Pareto-optimal sets** instead of a single solution.
	- Key algorithms:
		- **NSGA-II**: maintains diversity and elitism using non-dominated sorting and crowding distance.
		- **SMS-EMOA**: uses hypervolume improvement to guide selection.
	- Covered in detail in → [[Multi-criteria Optimization]].

## Process:
- Most of the evolutionary algorithm use this methodology:
	![[evalutionary_algorithms.png|300]]
- The terminology we use in the steps are based on this table: ![[EAs_terminology.png|500]]
#### Step1: Initialize Population
- A evolutionary algorithm is started by generating a initial population $P= \{\pmb{\lambda}^{(1)},\dots,\pmb{\lambda}^{(\mu)}\}$.
	- $\mu \rightarrow$ sample size
- Usually we sample this uniformly at random.
- We could introduce problem prior knowledge via a smarter init procedure.
- This population is evaluated, i.e. the objective function $f(x)$ is computed for every individual in the initial population.
- The initialization can have a large influence on the quality of the found solution, so many EAs employ restarts with new randomly generated populations.
#### Step2: Parent Selection
- In the first step of an iteration, $\lambda$(Number of generated oﬀsprings) parents are chosen, who create oﬀspring in the next step.
- We can choose parents based on different techniques:
	- **Neutral selection:** choose individual with a probability $1/\mu$
	- **Fitness-proportional selection:** draw individuals with probability proportional to their fitness.
	- **Tournament Selection:** 
		- Randomly select k individuals for a "Tournament Group".
		- Of the drawn individuals, the best one is then chosen. 
		- Procedure is performed $\lambda$-times.
#### Step3: Variation
- New individuals are now generated from the parent population. 
- This is done by recombination and mutation (sometimes only one operation is applied).
- **Recombination/Crossover:** Combine two parents $\pmb{\lambda}$ and $\pmb{\tilde{\lambda}}$  into one oﬀspring.
	- **Uniform crossover:** 
		- Choose gene i with probability p of 1st parent and probability 1−p of 2nd parent.
	- **Intermediate recombination:**
		- New individual is created from the mean value of two parents $\frac{1}{2}(\pmb{\lambda}+\pmb{\tilde{\lambda}})$
	- **Simulated Binary Crossover (SBX):**
		- Generate two oﬀspring based on: $\frac{1}{2}(\pmb{\lambda}+\pmb{\tilde{\lambda}})\pm \beta(\pmb{\lambda}+\pmb{\tilde{\lambda}})$
	- For bit-strings:
		- **1-Point Crossover:** select first k bits from 1st parent, the last n−k bits from 2nd parent.
			- ![[1-point_crossover.png|200]]
		- **Uniform crossover:** select bit i with probability p of 1st parent and 1−p of 2nd parent.
			- ![[uniform_crossover.png|200]]
- **Mutation:** (locally) change an individual.
	- **Uniform mutation:**
		- Choose a random gene $\pmb{\lambda}_i$ and replace it with a value uniformly distributed.
	- **Gauss mutation**:  $\pmb{\tilde{\lambda}}=\pmb{\lambda}\pm \sigma N(0,I)$
	- **Polynomial mutation:** polynomial distribution instead of normal distribution
	- For bit-strings: 
		- **BitFlip:** for each index $k \in\{1, \dots,n\}$: bit k is flipped with probability $p\in(0,1)$.
		- ![[bitflip.png|100]]
#### Step4: Survival Selection
- Determines which individuals (solutions) survive to the next generation. 
- This step ensures the population maintains or improves quality over iterations.
- Two common strategies are:
	- **$(\mu,\lambda)$-selection**: 
		- We select from the $\lambda$ offsprings (ignore the parents) the $\mu$ best ($\lambda \geq \mu$ necessary). 
		- Good exploration, but best overall individual can get lost!
		- Example: $\mu$=50 parents → Generate $\lambda$=100 offspring → Keep best 50 offspring.
	- **$(\mu + \lambda)$-selection:** 
		- $\mu$ parents and $\lambda$ oﬀspring are lumped together and the $\mu$ best individuals are chosen. 
		- Best individual safely survives, but if there is strong parent it dominates (less explore).
## Conceptual Equivalents of EA in BO 
| Evolutionary Algorithm Term | Bayesian Optimization Equivalent                        |
| --------------------------- | ------------------------------------------------------- |
| Current population          | Posterior distribution (Gaussian Process model)         |
| Fitness function            | Objective function being optimized                      |
| Individual                  | Candidate hyperparameter set (point in search space)    |
| Mutation/Crossover          | Proposal generation (via acquisition function)          |
| Selection                   | Acquisition function optimization (choosing next point) |
| Generation                  | Iteration of the BO loop                                |
| Fitness evaluation          | Objective function evaluation at sampled point          |
## Advantages and Disadvantages:
| **Advantages**                                | **Disadvantages**                                                     |
| --------------------------------------------- | --------------------------------------------------------------------- |
| Conceptually simple                           | Less theory available for realistic, complex EAs                      |
| Supports all parameter types                  | Difficult to balance exploration vs exploitation                      |
| Highly parallelizable (depends on $\mu$)      | Many control parameters that are hard to tune                         |
| Customizable via variation operators          | Requires customization for complex problems                           |
| Powerful for complex problems (including HPO) | Not ideal for expensive problems like HPO (requires many evaluations) |