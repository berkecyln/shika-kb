#DeepLearning 
## Definition:
- **Meta-Learning**, or "learning to learn," trains models to adapt quickly to new tasks with minimal data or fine-tuning by optimizing their ability to generalize across multiple tasks.  
- It focuses on improving the **inductive bias** of a model to enhance performance across a distribution of tasks.  
	- Examples of inductive bias:  
		- Learning better architectures or hyperparameters.  
		- Learning good initial weights for faster adaptation.  
		- Learning an optimized loss or reward function.  
- Related to [[Multitask Learning]], **Continual Learning**, and **Online Learning**, as all involve handling multiple tasks or learning in dynamic settings.
![[Attachments/meta_learning.png]]
## Properties:
- **Task Distribution**:
	- Meta-learning assumes that tasks come from a distribution of related tasks $(\mathcal{T})$.
	- The model learns a meta-objective that enables fast adaptation to any task sampled from this distribution.
- **Few-Shot Learning**:
	- One primary goal of meta-learning is to enable effective learning on **few-shot tasks** (tasks with very limited labeled data, e.g., 1-5 examples per class).
- **Inner Loop vs. Outer Loop**:
	- **Inner Loop**:
		- The task-specific learning process.
		- Model adapts its parameters for a specific task.
	- **Outer Loop**:
		- The meta-learning process.
		- The model optimizes how well it adapts across tasks (e.g., initialization or learning strategy).
## Advantages:
- Enables **rapid adaptation** to new tasks with minimal data.
- Reduces the need for large-scale labeled data for each task.
- Generalizes across tasks from the same distribution, making it suitable for dynamic environments.
### Applications:
- **Few-Shot Learning**:
	- Learning new tasks or classes with limited labeled examples.
	- Example: Classifying new animal species with just a few images per species.
-  **[[Reinforcement Learning]]**:
	- Rapidly adapting to new environments or reward structures.

