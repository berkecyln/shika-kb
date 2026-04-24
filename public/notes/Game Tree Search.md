#ArtificialIntelligence 
## Definition
- **Game Tree Search** involves algorithms designed to solve decision-making problems modeled as games. 
- These algorithms explore possible moves in a board game, visualized as a tree where nodes represent game states and edges represent moves. 
- The goal is to find the optimal strategy by analyzing various possible future game scenarios.
- Adversarial Search problems use game tree search to solve problem models.
## Two-Player, Zero-Sum Games
- These are games involving two opponents where one player's gain is another player's loss, making the sum of outcomes zero. 
- Deterministic, turn-taking, perfect information.
- What one player do depends on what other player does.
- **Players**: Max (A) and Min (B)
- **Positions**: P (states of game)
- **Starting Position**: s (element of P)
- **Terminal Positions**: T (subset of P) -> game can only end in these positions
- set $E_A$ of directed edges between states -> **A's moves**
- set $E_B$ of directed edges between states -> **B's moves**
- **Utility/Payoff Function**: U: T -> R (how good is each terminal state for player A 
## Algorithms

### MinMax Search:
- **Definition**: 
	- MinMax is a recursive algorithm used to determine the optimal move for a player, assuming that the opponent also plays optimally. 
	- It aims to minimize the possible loss for a worst-case scenario.
	- Performs a complete [[Uninformed Search#Depth First Search (DFS)]]
	- Time complexity (basic model) -> $O(b^m)$
	- Space complexity (basic model) -> $O(bm)$
- **How It Works**: 
	- Expand the game tree recursively, alternating between maximizing and minimizing the utility of the game state, corresponding to the turns of the player and the opponent.
	- Base case: Evaluate the utility of a game state when a terminal state is reached or a certain depth limit is achieved.
	- Recursive case: Apply the min or max operations as per the player's turn, traversing down the nodes of the tree.
	- Use the evaluated utilities to decide the best strategic move at each game state.
```
funtion MINIMAX-SEARCH(game,state) returns an action
	player <- game.TO-MOVE(state)
	value, move <- MAX-VALUE(game, state)
	return move
	
funtion MAX-VALUE(game,state) returns a (utility, move) pair
	if game.IS-TERMINAL(state) then return game.UTILITY(state, player), null
	v <- -infinity
	for each a in game. ACTIONS(state) do
		v2, a2 <- MIN-VALUE(game, game.RESULT(state,a))
		if v2 > v then
			v, move <- v2,a
	return v, move
	
funtion MIN-VALUE(game,state) returns a (utility, move) pair
	if game.IS-TERMINAL(state) then return game.UTILITY(state, player), null
	v <- +infinity
	for each a in game. ACTIONS(state) do
		v2, a2 <- MAX-VALUE(game, game.RESULT(state,a))
		if v2 < v then
			v, move <- v2,a
	return v, move
```
### Alpha-Beta Search:
- **Definition**: 
	- Alpha-Beta Pruning is an optimization of the MinMax algorithm that reduces the number of nodes evaluated in the game tree. 
		- Run much faster than standard Minimax by potentially reducing the number of explored nodes significantly
	- It prunes away branches that cannot possibly influence the final decision.
		- Prune the parts of tree  that make no difference.
		- $\alpha$ cut -> value of best choice (highest) we found so far at any choice point for MAX
			- Idea: finding "at least"
			- try to find highest value
		- $\beta$ cut -> value of best choice (lowest) we found so far at any choice point for MIN
			- Idea: finding "at most"
			- try to find lowest value
- **How It Works**: 
	- Introduce two new parameters, alpha and beta
	- alpha = minimum score that the maximizing player is assured .
	- beta = maximum score that the minimizing player is keeping under.
	- As the search progresses, these bounds are updated, and branches of the tree that cannot affect the final decision are pruned, thereby skipping their evaluation.
	- Alpha represents the best already explored option along the path to the root for the maximizer, and beta represents the same for the minimizer.
```
function ALPHA-BETA-SEARCH(game,state) returns an action
	player <- game.TO-MOVE(state)
	value, move <- MAX-VALUE(game, state, -infinity, +infinity)
	return move
	
function MAX-VALUE(game,state,∂,ß) returns a (utility, move) pair
	if game.IS-TERMINAL(state) then return game.UTILITY(state, player), null
	for each a in game.ACTIONS(state) do
		v, a2 <- MIN-VALUE(game, game.RESULT(state,a),∂,ß)
		if v > ∂ then
			move <- a
			∂ <- v
		if ∂ >= ß then return ∂, move
	return ∂, move
	
function MIN-VALUE(game,state) returns a (utility, move) pair
	if game.IS-TERMINAL(state) then return game.UTILITY(state, player), null
	for each a in game.ACTIONS(state) do
		v, a2 <- MAX-VALUE(game, game.RESULT(state,a),∂,ß)
		if v < ß then
			move <- a
			ß <- v
		if ß <= ∂ then return ß, move
	return ß, move
```
### Monte Carlo Tree Search (MCTS):
- **Definition**: 
	- Does not use a heuristic evaluation function
	- The value of state estimated as the average utility over a number of simulations (**playout**) of complete games starting from the state.
	-  To get useful informations from the playout wee need **playout policy** that biases the moves towards good ones.
		- playout policies have been successfully learned from self play by using neural networks.
	- Used when the game is branching factor is very large (like go) or we cannot deepening more than 6 ply.
		- Average person can beat the algorithm since average person can plan 6 step ahead in a game
- **How It Works**: 
	- **Selection**: Start at the root node and select optimal child nodes until a leaf node is reached.
	- **Expansion**: Unless the leaf node is a terminal node, create one or more child nodes and select one.
	- **Simulation**: Run a randomized simulation from the new node to a terminal state to generate an outcome.
	- **Backpropagation**: Use the results of the simulation to update information in the nodes from the selected node back to the root.
	- This process is repeated many times, and decisions are made based on the statistics gathered through simulations, balancing between exploring unvisited nodes and exploiting nodes with a history of success.
```
function MONTE-CARLO-TREE-SEARCH(state) returns an action
	tree <- NODE(state)
	while IS-TIME-REMAINING() do
		leaf <- SELECT(tree)
		child <- EXPAND(leaf)
		result <- SIMULATE(child)
		BACK-PROPAGATE(result, child)
	return an move in ACTIONS(state) whose nofe has highest number of playouts.
```
