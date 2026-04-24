#MachineLearning #DeepLearning #AutoML
## Definition
- Instead of treating [[Hyperparameter Optimization (HPO)|HPO]] as purely [[Black-box Search]], we can monitor training dynamics online (learning curves).
- **Learning Curves**: 
	- Track model performance (e.g., accuracy or loss) over training time (e.g., epochs).
- **Key idea**: 
	- Observe only a few early epochs.
	- Predict final performance using extrapolation.
	- Terminate poor configurations early to save resources.

![[predicting-learning-curves.png]]
## Process:
- **Step 1**: Observe first $n$ epochs of training.
- **Step 2**: Fit a model to the partial learning curve.
- **Step 3**: Extrapolate to predict final performance.
	- Various models can be used for extrapolation:![[paramteric-learning-curves.png]]

- **Step4**: Based on the predicted final performance:
	- Need to estimate uncertainty (e.g., probability that final performance exceeds threshold).
	- Formal criterion:
		- If probability $P(y_m > y_{\text{best}} \mid y_{1:n}) < 5\%$ → **Terminate**.
		- Otherwise → **Continue**.

 ![[predictive-termination.png]]
## Pros & Cons
| Advantages                                                 | Disadvantages                                      |
| ---------------------------------------------------------- | -------------------------------------------------- |
| Saves computation by terminating bad configurations early. | Manual selection of parametric models.             |
| Allows faster exploration of the hyperparameter space.     | Cannot easily model dependence on hyperparameters. |
| Provides online feedback during training.                  | Extrapolation models can sometimes be inaccurate.  |
| Enables smarter resource allocation.                       | Sensitive to noise in early learning curve points. |
## Models
#### LC-Net (Learning Curve Network)
- Make a neural network layer based on parametric learning curves.
- Also allow hyperparameters as inputs to the model.
- **Limitations**:
	- Still relies on parametric assumptions.
	- Hard to quickly adapt when new data arrives.
	- Training is challenging.
#### Sequence Models (e.g., Bayesian RNNs)
- Treat learning curves as sequences.
- Use RNNs (e.g., LSTMs) to predict next values.
- Use variational dropout for uncertainty estimation.
- Better generalization across different types of curves.


