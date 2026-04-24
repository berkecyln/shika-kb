#DeepLearning
## Definition:
- One of the [[Regularization]] methods specific to [[Deep Learning]]
- Randomly “drop” units from the network during training
	- Dropping units: multiplying their output by zero
- Forward propagation and back-propagation remain unchanged
- Avoids co-adaptation of the weights -> i.e. relying on other units of the network too much
- Retain the unit with probability $p$ -> $p$ is typically 0.5 or 0.8
	- $p_{delete} = 1-p$
- For each data point different mask is sampled.
- A tiny fraction of the possible subnetworks are trained in each step
- Weight sharing also implicitly trains the other subnetworks
	- Updates of a weight matrix between two nodes affect all subnetworks that have this connection
- In the testing phase (Inference) we use full network (do not dropout the nodes)
- Basically in training we scale  $z$ with $\frac{1}{1-p}$, and do nothing in testnig since in sum it will give same distribution.
- But if you scale with (1-p) during training you will scale whole input so you should also scale the testing with (1-p)
![[Attachments/dropout.png]]
## Formulation:
- Dropout creates a large number of subnetworks by randomly masking neurons -> $2_n$
- Ideally, the prediction should be the average output of all possible subnetworks:
	$$
\sum_\mu p(\mu)P(y|x,\mu)
$$
	- $p(\mu) \rightarrow$ distribution used to sample $\mu$ at the training time
	- $P(y \mid x, \mu)$: Prediction of the subnetwork defined by mask $\mu$
- However, Computing the exact solution for all $2^n$ subnetworks is infeasible because the number of subnetworks grows exponentially with the size of the network.
	- **Solution 1**: **Monte Carlo approximation**
		- Predictions are averaged over 10–20 randomly sampled masks.
	- **Solution 2**: **Scale weights by $p$**
		- $p$ is the probability of keeping a unit active. 
		- This is a simple but effective approximation widely used in practice.
		- We technically disable the dropout in test process.