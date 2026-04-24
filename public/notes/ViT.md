#AdvancedDeepLearning
## Definition
- ViT (Vision Transformer) is the first pure [[transformers|transformer]] architecture applied directly to images without convolution.
- It treats an image as a **sequence of non-overlapping fixed-size patches**, analogous to tokens in text.
- Enables global self-attention over the entire image from the very first layer.
- One of the foundational models under the broader class of [[Vision Transformers]].
- **Interpretability with Attention Maps**:  
	- Self-attention weights in ViT can be visualized to show which parts of the image the model is focusing on. 
	- The attention patterns of the `[CLS]` token, especially in the final layers, highlight regions most relevant to the prediction. 
	- This gives insight into why certain decision was made, enhancing model interpretability.
	![[visial-attention-map.png|500]]
## Architecture
- The architecture follows the standard transformer encoder design but adapted to image input. 
![[vits.png]]
- The components in the diagram work as follows:
1. **Image to Patch Embedding**
	- The input image is divided into **fixed-size non-overlapping patches** (e.g., 16×16 pixels).
	- Each patch is **flattened** into a 1D vector.
	- These vectors are passed through a **linear projection** (i.e., a fully connected layer) to convert them into **patch embeddings** of fixed dimension D.
2. **Position Embedding**
	- Since the transformer lacks spatial inductive bias, **learned positional embeddings** are added to each patch embedding to retain information about patch location.
	- This gives the model some spatial awareness of how patches relate spatially.
3. **Class Token \[CLS\]**
	- A special **learnable classification token** \[CLS\] is added to the start of patch embedding sequence.
	- During processing, this token **gathers global context** by attending to all other patches.
	- After the final transformer layer, this token is used as the **image representation** and passed to the classification head.
4. **Transformer Encoder**
	- A stack of standard **transformer encoder blocks** 
		- multi-head self-attention + MLP + LayerNorm + residuals
	- Each patch (and the class token) can attend to all others in the sequence, allowing **global feature interactions** at every layer.
5. **MLP Head**
	- The output of the \[CLS\] token is passed to an MLP classifier head for **prediction**.
## Applications
- **Image Classification**: 
	- Achieves SOTA results when pretrained on large datasets (ImageNet-21k, JFT-300M).
- **Transfer Learning**:
    - Pretrain ViT on large-scale data, then fine-tune on smaller target tasks.
    - Often only the classifier head is fine-tuned, with the encoder frozen.
- **Representation Learning**: 
	- Used in self-supervised frameworks (e.g., DINO, CLIP, MoCo).
- **[[Object Detection]] & [[Semantic Segmentation]]**: 
	- ViT backbones are used in models like [[DETR]].
- **Multimodal Learning**: 
	- Combined with text transformers in models like CLIP for image-text understanding.
## Advantages & Disadvantages
| **Advantages**                                                        | **Disadvantages**                                                                  |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Captures **global relationships** across patches from the first layer | Requires **large-scale datasets** for effective training                           |
| Architecture is **modular and scalable**                              | **Computationally expensive** (quadratic attention, especially on high-res inputs) |
| Performs well in **transfer learning** scenarios                      | Less efficient during **inference** compared to CNNs                               |
| Suitable for **self-supervised and multimodal learning**              | **Lacks inductive biases** like locality or translation equivariance               |
| Attention maps offer **transparency and interpretability**            | Needs **positional encoding** to retain spatial information                        |

