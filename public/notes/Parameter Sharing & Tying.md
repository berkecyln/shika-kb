#DeepLearning 

One of the [[Regularization]] methods specific to [[Deep Learning]]
## Parameter Sharing
  - Parameter sharing is a type of [[Regularization]] method used in [[Neural Networks]] to reuse the same parameters (e.g., weights) across multiple parts of the network, reducing complexity and improving generalization.
  - A good implementation of this method: [[Multitask Learning]]
## Properties:
- **Implicitly Increases Training Data**:
	- Reusing parameters gives the effect of training on more data:
    - **[[Convolutional Neural Networks]]**: 
		- Use the same filters across the input image.
		- Without parameter sharing, each patch would need unique filters, increasing parameter count.
		- With parameter sharing, filters are shared, enabling feature detection invariant to translations.
    - **Recurrent Networks**: 
		- Apply the same weights across all time steps, capturing temporal patterns efficiently.
- **Encourages Generalization**:
	- Parameter sharing forces the network to learn regular patterns rather than overfitting to specific regions of the input.
	- Embeds **prior knowledge**, like translation invariance in CNNs or sequential dependencies in RNNs.
- **Efficient Resource Usage**:
	- Reduces memory costs by minimizing the number of parameters.
	- Controls the model’s capacity, ensuring it doesn’t grow excessively complex.

---
## Parameter Tying
- Parameter tying is a type of [[Regularization]] method in [[Neural Networks]] where certain parameters are constrained to have identical or similar values, reducing the model's complexity and encouraging generalization by enforcing shared representations.
- A good implementation of this method: [[Transfer Learning]]
## Properties:
- **Mechanism**:
	- A soft constraint is added to minimize the difference between the parameters of two networks or parts of a model:
    - Example: 
	    - If model A has parameters $\theta^{(A)}$ and model B has parameters $\theta^{(B)}$, the regularization term ensures similarity:
      $$
      \Omega(\theta^{(A)}, \theta^{(B)}) = \| \theta^{(A)} - \theta^{(B)} \|_2^2
      $$
- **Applications**:
	- **Model Similarity**:  
		- When training two networks (e.g., for similar tasks but on different data distributions), tying parameters aligns their learning processes.
		- Example: Tying weights of models trained for similar tasks across domains.
- **Advantages**:
	- **Reduces Overfitting**:  
		- Reduces the capacity of the model by limiting the differences between tied parameters.
	- **Improves Generalization**:  
		- Encourages shared representations across tasks or parts of the network.
	- **Enforces Task Symmetry**:  
		- Helps when tasks or parts of the network are inherently similar.
- **Limitations**:
	- May reduce model flexibility if the tied tasks or network parts are not closely related.
	- Over-restraining parameters could lead to underfitting.