#AdvancedDeepLearning #ComputerVision  
## Definition
- Subfield of [[Transfer Learning]]
- Domain adaptation is the process of improving model performance on a target domain by transferring knowledge from a related source domain for the same task, despite differences in data distribution.
- ==Domain adaptation used under the assumption of: Task remains the same while data distribution is different between source and target.==
- **What is Domain Shift?** 
	- Domain shift refers to the difference in data distributions between the source and target domains, which causes performance degradation when a model trained on one domain is applied to another.
- **How to Solve Domain Shift?** 
	- We address domain shift by aligning distributions or representations between domains using methods like importance sampling, adversarial alignment, or style translation.
## Types
- **Unsupervised Domain Adaptation** ([[Transfer Learning#Transductive transfer learning]])
	- Uses labeled data from the source domain and only unlabeled data from the target domain to adapt the model for the same task.
	- In the methods section, we focus primarily on this setting due to its practical relevance where target labels are often unavailable.
- **Semi-Supervised Domain Adaptation**
	- Leverages a small amount of labeled data from the target domain along with labeled source data to guide adaptation more precisely.
- **Supervised Domain Adaptation** ([[Transfer Learning#Inductive transfer learning]])
	- Both source and target domains have labeled data, and the goal is to adapt to target distribution differences while leveraging all available labels.
## Methods
#### Importance Sampling:
- **Solution Idea:**
	- This method adjusts the training data distribution by upweighting source samples that are more similar to the target domain.
	- It is useful when the source distribution covers the target distribution reasonably well but the model overfits to source-specific patterns.
- **Process:**
	1. Train a binary classifier $c(\text{src} \mid x)$ to distinguish source from target samples.
	2. Compute importance weights $$w(x) = \frac{1 - c(\text{src} \mid x)}{c(\text{src} \mid x)}$$
	3. Reweight or resample the source data according to $w(x)$.
	4. Train the task model on the reweighted or resampled source data.
#### Feature Alignment:
- **Solution Idea:**
	- This method aligns the feature distributions of source and target domains so that a shared classifier performs well on both.
	- It is effective when the distributions differ but the feature spaces are structurally similar.
- **Process:**
	1. Initialize a shared encoder $f_\theta$, task classifier $g_\theta$, and domain classifier $c_\phi$.
	2. Train the domain classifier to distinguish features from source and target.
	3. Use gradient reversal or domain confusion to encourage the encoder to produce domain-invariant features.
	4. Simultaneously optimize the encoder and task classifier to minimize target task loss.
- **Gradient Reversal:**
	- Uses similar architecture with [[Generative Adversarial Networks (GANs)]]
	![[graident-reversal.png]]
	- Gradient reversal treats domain classification loss normally during forward pass, but multiplies its gradient by $-\lambda$ during backprop:  
	  $$\frac{\partial L_c}{\partial \phi} \rightarrow -\lambda \frac{\partial L_c}{\partial \phi}$$
	- In domain adversarial training, the key idea is to learn domain-invariant features by **reversing the gradient** of the domain classifier during backpropagation. 
	- A **Gradient Reversal Layer (GRL)** sits between the encoder and the domain classifier. 
	- During the forward pass, it acts like an identity function, allowing features to flow normally. But during the backward pass, it **multiplies the gradient by a negative constant** $-\lambda$, effectively **flipping the direction** of the optimization signal. As a result, while the domain classifier tries to **minimize its own loss**, the encoder receives gradients that push it to **maximize that loss**. 
	- This adversarial setup forces the encoder to produce features that **confuse the domain classifier**, making it unable to distinguish between source and target domains—thus achieving domain alignment.
- **Optimize for 50/50 Guessing:**
	- The encoder is trained so that the domain classifier cannot reliably distinguish between domains (outputs close to 0.5).
	- The objective becomes minimizing:  
	  $$L_{\text{domain}} = -\frac{1}{2} \left( \log c_\phi(x) + \log(1 - c_\phi(x)) \right)$$
	- This leads to indistinguishable features across domains and better generalization.
#### Transferring Domain Style:
- **Solution Idea:**
	- This method focuses on translating the visual style of source inputs to match the target domain using image-to-image translation, rather than aligning features.
	- It's useful when feature alignment is difficult or low-level differences dominate (e.g., color, texture, resolution).
	![[transfering-domain-style.png|500]]
- **Process:**
	- Uses similar architecture with [[Generative Adversarial Networks (GANs)]]
	1. Train a generator $G$ to translate source domain samples to look like target domain samples.
	2. Use a discriminator $D$ to distinguish real target samples from generated ones.
	3. Train a task model on translated source samples using source labels.
- **Cyclic Consistency:**
	- Without constraints, the translation may not preserve content.
	- **Cyclic Consistency** enforces $x_S \rightarrow G(x_S) \rightarrow F(G(x_S)) \approx x_S$ and $x_T \rightarrow F(x_T) \rightarrow G(F(x_T)) \approx x_T$, ensuring meaningful mappings and preserving semantics.
## Domain Randomization
- **Goal:** Solve the "Sim2Real" gap by training on a massive variety of simulated environments.
- **Core Idea:** Instead of trying to match a specific target distribution, you **randomize** the source domain so much that the real world becomes just another variation.
- **Process:**
	- Randomize textures, lighting, camera positions, and object properties in the simulator.
	- If the model learns to solve the task across all these random variations, it becomes robust enough to generalize to the real world without explicit adaptation.
- **Difference from Adaptation:**
	- **Adaptation:** Moves the source and target distributions closer (Feature Alignment/Style Transfer).
	- **Randomization:** Expands the source distribution to "cover" the target distribution.
