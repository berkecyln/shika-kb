#DeepLearning #AutoML 
## Definition:
- NAS is a **subset of [[Hyperparameter Optimization (HPO)]] (HPO)** focusing on automatically designing [[Neural Networks]] architectures instead of manually crafting them.
- Goals:
    - Discover architectures optimized for specific datasets or tasks.
    - Improve performance and efficiency without requiring expert design.
- **Components of NAS:**
	- **Search Space:** Defines the set of possible neural architectures that NAS can explore.
	- **Search Strategy:** Determines how the search space is navigated to find optimal architectures.
		-  Common strategies include:
			- **[[Reinforcement Learning]]**: 
				- Uses a controller (often an RNN) trained via policy gradients to generate architectures.
			- **[[Evolutionary Algorithms (EAs)]]**: 
				- Evolve architectures by applying mutations (e.g., to operations or connections); Aging/Regularized Evolution is a notable variant.
			- **[[Bayesian Optimization]]**: 
				- Treats architecture choices as categorical hyperparameters and uses surrogate models to predict performance and guide search efficiently.
			- **[[Black-box Search]]**: 
				- General class of methods (including BO and Evolution) that optimize without needing gradients; suitable when performance is only observed after full training.
	- These strategies are especially useful when the architecture space is treated as a fixed-length encoding (e.g., in cell-based NAS).
	- **Performance Estimation Strategy:** Approximates how well a candidate architecture will perform, guiding the search efficiently.
	![[nas-components.png]]
## Key Concept:
- **Cell Search Space**:
	- **Definition**:
		- A structured NAS search space that focuses on discovering small, modular units called _cells_, which are repeatedly stacked to form the full network.
		- Each cell consists of several blocks where NAS selects input feature maps, operations (e.g., convolutions or pooling), and a method to merge results.
	- **Advantages**:
		- Reduces the overall search complexity by focusing on reusable building blocks instead of full architectures.
		- Promotes architectural consistency, efficiency, and generalization.
	- **Disadvantages:**
		- Need manually determine the macro architecture i.e. the way which cells are connected.
		- Limiting if different cells work better in different part of the networks
	- **Outcome**:
		- Enables scalable and effective NAS by learning two types of cells (normal and reduction) and replicating them to build deep models.
	![[cell-search-space.png]]
## NAS Acceleration Techniques (Speed-up Strategies)
- To reduce the high computational cost of architecture evaluation, several methods aim to speed up NAS:
- **One-shot NAS (Supernet Training)**:
    - Trains all candidate architectures jointly as subgraphs of a single supernet.
    - Evaluates architectures by sampling and reusing shared weights.
  ![[one-shot-nas.png]]
- **Weight Entanglement**:
    - **Definition**: 
	    - Shares weights across multiple candidate architectures by viewing all possible architectures as subgraphs of a supernet (a one-shot model).
    - **Advantages**:
        - Drastically reduces memory and computation costs by reusing weights across shared edges and operations.
        - Allows efficient training of multiple architectures simultaneously.
    - Example: Different convolution operations (e.g., $7 \times 7$, $5 \times 5$, $3 \times 3$) share their entangled weights for faster evaluation.
    - Reduces memory and training costs.
- **Weight Inheritance**:
    - **Definition**: 
	    - When expanding a network (e.g., adding layers or operations), previously trained weights are inherited instead of starting from scratch.
    - **Advantages**:
        - Avoids retraining the unchanged parts of the network.
        - Newly added layers are initialized with **network morphism** operators to preserve functionality (e.g., identity mappings).
    - Outcome: Supports fast local search in the architecture space.
    - Often uses **network morphism** to preserve output.
- **[[Multi-Fidelity Optimization|Multi-Fidelity]] Evaluation**:
    - Uses faster proxies such as fewer epochs, smaller datasets, or lower image resolutions to estimate performance.
## Types of NAS:
### One-shot NAS
- **Key Idea**:
    - Trains a **single over-parameterized supernet** that implicitly includes all architectures in the search space as sub-networks.
    - During training, individual architectures are sampled and evaluated using **shared weights** (weight sharing).
- **How it Works**:
    - The supernet is modeled as a **directed acyclic graph (DAG)** where:
        - Nodes represent intermediate feature maps.
        - Edges represent candidate operations (e.g., conv, pooling).
    - At each training step, a sub-architecture is sampled (randomly or via a controller) and only its weights are updated.
    - Weight sharing allows evaluation without training each candidate from scratch.
- **Training Methods**:
    - **Standard SGD**: Simple backpropagation over the DAG; efficient but can lead to **co-adaptation of weights**.
    - **DropPath**: Regularization technique that randomly drops paths to avoid co-adaptation.
	    ![[droppath.png]]
    - **Sampling Strategies**:
        - Uniform random (e.g., Random Search with Weight Sharing).
        - Learned policy (e.g., ENAS using an RNN controller).
        - Idea: At each mini-batch iteration during the training of the one shot model sample a single architecture from the search space
		- Update parameters of the one-shot model corresponding to only that architecture.
		![[enas.png]]
- **Selection & Pitfalls**:
    - After training, top architectures are selected and optionally retrained from scratch.
    - **Key Pitfall**: Correlation between shared-weight performance and final retrained performance may be weak.
	    - In that case selecting the best architecture based on the one-shot weights is sub-optimal, necessary action for selection new sub-model must be taken.
### DARTS (Differentiable Architecture Search):
- **Key Idea**:  
    - Treat the search space as a one-shot model with **continuous architecture weights** ($\alpha$) assigned to operations (e.g., convolutions, skip connections).
    - Optimizes $\alpha$ using gradient descent instead of discrete selection.
    - Each mixed operation on an edge is defined as:
      $$
      \bar{o}^{(i,j)}(x) = \sum_{o \in \mathcal{O}} \frac{\exp(\alpha_o^{(i,j)})}{\sum_{o' \in \mathcal{O}} \exp(\alpha_{o'}^{(i,j)})} \cdot o(x)
      $$
      - where:
	      - $(i, j)$: an edge from node $i$ to node $j$
	      - $\mathcal{O}$: set of candidate operations
	      - $\alpha_o^{(i,j)}$: learnable weight for operation $o$ on edge $(i, j)$
- **How it Works**:
    - DARTS formulates architecture search as a **bi-level optimization problem**:
      $$
      \min_{\alpha} \mathcal{L}_{\text{val}}(w^*(\alpha), \alpha) \quad \text{subject to} \quad w^*(\alpha) = \arg\min_{w} \mathcal{L}_{\text{train}}(w, \alpha)
      $$
      - where:
	      - $w$: network weights
	      - $\alpha$: architecture parameters
	      - $𝓛_{train}$, $𝓛_{val}$: training and validation losses
    - Optimization proceeds by alternating updates:
        1. Update $w$ via gradient descent on training loss.
        2. Update $α$ via gradient descent on validation loss.
    - Final architecture is obtained by selecting the operation with the **maximum weight** $\alpha$ per edge.
- **Advantages**:
    - Avoids exhaustive architecture evaluation.
    - Gradient-based and efficient — <1 GPU day on CIFAR-10.
- **Challenges & Issues**:
    - **Non-Robust Behavior**:
        - May converge to trivial architectures (e.g., all skip connections).
        - Highly sensitive to hyperparameters.
    - **Memory Constraints**:
        - Keeps the full one-shot supernet and intermediate tensors in memory.
- **Key Improvements**:
    - **RobustDARTS** – Stops search early based on loss curvature.
    - **SmoothDARTS** – Adds noise/adversarial training to escape poor regions.
    - **GDAS** – Samples architectures using Gumbel-Softmax, reducing memory.
	    - Memory footprint reduced
    - **ProxylessNAS** – Approximates gradients with minimal memory usage.
	    - Memory footprint reduced
    - **PC-DARTS** – Limits the number of channels used during search.
	    - Memory footprint reduced
### Zero Cost Proxies:
- **Key Idea**:
    - Predict architecture performance with minimal computational cost.
- **How it Works**:
    - Perform a single forward and backward pass to assess certain characteristics of the architecture (e.g., gradient norms or parameter efficiency).
- **Advantages**:
    - Extremely fast compared to full training and evaluation.
- **Challenges**:
    - Accuracy of predictions can be limited, often failing to outperform trivial baselines like parameter counts.
## NAS Benchmarks
- Standardized benchmarks help compare NAS algorithms under controlled settings:
- **NAS-Bench-101** (\[Ying et al., 2019\]):
    - Discrete search space of cell architectures with precomputed training results on CIFAR-10.
    - At most 9 edge per node 
- **NAS-Bench-201** (\[Dong & Yang, 2020\]):
    - Covers multiple datasets (CIFAR-10, CIFAR-100, ImageNet-16-120) and enables cross-dataset NAS evaluation.
    - No edge constraint.
- **NAS-Bench-1Shot1** (\[Zela et al., 2020\]):
    - Focused on evaluating one-shot NAS methods using a shared search space for fair comparison.
    - has 3 sup-spaces 6240, 29160, 363648 architectures
## Discussion:
- **NAS Strengths**:
    - Automates the design process for neural networks, making it less dependent on human expertise.
    - Enables exploration of architectures tailored for specific datasets or tasks.
- **Limitations**:
    - **DARTS**: Risk of finding suboptimal architectures (e.g., dominated by trivial structures like skip connections).
    - **Zero Cost Proxies**: Struggles to consistently predict performance accurately.
- **HPO Comparison**:
    - While HPO methods apply broadly, NAS focuses specifically on architectures but benefits from many shared techniques (e.g., Bayesian optimization, weight sharing).