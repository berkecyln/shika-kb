#AdvancedDeepLearning 
## Definition
- **Vision Transformers (ViTs)** adapt the standard [[Transformers]] architecture—originally designed for sequential text—to visual inputs such as images or videos.
- Instead of processing sequences of words or tokens, ViTs operate on **fixed-size image patches** (e.g., 16×16 pixels), each treated as a token in a sequence.
- These patches are flattened and linearly projected into embeddings, preserving spatial dimensions through positional encodings.
- Vision Transformers enable:
    - Global self-attention
    - **Flexible and scalable modeling** that is not tied to local kernels or grids like in CNNs.
- Unlike CNNs, ViTs lack built-in **inductive biases** like translation equivariance and locality, so they:
	- Since in ViTs, Every patch token attends to every other token and we dont have weight sharing we losa the locality and biases of fixed kernels.
    - Often require larger datasets and longer training.
    - Can outperform [[Convolutional Neural Networks|CNNs]] when pretrained on large-scale data and fine-tuned appropriately.
## Models
- **[[iGPT]]**:  
    - A transformer trained on images as sequences of pixels, inspired by GPT-style autoregressive modeling.
    - **Core features**:
        - **Autoregressive modeling** – Predicts next pixel based on previous ones.
        - **Pixel sequences** – Flattens images like text sequences.
        - **Unsupervised learning** – Learns without labels, useful for pretraining.
- **[[ViT]]** (Vision Transformer):  
    - The first pure transformer architecture for images, treating patches as tokens.
    - **Core features**:
        - **Patch embeddings** – Splits image into fixed-size patches and embeds them.
        - **Positional encoding** – Adds spatial info lost during patch flattening.
        - **Special token\[CLS\]** – Allows full image context by gathering global context via attending to all other patches.
- **[[Swin Transformer]]**:  
    - A hierarchical vision transformer with local attention that shifts between windows.
    - **Core features**:
        - **Window-based attention** – Computes attention locally for efficiency.
        - **Shifted windows** – Enables cross-window interactions across layers.
        - **Hierarchical structure** – Builds spatially reduced feature maps like CNNs.
- **[[DETR]]** (DEtection TRansformer):  
    - A transformer-based object detector that formulates detection as set prediction.
    - **Core features**:
        - **Encoder-decoder structure** – Applies full transformer stack to image features.
        - **Object queries** – Uses learnable queries to predict object boxes.
        - **Hungarian Matching** – Avoids duplicate predictions by matching with ground truth using bipartite matching.
- **[[TrackFormer]]**:  
	- Extends DETR for object tracking by modeling temporal continuity with transformers.
    - **Core features**:
        - **Track queries** – Carries tracking identity across frames.
        - **Spatiotemporal attention** – Models across time as well as space.
- **[[Point Transformer]]**:  
    - A transformer architecture tailored for point cloud processing.
    - **Core features**:
        - **Point-wise self-attention** – Learns relationships between 3D points.
        - **Permutation invariant** – Handles unordered point sets.
        - **Local geometric encoding** – Captures spatial relations without a grid.
- **[[Adapting ViT to Video]]**:  
    - Techniques to extend ViTs from image to video by modeling temporal information.
    - High computational complexity due to multi-headed self-attention across all tokens.
    - **Solutions**:
	    - Solution 1: Spatio-temporal attention
	    - Solution 2: Factorised Encoder
	    - Solution 3: Factorised Self-Attention
	    - Solution 4: Factorised Dot-Product Attention
## SOTA
- **ViT** is often preferred over more advanced architectures like **Swin Transformer** when large-scale pretraining is available.
- **CNNs** are better suited for training **from scratch on small datasets** due to their strong inductive biases.
- The most common strategy is to fine-tune a **pretrained ViT** on a downstream task.
- For **resource-constrained environments** **CNNs** remain the practical choice due to lower compute and memory requirements.

| **Feature**         | **CNN**                                                                 | **ViT**                                                                 | **Swin Transformer**                                                        |
|---------------------|-------------------------------------------------------------------------|-------------------------------------------------------------------------|------------------------------------------------------------------------------|
| **Input Processing**| Processes grid-like data (e.g., images)                                 | Splits image into fixed-size patches                                   | Further splits patches into non-overlapping windows                         |
| **Feature Extraction** | Hierarchical feature extraction through convolutions                | Global attention across all image patches                               | Local and global attention through shifted windows                          |
| **Receptive Field** | Limited by kernel size, increases with depth                            | Global from the start                                                   | Starts local, gradually increases                                            |
| **Scalability**     | Scales well for various image sizes                                     | Fixed input size, challenging for high-resolution images               | Efficiently handles various image sizes and resolutions                     |
| **Inductive Bias**  | Strong inductive bias for local and translation-invariant features      | Weak inductive bias, relies more on data                                | Combines benefits of CNNs and ViTs                                           |
## Advantages & Disadvantages

| **Advantages**                                                         | **Disadvantages**                                                                 |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Global context via self-attention                                      | Data-hungry                                                                       |
| Flexible architectures – decoupled from grid structure (unlike CNNs)   | Computationally expensive, especially with global attention ($O(N^2)$ complexity) |
| **Unified modeling** – same architecture used for text, images, videos | **Lacks strong inductive biases** (e.g., locality, translation equivariance)      |
| **Better scalability** with model size and compute                     | **Slow convergence** compared to CNNs without pretraining                         |
| **Easier to model long-range dependencies**                            | **Requires careful design** to be competitive on smaller datasets                 |
| **Compatible with multimodal learning** (text-image models, etc.)      | Some variants (like ViT) **perform poorly without heavy regularization**          |