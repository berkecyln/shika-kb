#AdvancedDeepLearning 
## Definition
- DETR (DEtection TRansformer) reframes object detection as a set prediction problem, combining a [[Convolutional Neural Networks|CNN]] backbone with a [[Transformers|transformer]] encoder-decoder.
- One of the model type of [[Vision Transformers]].
- It eliminates the need for traditional object detection components like anchor boxes and non-maximum suppression.
- Predicts a fixed-size set of bounding boxes and class labels in parallel.
## Architecture
- DETR consists of 4 main components :![[detr.png]] ![[DETR-transformer.png|400]]
1. **CNN Backbone**
    - The input image of shape $(B,3,H,W)$ is passed through a CNN (e.g., ResNet) to extract visual features.
    - This produces a **feature map** of shape $(B, 2048, H/32, W/32)$, reducing spatial resolution while capturing high-level patterns.
2. **Transformer Encoder**  
    ![[detr-encoder.png|600]]
    - The feature map is **flattened into a sequence** of vectors, one per spatial position.
    - To preserve spatial layout, we **add 2D positional encodings** to each vector.
        - These tell the transformer where each feature came from in the original image.
        - It uses sine-cosine positional encodings.
    - The sequence is then passed through a **transformer encoder**, which allows every patch to interact with all others — building **context-aware features** that understand the whole image.
3. **Transformer Decoder with Object Queries**  
    ![[detr-decoder.png|600]]
    - The decoder takes a **fixed number of learned object queries** (typically 100).
        - These are trainable embeddings that serve as **slots for detecting objects**.
    - Through **cross-attention**, each query gathers information from the encoded image features — effectively searching for an object.
    - Through **self-attention**, queries communicate to avoid duplicate detections.
    - After decoding, each query becomes a **rich embedding** that reflects what it "saw" in the image.
4. **Prediction Heads**
    - Each query embedding is passed through a small **feedforward network (FFN)** to produce:
        - A **class prediction** (e.g., person, car, or "no object"), and
        - A **bounding box**.
    - The number of outputs is always fixed, regardless of how many objects are in the image.
    - During training, the **Hungarian matching algorithm** assigns each ground truth object to the most suitable query.
	    - We create one-to-one mapping from predictions to the ground truth: Bipartite Matching
        - Unused queries are trained to predict "no object."
## Process
- Trained in 2 steps:  
	1. Match ground truth and predictions (no backprop here).  
	2. Compute a loss using that assignment and perform the actual optimization step.  
- **Goal:** Predict a fixed-size set of objects (e.g., 100 predictions), then assign each one to a ground truth object (or "no object") using **optimal matching**.
![[detr-process.png]]
- **Step 1 — Forward Pass Through the Network**
	- The image passes through the full architecture:  
	- CNN -> Transformer Encoder -> Decoder + Object Queries -> Prediction Heads (FFNs).
	- This produces $N$ predictions (e.g., 100), each with:
		- A class probability distribution $\hat{p}_j$
		- A bounding box $\hat{b}_j = (x,y,w,h) \in \mathbb{R}^4$
- **Step 2 — Optimal Matching with Hungarian Algorithm**
	- To match ground truth objects $y_i = (c_i, b_i)$ to predictions $\hat{y}_j$, DETR minimizes a total matching cost:
	$$
	\hat{\sigma} = \arg\min_{\sigma \in S_M} \sum_{i=1}^M \mathcal{L}_{\text{match}}(y_i, \hat{y}_{\sigma(i)})
	$$

	- $\sigma$ is a permutation mapping ground truth boxes to predictions.
	- Solved using the **Hungarian algorithm** for optimal one-to-one assignment.
- **Step 3 — Compute Matching Loss**
	- Each matched pair $(y_i, \hat{y}_{\hat{\sigma}(i)})$ contributes the following loss:
	$$
	\mathcal{L}_{\text{match}} = -\mathbb{1}_{\{c_i \neq \varnothing\}} \log \hat{p}_{\hat{\sigma}(i)}(c_i) + \mathbb{1}_{\{c_i \neq \varnothing\}} \mathcal{L}_{\text{box}}(b_i, \hat{b}_{\hat{\sigma}(i)})
	$$

	- Combines **classification loss** and **bounding box regression loss** (e.g., L1 + GIoU).
	- Unmatched predictions are trained to output **"no object"**.
- **Step 4 — Backpropagation with Hungarian Loss**
	- Total loss across all matches:
	$$
	\mathcal{L}_{\text{Hungarian}}(y, \hat{y}) = \sum_{i=1}^M \left( -\log \hat{p}_{\hat{\sigma}(i)}(c_i) + \mathcal{L}_{\text{box}}(b_i, \hat{b}_{\hat{\sigma}(i)}) \right)
	$$
	- Backpropagation updates all parts of the model: decoder, encoder, and CNN backbone.
## Applications
- **[[Object Detection]]**: First transformer-based model to match CNN detectors in accuracy.
- **[[Panoptic Segmentation]]**: Extended in models like **Panoptic-DETR**.
- **Human Pose Estimation**: By modifying object queries.
- **End-to-End Detection**: No post-processing, no anchors — simple pipeline.
## Advantages & Disadvantages
| **Advantages**                                                    | **Disadvantages**                                     |
| ----------------------------------------------------------------- | ----------------------------------------------------- |
| Fully end-to-end: no anchors, no NMS                              | Slow training convergence                             |
| Clean and modular transformer architecture                        | Struggles with detecting small objects                |
| Uses set prediction to avoid duplicate boxes                      | Requires high compute for large inputs                |
| Leverages 2D positional encoding for spatial awareness            | Limited to fixed number of object queries             |
| Easy to extend for segmentation, tracking, or multi-task learning | Not as mature as region-based methods in some domains |

