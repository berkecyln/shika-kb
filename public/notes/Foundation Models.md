#AdvancedDeepLearning 
## Definition
- Foundation Models are powerful, large-scale models trained on massive and diverse datasets using primarily [[Self-Supervised Learning]] methods. 
	- They predominantly use self-supervised learning because training on massive amounts of data would require labeling billions of tokens which is infeasible in practice.
- They are designed to be **adaptable** to a wide range of tasks and domains through fine-tuning or prompting.
- A foundation model is trained on **broad, uncurated data at scale**, enabling it to generalize across tasks.
- They typically use **self-supervised objectives** to learn without relying on manual labels, making them ideal for scaling.
- High-capacity architectures (like [[Transformers]]) are employed to support learning **rich, generalizable features**.
- These models are often reused across applications, reducing the need to train a new model for every new task.
- **Examples**:
	- **Language**: [[BERT]], [[GPT]]-3, GPT-4, LLaMA, Mixtral  
	- **Vision**: [[Self-Distillation#DINO|DINOv2]], MAE, Depth Anything  
	- **Vision-Language**:  [[Multimodal Deep Learning#^91d717|CLIP]] , [[Multimodal Deep Learning#^99bf5c|Flamingo]], GPT-4V  
	- **Audio**: Whisper, AudioGPT  
	- **Multi-modal (Action)**:  RT-1, RT-2, OpenVLA  

|                     | Machine Learning         | Deep Learning                     | Foundation Models                                               |
|---------------------|--------------------------|------------------------------------|-----------------------------------------------------------------|
| Data Requirement    | Moderate (labeled)       | Large labeled datasets             | Massive unlabeled + broad data                                 |
| Feature Design      | Manual                   | Learned from data                  | Emergent from multi-task/domain data                           |
| Model Scope         | Task-specific            | Application-specific               | Reusable across tasks and domains                              |
| Training Objective  | Supervised               | Mostly supervised                  | Mostly self-supervised                                          |
| Adaptability        | Low                      | Moderate                           | High — via prompting, fine-tuning, or adapters                 |
| Examples            | SVM, RF                  | ResNet, LSTM                       | GPT, CLIP, DINOv2, Whisper                                      |

- These capabilities make foundation models ideal for solving **open-ended**, **cross-modal**, and **resource-scarce** tasks.
- To make these general-purpose models useful for specific applications, various **adaptation strategies** are employed depending on the task, available data, and resource constraints.
## Adaptation Strategies
#### Probing and Fine-Tuning:
- **Idea**: Add a lightweight head on top of a frozen (or partially frozen) foundation model to adapt it to a new task. Probing tests the quality of pretrained features.
![[probing-and-finetuning.png|550]]
- **Process**:
	1. **Linear Probing**: Train only a linear classification head; backbone frozen.
	2. **Non-Linear Probing**: Train a deeper head (e.g., MLP); still with frozen backbone.
	3. **Adapter Training**: Insert adapter modules into the frozen backbone; only adapters and head are trained.
	4. **Full Fine-Tuning**: Fine-tune both the full backbone and the output head.
#### Adapters:
- **Idea**: Freeze the foundation model and inject **small learnable adapter modules** to modify or guide its internal representations.
![[adapters.png|550]]
- **Process:**
	1. Freeze all ViT weights.
	2. Add a **spatial prior module** to encode image-specific priors.
	3. Inject and extract features through **injector/extractor modules** connected via cross-attention.
	4. Only adapter layers are trained, keeping the base model unchanged.
#### Prompt Tuning: 
- **Idea**: Prepend **learnable prompt tokens** to the input and optimize only those, keeping the entire foundation model frozen.
![[prompttuning.png|550]]
- **Process**:
	1. Add prompt tokens to the input (e.g., image, text).
	2. Forward through the frozen backbone.
	3. Backpropagate only through the prompt embeddings.
	4. Learn **task-specific prompts** efficiently with low memory cost.
#### Zero-shot Prompting:
- **Idea**: Directly query the model using **natural language task descriptions** without any parameter updates.
- **Process**:
	1. Format the input with the task description (e.g., "Translate this text").
	2. Pass it to the model and get the output.
	3. No training or fine-tuning is performed.
	4. Highly flexible but accuracy depends on prompt quality.
#### In-context Learning:
- **Idea**: Teach the model during inference by **providing examples in the input** — no gradient updates needed.
- **Process**:
	1. Provide a few **input-output examples** along with the task description.
	2. The model infers patterns from these examples.
	3. Execute prediction for a new instance based on observed context.
	4. Works best for LLMs like GPT-4 that support long context windows.

### Summary Table

| Method                | When to Use                                  | Pros                                             | Cons                                           |
|----------------------|----------------------------------------------|--------------------------------------------------|------------------------------------------------|
| Linear/Non-linear Probing | Small data, quick evaluation               | Simple, fast                                      | Limited adaptability                          |
| Adapter Training      | Mid-size data, memory constraints            | Efficient, modular                               | Slightly lower performance than full tuning    |
| Prompt Tuning         | Mid-size data, NLP settings                  | Parameter-efficient, easy to implement           | Prompt tokens need careful training            |
| Full Fine-Tuning      | Large data, full task alignment needed       | Highest performance                              | Expensive and memory-intensive                 |
| Zero-shot Prompting   | No training data                             | No need for dataset or training                  | Lower accuracy, prompt engineering required    |
| In-context Learning   | Few-shot scenarios, fast deployment          | Fast, no updates                                 | Lower performance than tuning methods          |
