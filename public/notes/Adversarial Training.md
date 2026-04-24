#DeepLearning
## Definition:
- One of the [[Regularization]] methods specific to [[Deep Learning]]
- Adversarial training is a technique used to improve the robustness of models by augmenting the training data with **adversarial examples**.
	- Adversarial examples: Inputs that are specifically crafted to deceive the model.
- Adversarial changes act like a type of structured noise that specifically targets the model's weaknesses.
- Unlike random noise, adversarial noise is **worst-case noise**, designed to exploit model vulnerabilities. 
- Training with this type of noise results in a more robust model than training with random noise alone.
- Helps reduce overfitting by exposing the model to a broader and more challenging range of inputs during training.
- However creating adversarial example is computationally expansive.
## Process:
- **Generate Adversarial Examples**:
	- Slightly change the input data (e.g., images, text) in the direction of the model’s gradient, such that the change is unnoticed to humans but leads to incorrect predictions by the model.
	- Example of adversarial change: $$x_{\text{adv}} = x + \epsilon \times \text{sign}(\nabla_x J(x, y))$$
	     - $\epsilon \rightarrow$ magnitude of the perturbation
	     - $J(x, y)\rightarrow$ loss function
	     - $\nabla_x \rightarrow$ gradient with respect to the input
	    ![[Attachments/adversial_example.png]]
- **Train on changed Data**:
	- Add the adversarial examples to the training data.
	- Optimize the model to correctly classify both the original and adversarial inputs.
- Iterate over the process during training to continually improve robustness.