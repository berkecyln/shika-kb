#DeepLearning 
==Important:== This file is not directly related to the subject but serves more as a guide on how to approach a [[Deep Learning]] problem.
### What Deep Learning Model Should I Apply?
- **Input Type Determines Model Choice**:
    - **Fixed-size vectors as input**:
        - Use a[[Multi-Layer Perceptrons (MLPs)]] with fully connected layers.
    - **Inputs with topological structure (e.g., images)**:
        - Use a [[Convolutional Neural Networks]] or [[Transformers]].
    - **Sequential data as input and output**:
        - Use a [[Recurrent Neural Networks]] such as [[LSTM]]/[[GRUs]] or a [[Transformers]].
---
### Recommended Practical Design Process:
- **Determine Goals**:
    - Clearly define performance metrics and objectives.
-  **Establish an End-to-End Pipeline**:
    - Build a simple, working prototype as early as possible.
    - For tasks similar to previously solved ones, reuse the same model type or transfer weights (e.g., pre-trained ImageNet features).
- **Diagnose and Debug Bottlenecks**:
    - Identify limiting factors in performance and systematically address them.
- **Incremental Improvements**:
    - Iterate through small changes:
        - Gather additional data.
        - Fine-tune hyperparameters.
---
## Debugging Strategies:
- **Fit a Tiny Dataset**:
	- If the model cannot overfit a small dataset, there may be:
		- Software bugs.
		- Issues in the optimizer.
	- Related technique: Feed random data as input to check output biases.
- **Visualize Inputs**:
    - Inspect the data after augmentations to ensure correct preprocessing.
- **Visualize Model Behavior**:
    - Directly analyze the model’s outputs:
        - View object detections or transcriptions.
        - Listen to generated audio samples.
    - Quantitatively measure performance (e.g., accuracy, log-likelihood).
- **Analyze Mistakes**:
    - Focus on the hardest examples for the model (e.g., misclassified samples).
-  **Monitor Activations and Gradients**:
    - Inspect histograms of activations and gradients:
        - Detect vanishing or exploding gradients.
        - Monitor how often ReLU activations are "off".
