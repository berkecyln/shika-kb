#AdvancedDeepLearning 
### Definition
- Self-Distillation is a form of [[Self-Supervised Learning]] where a model (student) learns from its own past predictions (teacher), without requiring ground-truth labels.
- The teacher and student share the same architecture (e.g., [[ViT]] or ResNet) but differ in parameters—typically the teacher is updated as an Exponential Moving Average (EMA) of the student.
	- **EMA**: At each step, the teacher weights are updated using a weighted average of the previous teacher weights and the current student weights:  
    $$
    \theta_t \leftarrow m \theta_t + (1 - m)\theta_s
    $$
    - where $m$ is a momentum parameter close to 1 (e.g., 0.996), making the teacher a **slow-moving ensemble** of past student models.
- The core idea is to **maximize agreement between different views** (augmentations) of the same image, producing stable and meaningful representations.
- Self-distillation solves challenges in [[Contrastive Learning]]:
	- It avoids the need for negative pairs, large batch sizes, and memory-heavy queues.
	- Prevents **representation collapse** (e.g., trivial constant outputs) by using:
		- **Centering**: Normalize teacher outputs by subtracting a running mean.
		- **Sharpening**: Apply low-temperature softmax to retain structure and avoid uniform predictions.
## Models
#### DINO
- DINO stands for **Self-Distillation with No Labels**, and it learns image representations by aligning the output distributions of two networks: student and teacher.
![[DINO.png|300]]
- **Core idea:** 
	- Let the student match the teacher’s output distribution for different augmentations of the same image, using cross-entropy loss.
- **Process**:
	- Apply two different augmentations to the same input image $x$, producing $x_1$ and $x_2$.
	- Pass $x_1$ through the student and $x_2$ through the teacher.
	- Compute softmax distributions over $K$-dimensional outputs and train the student to match the teacher using **self-distillation**:
		- The teacher’s knowledge is transferred by minimizing cross-entropy between their softmax-normalized outputs:
		  $$
		  \mathcal{L}_{\text{DINO}} = \min_{\theta_s} \ H(P_t(x), P_s(x)) = - \sum_{i=1}^K P_t^{(i)}(x) \log P_s^{(i)}(x)
		  $$
		  - with:
		  $$
		  P_s^{(i)}(x) = \frac{\exp(g_{\theta_s}^{(i)}(x)/\tau_s)}{\sum_{k=1}^{K} \exp(g_{\theta_s}^{(k)}(x)/\tau_s)}
		  $$
		  - where $\tau_s$ is a temperature parameter for smoothing the student’s predictions.
	- The teacher is updated via EMA of the student parameters:  
	  $$
	  \theta_t = m \theta_t + (1 - m)\theta_s
	  $$
		- This ensures the teacher evolves more smoothly, providing **stable and consistent targets** for the student during training since teacher provides target to student.
	- **Centering** (subtracting a running mean) and **sharpening** (low-temperature softmax) are used on the teacher outputs to stabilize training and avoid feature collapse.
- **Algorithm:**
![[din0_algorithm.png]]
#### iBOT:
- iBOT ( Image BERT Pre-Training with Online Tokenizer) extends DINO by combining **self-distillation** with **masked image modeling (MIM)**.
![[iBOT.png]]
- **Core idea:** 
	- Learn both **global** and **local** semantic representations using the ViT \[CLS\] token and masked patch tokens.
- **Process**:
	- Two augmented views of an image are generated: one for student and one for teacher.
	- The student predicts:
		- The teacher’s \[CLS\] token → global representation: $\mathcal{L}_{\text{CLS}}$ (Global Alignment Loss)
		    - Encourages the student’s \[CLS\] token to match the teacher’s, capturing **high-level semantic meaning** of the full image.
		    - Useful for tasks that rely on **global understanding**, such as classification.
		- The teacher’s masked patch tokens → local structure: $\mathcal{L}_{\text{MIM}}$ (Masked Image Modeling Loss)
		    - The student predicts the teacher’s output for masked patches, enabling learning of **fine-grained local features**.
		    - Helps model understand **spatial relationships** and detailed object structure.
	- Uses the same EMA mechanism as DINO to update the teacher weights.
#### DINOv2
- DINOv2 improves upon iBOT by integrating **prior insights from self-supervised methods** into a unified and scalable framework.
- **Core idea:** 
	- Train on a large, high-quality curated dataset to learn **general-purpose visual features** suitable for a wide range of downstream tasks (foundation model).
- **Process**:
	- Reuses the self-distillation setup (EMA teacher-student), with improved training stability and augmentation.
	- Trained on 142M curated images from 1.2B raw images via an automatic data pipeline (10× larger than ImageNet-21k).
	- DINOv2 representations generalize well across diverse image domains and tasks, setting new benchmarks in self-supervised image pretraining.
