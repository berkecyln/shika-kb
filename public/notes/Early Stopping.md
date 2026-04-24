#MachineLearning #DeepLearning 
## Definition:
- One of the [[Regularization]] methods
- It can be used for both [[Machine Learning]] and [[Deep Learning]] algorithms.
- Aims to improve generalization on test data by stopping before the model begins to overfit.
- Needs perpetual observation of the validation error.
## Process:
- Track the error on a validation set after each training iteration.
- Each time the validation error reaches a new minimum, save a copy of the current model parameters.
- Continue training until the validation error has not improved for a specified number of iterations.
- Once training stops, return the saved parameters with the lowest validation error, not the latest parameters.
![[early_stop.png]]