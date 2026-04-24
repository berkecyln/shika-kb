#ArtificialIntelligence 
## Definition:
- Backtracking Search is a recursive, [[Uninformed Search#Depth First Search (DFS]]) used for finding solutions to problems that involve constraints. 
- It incrementally constructs candidates to the solutions and backtracks when a part of a solution is found to violate the problem's constraints.
	- Goal test is incremental.
- Used to solve problems defined by [[Constraint Satisfaction Problems (CSPs)]]
- **Converting CSPs to Trees for Backtracking**:
	- Backtracking search works best on tree-structured CSPs.
	- However, not all CSPs are trees naturally.
	- Two methods to adapt CSPs into trees:
	- **Cutset Conditioning**:
		- Select a small set of variables (cutset).
		- Assign all values to cutset variables.
		- Remaining CSP becomes a tree.
		- Solve the tree CSP with standard backtracking.
	- **Tree Decomposition**:
		- Decompose the CSP into a tree of variable groups (bags).
		- Each bag contains tightly connected variables.
		- Solve by dynamic programming over the tree.
		- Efficiency depends on the maximum bag size (treewidth).
## Properties:
- It explores one branch of the solution space as deeply as possible before backtracking to try other branches.
- Solutions are built one step at a time.
	- If a partial solution is determined to be invalid, the algorithm backtracks to the last valid state and tries a different path.
- **Pruning**:
	- The algorithm uses constraints to prune branches that cannot possibly lead to a complete solution, enhancing efficiency.
- Backtracking is typically implemented recursively, making the code easier to understand and manage.
- More efficient than brute force as it eliminates entire subtrees of the search space.
- Complete if solution exists.
- Not optimal
- More space-efficient compared to BFS$O(b^n)$.
## How It Works:
- **Choose a Variable**: Select a variable that hasn’t been assigned a value yet.
- **Assign a Value**: Assign a value to the variable based on a strategy or heuristic.
- **Check Constraints**: Verify if the current assignments violate any constraints.
    - If no constraint is violated, move to the next variable.
    - If a constraint is violated, try a different value for the variable.
-  **Backtrack**: If no values fit, backtrack to the previous variable and try a different value.
- **Repeat**: Continue this process until all variables are assigned values that satisfy all constraints.
````
Algorithm BT(Level)
	If all variables are assigned
		print Value of each Variable
		return or exit (return for more solutions)
					   (exit for only one solution)
	V := PickUnassignedVariable()
	Variable[Level] := V
	Assigned[V] := TRUE
	for d := each member of Domain(V)
		Value[V] := d
		OK := TRUE
		for each constraint C such that V is a variable of C and 
							all other variables of C are assigned
			if C is not satisfied by the current set of assignments
				OK := FALSE
		if(OK)
			BT(Level+1)
	return
````
## Enhancements:
- **Ordering**: 
	- Selecting the most constrained variable first or choosing the least constraining value to reduce the search space.
		- **Minimum Remaining Values (MRV):**
			- Always branch on a variable with the smallest remaining values (smallest CurDom).
			- If a variable has only one value left, that value is forced, so we should propagate its consequences immediately.
			- Picks a variable that is most likely to cause a failure soon, thereby pruning the search tree.
		- **Least-Constraining-Value (LCV):**
			- The least-constraining-value heuristic prefers the value that rules out the fewest choices for the neighboring variables in the constraint graph.
- **Forward Checking (FC)**
	- A **lookahead** technique: prunes domains of immediate neighbors after each assignment.
	- **Tracks** remaining legal values for unassigned neighboring variables.
	- **Stops** early if any neighbor’s domain becomes empty (**DWO** = Domain Wipe-Out).
	- Only prunes **direct neighbors** of the most recently assigned variable (**one-hop pruning**).
	- **Faster but weaker** pruning compared to full constraint propagation.
	- Useful in problems where full propagation is too costly.
	- **Pseudocode (FC Algorithm):**
	```pseudo
	Algorithm FC(Level):
	    if all variables assigned:
	        print assignment
	        return (or exit for single solution)
	    V := Pick an unassigned variable
	    Assigned[V] := TRUE
	    for each value d in CurDom(V):
	        Value[V] := d
	        for each constraint C over V involving one unassigned variable X:
	            val := FCCheck(C, X)
	            if val ≠ DWO:
	                FC(Level+1)
	        RestoreAllValuesPrunedByFCCheck()
	    return
	```

-  **Constraint Propagation**:
	- **Extends forward checking** by enforcing broader consistency beyond immediate neighbors.
	- **Reduces domains** aggressively by repeatedly applying constraints to all variables until no further reductions are possible.
	- Detects dead-ends earlier than FC.
	- Typically ensures at least **arc consistency**:
		- Each value of a variable must have a consistent value in every neighboring variable.
		- Removes more values than FC, preventing deeper failures.
	- Involves **binary constraints** (for arc consistency), but can generalize to n-ary constraints (path-consistency, k-consistency).
	- **More computational overhead** than FC, but **greater pruning**.
	- **Example algorithm: AC-3 (Arc Consistency Algorithm 3)**
		- Time Complexity = $(d^3n^3)$ where n = nodes, d =. max element in domain
		- AC-3 does not detect all inconsistencies (which is an NP-hard problem)
```psuedo
function AC-3(csp) returns false if an inconsistency is found and true otherwise  
	inputs: csp, a binary CSP with components (X, D, C)  
	local variables: queue, a queue of arcs, initially all the arcs in csp  
	
	while queue is not empty do  
	    (Xi , Xj) ← REMOVE-FIRST(queue)  
	    if REVISE(csp, Xi, Xj) then  
	        if size of Di = 0 then  
	            return false  
	        for each Xk in Xi.NEIGHBORS - {Xj} do  
	            add (Xk, Xi) to queue  
	
	return true  

function REVISE(csp, Xi, Xj) returns true iff we revise the domain of Xi  
	revised ← false  
	for each x in Di do  
	    if no value y in Dj allows (x,y) to satisfy constraint between Xi and Xj then 
	        delete x from Di  
	        revised ← true  
	
	return revised  
```
##### Comparison between Forward Checking and  Constraint Propagation:
| Feature            | Forward Checking                  | Constraint Propagation                |
| ------------------ | --------------------------------- | ------------------------------------- |
| Scope              | Only immediate neighbors          | Neighbors, neighbors’ neighbors, etc. |
| Depth of Pruning   | Shallow (one-step)                | Deep (fixed-point propagation)        |
| Speed              | Fast (lower overhead)             | Slower (higher overhead)              |
| Dead-End Detection | Delayed                           | Early                                 |
| Suitable For       | Large problems, loose constraints | Smaller problems, tight constraints   |

