#ArtificialIntelligence 
## Definition
- Uninformed search, also known as blind search, is a class of algorithms for searching a solution without any additional information about the domain. 
- These algorithms only have information provided in the problem definition and do not use any domain-specific knowledge.
## Types
### Breadth First Search (BFS):
- **Definition**:
	- BFS is a search strategy that expands and examines all nodes of a graph at the present depth before moving to nodes at the next depth level.
- **Frontier** -> FIFO queue
	- Place the successors of the current state at the end of the frontier.
	- Always select one of the **earliest** elements added to the frontier.
- **Time Complexity**: 
	- $O(b^d)$, where b = branching factor and d = depth of the shallowest solution.
- **Space Complexity**: 
	- $O(b^{d+1})$, as it stores all nodes at the current and next depth level.
- **Completeness**: Yes, if the branching factor is finite.
	- The cost of the expanded state must increase monotonically.
- **Optimality**: Yes, if solution exist.
- **When is BFS appropriate?**
	- Space is not a problem
	- You want to find the solution with the fewest edges
	- Although all solutions may not be shallow, at least some are
	- There may be infinite paths
- **When is BFS inappropriate?**
	- Space is limited
	- All solutions tend to be located deep in the tree
	- The branching factor is very large
- **Algorithm:**
	- Important thing in this algorithm we evaluate the created child before putting them frontier to save some time complexity so we don't need to wait them to pop.
	```
	function BREADTH-FIRST-SEARCH(problem) return solution or failure
		node <- node with STATE = problem.INITIAL-STATE, PATH-COST = 0
		if problem.GOAL-TEST(node.STATE) then return SOLUTION(node)
		frontier <- a FIFO queue with root node as the only element
		explored <- an empty set
		loop do
			if EMPTY?(frontier) then return failure
			node <- POP(frontier) /* chooses the shallowest node in frontier */
			add node.STATE to explored
			for each action in problem.ACTIONS(node.STATE) do
				child ←CHILD-NODE(problem, node, action)
				if child.STATE is not in explored or frontier then
					if problem.GOAL-TEST(child.STATE) then return SOLUTION(child)
					frontier <- INSERT(child, frontier )
	```
### Uniform Cost Search (UCS):
- **Definition**:
	- UCS is a variant of BFS that expands the node with the lowest path cost instead of the shallowest node.
- **Frontier** -> priority queue based on path cost.
	- Keep the frontier sorted in increasing cost of the path to a node.
	- Always expand the least cost node.
	- Identical to BFS if each transition has the same cost.
- **Time Complexity**: 
	- $O(b^{\lceil(C*/ε)\rceil})$, where C* = cost of the optimal solution, and ε = lower bound transition cos > 0.
	- Can be larger than $O(b^d)$.
- **Space Complexity**: 
	- $O(b^{\lceil(C*/ε)\rceil})$, as it stores all nodes within the optimal path cost.
- **Completeness**: Yes, if each transition has cost ≥ ε > 0.
	- The cost of the expanded state must increase monotonically.
- **Optimality**: Yes, If each transition has costs ≥ ε > 0.
- **When is UCS appropriate?**
    - When finding the least-cost path is important.
    - All action costs are positive and differ from each other.
- **When is UCS inappropriate?**
    - When action costs are uniform (BFS would be more efficient in this case).
    - When the branching factor is very high and the cost difference between paths is minimal.
### Depth First Search (DFS):
- **Definition**:
	- DFS is a search strategy that explores as far as possible along each branch before backtracking.
- **Frontier** -> stack
	- Place the successors of the current state at the front of the frontier.
	- Always select one of the **last** elements added to the frontier.
- **Time Complexity**: 
	- $O(b^m)$, where m is the maximum depth of the search space.
- **Space Complexity**: 
	- $O(bm)$ -> linear
	- Stores a single path from the root to a leaf node, along with unexplored siblings.
- **Completeness**: No, can get stuck in loops.
- **Optimality**: No, does not guarantee the shortest path.
- **When is DFS appropriate?**
	- Space is restricted
	- Many solutions tend to occur at the same depth in the tree
	- You know how to order nodes in the list of neighbours so that solutions can be found relatively quickly
- **When is DFS inappropriate?**
	- Some paths have infinite length
	- The graph contains cycles
	- Some solutions are very deep, while others are very shallow
### Depth Limited Search (DLS):
- **Definition**:
	- DLS is a variation of DFS with a predetermined limit on the depth (L) of search.
	- Infinite length paths are not a problem.
- **Frontier**: Similar to DFS, uses a stack but with a depth limit.
- **Time Complexity**: 
	- $O(b^L)$, where L is the depth limit.
- **Space Complexity**: 
	- $O(bL)$ -> linear
- **Completeness**: No, if the limit L is less than the depth of the shallowest solution.
	- Will only find a solution if a solution of length ≤ L exists.
- **Optimality**: No.
- **When is DLS appropriate?**
    - When the problem space is very large or infinite and depth of solution is known to be within the limit.
    - When the solution paths are known to be not very deep.
- **When is DLS inappropriate?**
    - When the depth of the optimal solution is uncertain or beyond the limit.
    - When it's important to find the shortest path solution.
- **Algorithm:**
```
function DEPTH-LIMITED-SEARCH(problem,limit) returns a solution, or failure/cutoff
	return RECURSIVE-DLS(MAKE-NODE(problem.INITIAL-STATE), problem, limit)

function RECURSIVE-DLS(node, problem, limit) returns a solution, or failure/cutoff
	if problem.GOAL-TEST(node.STATE) then return SOLUTION(node)
	else if limit = 0 then return cutoff
	else
		cutoff_occurred? <- false
		for each action in problem.ACTIONS(node.STATE) do
			child <- CHILD-NODE(problem, node, action)
			result <- RECURSIVE-DLS(child, problem, limit−1)
			if result = cutoff
				cutoff_occurred? <- true
			else if result != failure
				return result
		if cutoﬀ occurred? then return cutoﬀ else return failure
```
### Iterative Deepening Search (IDS):
- **Definition**:
	- IDS combines the depth-first search's space-efficiency and breadth-first search's completeness.
	- Starting at depth limit L = 0, iteratively increase the depth limit, performing a depth limited search for each depth limit.
	- Stop if no solution is found, or if the depth limited search failed without cutting off any nodes because of the depth limit.
	- Iterative deepening in general is the preferred uninformed search method when there is a large search space and the depth of the solution is not known.
- **Frontier**: Uses a stack like DFS, but iteratively increases the depth limit (L).
- **Time Complexity**: 
	- $O(b^d)$, comparable to BFS.
- **Space Complexity**: 
	- $O(bd)$, similar to DFS.
- **Completeness**: Yes.
- **Optimality**: Yes, if the path cost is a non-decreasing function of the depth of the node.
	- Will find shortest length solution which is optimal if costs are uniform.
	- If costs are not uniform, we can use a “cost” bound:
		- Only expand paths of cost less than the cost bound.
		- Keep track of the minimum cost unexpanded path in each depth first iteration, increase the cost bound to this on the next iteration.
		- This can be very expensive.
- **When is IDS appropriate?**
    - When the depth of the solution is unknown.
    - When space efficiency is a priority.
    - When the problem has a large or infinite state space.
- **When is IDS inappropriate?**
    - When the solution depth is known to be shallow (BFS or DLS might be better).
    - When the state space is not very large, and memory is not a constraint (BFS might be more suitable).
- **Algorithm:**
```
function ITERATIVE-DEEPENING-SEARCH(problem) returns a solution, or failure
	for depth = 0 to inf do
		result <- DEPTH-LIMITED-SEARCH(problem, depth )
		if result != cutoff then return result
```
### Bidirectional Search:
- **Definition**:
    - A search strategy that runs two simultaneous searches: 
	    - one forward from the start node, and one backward from the goal.
    - The search terminates when the two frontiers meet.
- **Frontier**:
    - Two frontiers (queues or stacks): one from the initial state, and one from the goal state.
    - Typically uses BFS in both directions to ensure optimality.
- **Time Complexity**:
    - $O(b^{d/2})$ where _d_ is the depth of the shallowest solution.
    - Much better than $O(b^d)$ for BFS.
- **Space Complexity**:
    - $O(b^{d/2})$ — both searches store their frontiers and explored sets.
- **Completeness**:
    - Yes, if both searches use BFS and the branching factor is finite.
- **Optimality**:
    - Yes, if both searches use BFS and all step costs are equal.
- **When is Bidirectional Search appropriate?**
    - When the goal state is explicitly known and reversible 
	    - i.e., you can search backward from the goal
    - When the state space is symmetric or has good heuristics for both directions.
    - When the solution depth is large and bidirectional gains are significant.
- **When is Bidirectional Search inappropriate?**
    - When it's difficult to generate predecessors from the goal (backward search is hard).
    - When goal states are not uniquely defined.
    - When memory is very limited, since each frontier still grows exponentially.
### Summary
- m: depth of the tree
- d: depth of an optimal solution
- b: branching factor

| Strategy      | Frontier       | Optimal?                             | Complete?                                                                       | Time Complexity                                        | Space Complexity                                       |
| ------------- | -------------- | ------------------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------ |
| BFS           | Queue          | YES (action costs are all identical) | YES (finite number of branches; the state space is finite or has a solution)    | $O(b^d)$                                               | $O(b^d)$                                               |
| UCS           | Priority Queue | YES                                  | YES (same as BFS; action costs are ≥ $epsilon$ > 0)                             | $O(b^{1 + \left\lfloor C^* / \epsilon \right\rfloor})$ | $O(b^{1 + \left\lfloor C^* / \epsilon \right\rfloor})$ |
| DFS           | Stack          | NO                                   | YES (no infinite branch; the state space is finite or has a solution, no cycle) | $O(b^m)$                                               | $O(bm)$                                                |
| IDS           | Stack          | YES (action costs are all identical) | YES (finite number of branches; the state space is finite or has a solution)    | $O(b^d)$                                               | $O(bd)$                                                |
| Bidirectional |                | YES (if steps are identical)         | YES (if b is finite and both way use BFS)                                       | $O(b^{d/2})$                                           | $O(b^{d/2})$                                           |
