#ArtificialIntelligence 
## Definition
- **Local Search Algorithms** are a family of algorithms used for optimization and search problems where the path to the solution is not important, but the solution state itself is of interest(i.e. do not keep track of the paths). 
- Unlike global search strategies that explore the search space exhaustively or systematically, local search moves from one "solution" to a neighboring solution in the search space, typically using some heuristic to guide the process.
## Properties
- Two key advantages:
	- Use very little memory.
	- They can often find reasonable solution in large or infinite state spaces where systematic algorithms are unsuitable.
- Disadvantages:
	- Most local search algorithms do not guarantee finding a solution, even if one exists, because they can get stuck in local optima
![[Attachments/local_search_state_space_landscape.png]]
## Types
### Hill-Climbing Search:
- **Definition**: 
	- **Hill-Climbing Search**, or **greedy local search**, is a straightforward local search algorithm that continually moves in the direction of increasing value (uphill) to find the peak of the hill (optimum). 
	- It evaluates the neighboring states of the current state and moves to the neighbor with the highest value, repeating this process until no improvement can be made.
	- Can stuck at Local Maxima, Ridges or Plateaus.
- **Enhancements**:
	- **Stochastic Hill Climbing**:
		- Chooses at random from among the uphill moves; the selection from among these moves is done probabilistically, based on how steep the uphill move is.
	- **First Choice Hill Climbing**:
		- Similar to stochastic hill climbing but selects the first neighboring move that improves the current state, rather than evaluating all neighbors.
	- **Random Restart Hill Climbing**:
		- Repeatedly conducts hill climbing from randomly generated initial states until a solution is found, effectively combating the problem of getting stuck in local maxima.
		- It will eventually generate a goal state as the initial state
- **How It Works**:
    - Start with an arbitrary solution.
    - Loop: Select a neighbor solution. -> If the neighbor is better -> move to it.
    - Terminate when no neighboring solutions are better.
	```
    function HILL-CLIMBING(problem) returns a state that is a local maximum
	    current <- problem.INITIAL
	    while true do
		    neighbor <- a highest-valued successor state of current
		    if VALUE(neighbor) <= VALUE(current) then return current
		    current <- neighbor
    ```
### Simulated Annealing:
- **Definition**: 
	- Simulated Annealing is inspired by the annealing process in metallurgy. 
	- This algorithm probabilistically decides whether to accept worse solutions to escape local optima, with the likelihood of accepting worse solutions decreasing over time ("cooling").
	- Combination of hill climbing with random walk.
	- It choose random move rather than choosing best move.
- **How It Works**:
    - Start with an initial temperature and a candidate solution.
    - At each step, a neighboring solution is randomly chosen. 
	    - If it's better, the algorithm moves to this solution. 
	    - If it's worse, the algorithm may still move to it, with a probability that decreases (less than 1) with the solution's quality and over time as the "temperature" cools.
	```
	function SIMULATED-ANNEALING(problem, schedule) returns a solution state
	current <- problem.INITIAL
	for t = 1 to infinity do
		T <- schedule(t)
		if T = 0 then return current
		next <- a randomly selected succesor of current
		∆E <- VALUE(current) - VALUE(next)
		if ∆E > then current <- next
		else current <- nect only with probability e^-∆E/T
		    
    ```
### Local Beam Search:
- **Definition**: 
	- Local Beam Search is a variant of the hill-climbing algorithm that keeps track of multiple states simultaneously. 
	- Unlike hill-climbing, which explores a single path, local beam search explores several paths in parallel.
	- In a local beam search, useful information is passed among the parallel search threads.
		- The state that generate best successırs alert the other threads and other threads abandon their successor and move their resources to best one.
	- Local beam search can suffer from lack of diversity(i.e. k states can be clustered in small region of the state space).
	- Variant- > **Stochastic beam search**:
		- Solve the lack of diversity problem by choose next k successor with a probability proportional to the successors value.
		- Increase diversity.
- **How It Works**:
    - Start with k randomly generated states.
    - At each iteration, all the neighbors of these k states are evaluated.
    - The top k best states among all the neighbors are selected for the next round of exploration.
### Evolutionary Algorithms:
- **Definition**: 
	- Evolutionary Algorithms are inspired by biological evolution processes.
	- They work with a population of solutions and apply operators analogous to genetic mutation and recombination to generate new candidate solutions.
	- Variant of stochastic beam search
		- stochastic local beam search + generate successors from pairs of states = genetic algorithms
- **How It Works**:
    - Initialize a population of solutions.
    - Repeat until a termination condition is met:
        - Select solutions based on their fitness.
        - Apply genetic operators (mutation and crossover) to create a new generation of solutions.
        - Optionally, perform selection again to form the next generation from the current one and newly generated solutions.
![[Attachments/genetic_algorithms.png]]
```
function GENETİC-ALGORITHM(population, fitness) returns an individual
	repeat
		weights <- WEIGHTED-BY(population,fitness)
		population2 <- emptyList
		for i= 1 to SIZE(population) do
			parent1, parent2 <- WEIGHTED-RANDOM-CHOICES(population, weights,2)
			child <- REPRODUCE(parent1,parent2)
			if(small random probaability) then chils <- MUTATE(child)
			add child to population2
		population <- population2
	until some individual is fit enough , or enough time has elapsed
	return the best individual in population, according to fitness

funtion REPRODUCE(parent1, parent2) returns an individual
	n <- LENGT(parent1)
	c <- random number from 1 to n
	return APPEND(SUBSTRING(parent1,1,c), SUBSTRING(parent2,c+1,n))
```


