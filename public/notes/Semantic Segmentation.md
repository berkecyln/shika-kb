#DeepLearning #ComputerVision 

## Definition:
- One of the main tasks of [[Convolutional Neural Networks]] and[[Computer Vision]]
- Assigns a class label to every pixel in an image. No distinction is made between instances of the same class.
- Do not differentiate between different instances of the same class.
- Consider the full scene context, i.e., object classes, location, and shape of all scene elements including the background.
![[Attachments/semantic_segmentation.png]]
- **Key Features**:
    - Focuses on understanding the overall scene structure.
    - E.g., Label all pixels as "sky," "road," or "person."
- **Applications**:
    - Scene parsing, medical imaging, and environmental monitoring.
- **Unsupervised Segmentation:** ^80e87c
	- It is possible to perform segmentation without pixel-wise labels by leveraging features from self-supervised models (like [[Self-Distillation#DINO|DINO]]).
	- **COMUS:**
	    - Combines **saliency masks** (to find objects) with **clustering in feature space**.
	    - Generates pseudo-labels based on these clusters.
	    - Trains a standard segmentation model on these pseudo-labels.
	- Demonstrates that deep feature representations (especially from self-supervised transformers) spontaneously cluster semantically related parts.
## Methods:
- Fully Convolutional Networks (FCNs):
	- Employ convolutional layers for both downsampling and upsampling.
	- Use skip connections to preserve spatial details.
- Downsampling techniques: Pooling or [[Dilated Convolution]].
- Upsampling techniques: Unpooling or [[Transposed Convolution]].
![[Attachments/fullly_convolutinal_layer.png]]