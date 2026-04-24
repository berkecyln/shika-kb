#AdvancedDeepLearning  
## Definition
- **What is Continual Learning?** 
	- Continual learning refers to the ability of a model to learn from a stream of tasks over time without forgetting previously acquired knowledge.
	- It extends the ideas of [[transfer learning]] and online learning by focusing on adaptability and retention in non-stationary environments, where tasks evolve and memory is limited.
- **Key Objectives:**
	- Design models that can learn new tasks without storing all past data explicitly.
	- Prevent uncontrolled growth in model size or computation as tasks accumulate.
	- Ensure rapid adaptation to new tasks and recovery from performance drops after task switches.
- **Key Challenges:**
	- Prevent catastrophic forgetting, where learning new tasks interferes with or overwrites past knowledge.
	- Maintain sufficient plasticity to allow continuous learning over time.
	- Achieve both forward transfer (new tasks benefit from past learning) and backward transfer (new tasks improve past task performance).
## Types
#### Regularization Based:
- **Idea:**
	- Introduces constraints in the loss function to preserve important weights or behaviors from previous tasks.
	- Prevents drastic parameter changes using task-specific regularization.
	- Example: A robot learning to pour water without forgetting how to grasp a cup.
- **Methods**:
	- **Weight Regularization:** 
		- Adds penalties when important parameters from previous tasks change too much.
		- Used to stabilize weights that were critical for past performance (e.g., EWC).
	- **Function Regularization:** 
		- Keeps the output or behavior of the model similar for old tasks.
		- Ensures the model still behaves similarly on previous data (e.g., LwF).
#### Replay Based:
- **Idea:**
	- Stores or reconstructs data from past tasks to replay during training of new ones.
	- Helps the model retain past knowledge by re-exposing it to older examples.
	- Example: Remembering old classes during image classification by mixing in past samples.
- **Methods**:
	- **Experience Replay:** 
		- Stores a small buffer of actual past data to train jointly with new tasks.
		- Mimics joint training without storing the full dataset.
	- **Generative Replay:** 
		- Uses a generator to create synthetic examples from past tasks.
		- Replaces stored data with generated samples to approximate the old distribution.
	- **Future Replay:** 
		- Selects or generates representative future-like samples during current training.
		- Aims to preserve flexibility for unseen tasks while still mitigating forgetting.
#### Optimization Based:
- **Idea:**
	- Modifies the optimization process to prevent new learning from interfering with old knowledge.
	- Adjusts gradients or learning dynamics to protect past task performance.
	- Example: Controlling how gradients from new tasks affect previously learned decision boundaries.
- **Methods**:
	- **Gradient Projection:** 
		- Projects new gradients orthogonally to old task gradients to reduce interference.
		- Ensures updates don’t harm performance on prior tasks (e.g., GEM).
	- **[[Meta Learning]]:** 
		- Trains the model to learn how to learn across tasks by optimizing for adaptability.
		- Helps the model rapidly adjust to new tasks while preserving past knowledge.
#### Architecture Based:
- **Idea:**
	- Dynamically adjusts the model structure to isolate task-specific information.
	- Adds new components or reuses modules in a way that reduces interference.
	- Example: Expanding a neural network with new branches for new tasks.
- **Methods**:
	- **Parameter Allocation:** 
		- Allocates different weights for each task to avoid shared interference.
		- Separates parameters per task to prevent forgetting (e.g., PNN).
	- **Model Decomposition:** 
		- Decomposes the model into shared and task-specific parts.
		- Reuses shared structure while isolating task-specific updates.
	- **Modular Network:** 
		- Constructs or selects modules that are composed dynamically for each task.
		- Encourages compositional reuse while preserving performance on prior modules.
