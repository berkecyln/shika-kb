#MachineLearning #DeepLearning #AutoML
## Definition:
- Hyperparameter optimization refers to the process of selecting the best set of hyperparameters for a [[Machine Learning]] and [[Deep Learning]] model to maximize its performance on a given dataset. 
- **Hyperparameter vs Model Paramter:**
	- Model parameters are optimized during training, typically via loss minimization
	- Hyperparameters set before the training process begins, they are inputs of training.
		- They set the complexity of the model.
- **Types of hyperparameters:**
	- **Numerical:**
		- Continuous -> learning rate
		- Integer -> number of layers
	- **Categorical:**
		- Boolean -> two option case: dropout on/of
		- Categorical -> more than two option case: choice of optimizer
	- **Conditional:**
		- Some hyperparameters might depend to other hyperparameters. 
		- When we disable one hyperparam some other hyperparam might automatically disabled.
		- For example if we close dropout, dropout probability will directly disabled since it has no use case if dropout is disabled.
- Important thing to consider while we sample hyperparameters:
	- Sampling parameters in logarithmic scale generally yields more equally distributed points since if we don’t use logarithmic scales, samples will cluster in higher end of the sample since the graph is exponential.
	- Example: In learning rate sampling Use $U[-5,0]$ rather than $U[10^{-5}, 10^{0}]$
- **The main goal of machine learning**:
	$$
	\hat{y}^{opt}(D^{train}) = \arg \min_{\hat{y} \in M} L(\hat{y}, D^{train})+ R(\hat{y})
	$$
	- M is the given model space
	- L is a loss function
	- D is training data
	- R is regularizer
	- $\hat{y}^{opt}(D^{train})$ depends on the correct setting of hyperparameters $\lambda$.
- The main problem is finding this optimal hyperparameter set since it usually cannot be determined analytically.
- **Goal of Hyperparameter Optimization**:
	$$
	\lambda^* \in \Lambda :=\arg \min_{\lambda \in \Lambda} L(\hat{y}^{opt}_\lambda, D^{val}) := \arg \min_{\lambda \in \Lambda} f(\lambda, D)
	$$
	- Or it can be represented like with different syntax:
	$$
	\min c(\pmb{\lambda})_{\pmb{\lambda}\in \Lambda} = \widehat{GE}_{D_{test}}(I(D_{train},\pmb{\lambda}))
	$$
	- $\Lambda \rightarrow$ Hyperparameter space: space of all possible hyperparameter values. 
	- $\lambda^* \rightarrow$ Optimal set of hyperparameters that minimize the objective function.
	- $f(\lambda, D) \rightarrow$ Response Function: D is combination of validation and train data.
		- It reflects how hyperparameters affect the overall performance
	- $\widehat{GE} \rightarrow$ Generalization error
	- $c(\pmb{\lambda}) \rightarrow$ cost function
	- Deep Learning uses use $\theta$ as hyperparameter and $\Theta$  as hyperparameter space but Machine Learning uses $\lambda$ as hyperparameter and $\Lambda$ as hyperparameter space.
		- But they are basically same thing no difference other than symbol.
## Methods of HPO:
#### Manual HPO:
- Sometimes manual tuning by experts can be more sample-efficient than automated HPO tools since the experts have intuition about how algorithm should behave.
- low capacity: high training error, low generalization gap (underfitting)
- **To Address Underfitting**:
	- Increase the number of layers or hidden units.
	- Improve the optimization algorithm’s ability to minimize the cost function.
	- Decrease the degree of regularization.
	- Tune hyperparameters of the optimizer, particularly the learning rate.
- high capacity: low training error, high generalization gap (overfitting)
- **To Address Overfitting**:
	- Reduce the model size or apply different regularization techniques.
	- Explore the double descent phenomenon by potentially increasing model size.
	- Check for potential software bugs.
	- Collect and use more training data.
- ![[manual_hpo.png|500]]
- Generalization error not always decrease: 
	- First decrease -> Then slightly increase -> at the end decrease again.
	- Critical regime is where model transitions from underparameterized to overparameterized
	- Error peak often around where training error just reaches (close-to) zero
	- Thats why in general it said larger model is better.
- ![[Generalisation_error.png|500]]
#### [[Black-box Search]]: 
- When hyperparameter tuning does not rely on any internal details of the model, it is referred to as **black-box optimization**. 
- This approach has no knowledge of the internal structure or configuration of the model's hyperparameters.
- It only uses the **input values** (hyperparameter configurations) and **output metrics** (e.g., validation error or performance score) to optimize the hyperparameters.
- **Methods:**
	- Random Search
	- Grid Search
	- [[Evolutionary Algorithms (EAs)]]
	- [[Bayesian Optimization]]
	- Tree of Parzen Estimators (TPE)
- For settings with multiple conflicting objectives (e.g., maximize accuracy, minimize training time), multi-criteria extensions like [[Multi-criteria Optimization]] are necessary.
## Model Performance Evaluation:
- These two algorithms are for evaluating performance of models so  based on their result we can optimize the models hyperparameters and compare with previous ones.
#### Single-split Validation:
- Involves splitting the dataset into a **training set** and a **validation set**.
- The model is trained on the training set, and its performance is evaluated on the validation set.
- The validation performance is used to guide the choice of hyperparameters.
- While simple, this approach has drawbacks, such as being highly dependent on the specific split of data, potentially leading to biased or high-variance results.
#### K-Folds Cross-Validation:
- Involves splitting the dataset into k folds (e.g., 5 or 10) and performing k iterations of training and validation.
    - In each iteration, one fold is used as the validation set, and the remaining k−1 folds are used as the training set.
- The model's performance is averaged over all k folds to provide a more robust estimate of generalization performance.
- Cross-validation reduces bias and variance compared to single split validation, making it more reliable for hyperparameter tuning.
- If number of folds equal to number of point in data (i.e k =N) it is called leave-one-out.
## Speedup Techniques:
- **Speedup via Using User Beliefs**:
	- **PiBO**:
		- Incorporates user-defined priors (beliefs) about promising regions of the hyperparameter space to guide [[Bayesian Optimization|Bayesian Optimization]].
		- Modify the acquisition function $\alpha(\theta)$ to become $\alpha(\theta) \times \pi(\theta)$
		- Decay prior(user beliefs) over time to guard against poor priors: $\alpha(\theta) \times \pi(\theta)^{\beta/n}$
	- **PriorBand**:
		- Combines prior knowledge with [[Multi-Fidelity Optimization#Hyperband|Hyperband]] to allocate resources more efficiently by starting from known promising regions.
		- Uses three different configuration sampling schemes:
			- random
			- user prior over location of good configurations
			- locally around incumbent, Incumbent = current best-known solution
		- Over time, give higher weight to strategies that were more successful in this run
		- Supports asynchronous parallel optimization
- **Speedup via Gradient Descent**:
	- Uses differentiable objectives (e.g., in neural networks) to directly optimize hyperparameters through backpropagation or meta-gradients, reducing the need for brute-force exploration.
	- In general no guarantee of convergence, but often works surprisingly well
	$$
	\begin{aligned}
	\min_\theta \ &\mathcal{L}(w^\ast(\theta), \theta))
	\\
	s.t. w^\ast(\theta) &\in \arg \min_w  \mathcal{L}(w,\theta)
	\end{aligned}
	$$
	- **Outer Problem**: (hyperparameter update step)
		- The goal is to minimize the **validation loss** $\mathcal{L}_{\text{val}}(w^*(\theta), \theta)$.
	    - $w^*(\theta)$ represents the optimal model parameters for the given hyperparameters $\theta$.
	- **Inner Problem**: (parameter update step)
	    - The model weights $w$ are optimized by minimizing the **training loss** $\mathcal{L}_{\text{train}}(w, \theta)$.
	    - This ensures that $w^*(\theta)$ represents the best parameters for the model under the given hyperparameters $\theta$.
- **Special Techniques**:
	- Low-fidelity evaluations such as smaller datasets or fewer epochs (e.g., **learning curve extrapolation**).
	- [[Neural Architecture Search (NAS)]]
	    - Searches for optimal architectures, often leveraging multi-fidelity or gradient-based methods for faster exploration.