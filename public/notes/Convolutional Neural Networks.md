#DeepLearning 
## Definition:
-  A type of [[Neural Networks]] mostly used in Computer Vision.
- A base method and structure to extract features is named as [[Convolution]] (Convolutional Layer)
- Very good representation and explanation of this subject is can be seen [here](https://cs231n.github.io/convolutional-networks/#conv)
- Our explanations are based on ConvNet Implementation of CNNs
	- In ConvNet = stack of [[Convolution|convoltional]] + pooling + fully connected layer
- **Applications:**
	- **[[Object Detection]]**: Identifying and locating objects in an image.
	- **[[Semantic Segmentation]]**: Partitioning an image into meaningful regions (e.g., background vs. object).
	- **[[Instance Segmentation]]**: Detect and delineate distinct objects of interest in the image.
	- **[[Panoptic Segmentation]]**: Combines semantic segmentation and instance segmentation
		- Labels each pixel and provides object boundaries.
	- **Autonomous Driving**: Detecting lanes, vehicles, and pedestrians for self-driving cars.
	- **Image Captioning**: Generating textual descriptions of images.
	- **Human Pose Estimation**: Identifying and tracking human body joints and positions.
	- **Weather Forecasts**: Analyzing satellite imagery for predicting weather patterns.
	- **Reinforcement Learning**: Using visual input for decision-making tasks in environments.
	- **Optical Flow Estimation**: Tracking motion between two consecutive video frames.
## Architectures:
### Fukushima's Neocognition (1980)
- Introduced by Kunihiko Fukushima as the "Neocognitron."
- It was an early hierarchical neural network inspired by the visual cortex, designed for pattern recognition tasks.
- Pioneered the idea of **shared weights** and **spatial hierarchies**, foundational concepts for modern CNNs.
- No successful implementation for engineers.
### LeNet-5 (1998) 
- Developed by Yann LeCun for handwritten digit recognition (e.g., MNIST dataset).
- Introduced convolutional layers, [[Pooling]] layers, and a fully connected layer (like [[Multi-Layer Perceptrons (MLPs)]]) in a structured, trainable architecture.
- Demonstrated the practical use of CNNs for real-world tasks, especially in character recognition.
- **Architecture:**
	- CONV -> Pool -> CONV-> Pool -> CONV -> FC -> FC
	- Average Pooling used
	- Tanh activation function used
	- CONV layers use "valid convolution" -> reduce the size (height, weight)
### AlexNet (2012)
- Created by Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton.
- Marked a breakthrough in deep learning with its success in the ImageNet Large Scale Visual Recognition Challenge (ILSVRC), achieving record-breaking accuracy.
- Introduced key innovations:
    - **ReLU activation functions** for faster training.
    - **Dropout** for regularization.
    - Used **GPUs** to accelerate training on large datasets.
	    - Parallelism method in [[Grouped Convolution]] 
- Popularized deep CNNs and set the stage for modern deep learning applications.
- **Architecture:**
	- CONV -> NORM -> POOL -> CONV -> NORM -> POOL -> CONV -> CONV -> CONV -> POOL -> FC -> FC -> FC -> Softmax
	- Average Pooling used
	- ReLU activation function used
	- [[Normalization Layers]] used
	- [[Dropout]] used
	- Heavy [[Data Augmentation]] used
### VGGNet (2014)
- Developed by Simonyan and Zisserman.
- Deep networks with small filters.
- **Key innovation:** 
	- Replaced large convolution filters $(7 \times 7)$ with smaller $3 \times 3$ filters stacked deeper, improving computational efficiency and representational capacity.
	![[VGGNet.png]]
- **Architecture:**
    - CONV -> CONV -> POOL -> CONV -> CONV -> POOL -> ... -> FC -> FC -> Softmax
    - Small 3×3 filters and 2×2 MaxPooling layers.
    - **Variants**: VGG16 (16 layers) and VGG19 (19 layers).
    - Fully connected layers with 4096 neurons in early versions.
- **Features**:
    - Large number of parameters (~140M).
    - Computationally expensive and memory-intensive.
    - Primarily used for image classification tasks.
### U-Net (2015)
- Developed by Ronneberger et al.
- Originally created for biomedical image segmentation.
- ![[UNet.png]]
- Consist of contracting and expanding path.
- Uses up-convolutions to increase the resolution of the previous layers.
- Skip connections link features from the contracting path to the expanding path by concatenating them.
- Use [[1x1 Convolution]] in final layer to generate the final segmentation.
- Use [[Data Augmentation]]
- **Architecture:**
    - (CONV -> CON -> Max Pool) x4 -> (CONV -> CONV -> Up-CONV) x4 -> CONV -> CONV -> 1x1 CONV
    - Skip connections between contracting and expanding layers.
    - $1 \times 1$ convolutions used in the output for segmentation masks.
### ResNet (2015)
- Introduced by He et al., 
- Achieve state-of-the-art performance in image classification (ImageNet) and object detection.
	-  Outperformed human performance on ImageNet.
- Key innovation: **Residual connections** (skip connections) to mitigate the vanishing gradient problem, enabling very deep networks.
- **Architecture:**
	![[resnet_34.png]]
	- CONV -> CONV -> RESIDUAL BLOCK -> RESIDUAL BLOCK -> POOL -> FC -> Softmax
	- Residual Block: Identity mapping H(x) = F(x) + x.
		- ![[residual_block.png]]
	- Variants:
		- ResNet-18, ResNet-34, ResNet-50(use bottleneck block), ResNet-101, ResNet-152.
			- ![[bottleneck_block.png]]
		- **ResNext** they focus on efficiency since it already surpass human performance
			- Increase the width of a residual block by introducing parallel pathways
			- ![[resnext.png]]
		- **DenseNet** they focus on efficiency since it already surpass human performance
			- Dense block, where each layer is connected to all later layers.
			- Shallow 50-layer can outperform ResNet-152.
			- ![[densenet.png]]
	- Use [[Normalization Layers#Batch Normalization]]
	- Only single [[Multi-Layer Perceptrons (MLPs)|Fully Connected Layer]] at the end.
### MobileNets (2017)
- Developed by Google for efficient deep learning on mobile devices.
- Key innovation: **[[Depthwise Separable Convolutions]]** to reduce computations.
- **Architecture:**
    - CONV -> Depthwise CONV -> Pointwise CONV -> POOL -> FC -> Softmax
    - Each Depthwise Separable CONV splits the convolution operation into:
        - **Depthwise CONV**: Apply filters per channel.
        - **Pointwise CONV**: $1 \times 1$ convolution to combine channel-wise outputs.
- **Features**:
    - Lightweight with fewer parameters and FLOPs.
    - Variants: MobileNetV1, MobileNetV2 (introduced bottleneck layers), MobileNetV3.
### EfficientNet (2019)
- Introduced by Tan and Le, leveraging **Neural Architecture Search (NAS)** to design a family of models with optimal scaling.
![[efficentmet_scaling.png]]
- Key innovation: **Compound Model Scaling**:
    - Scales **depth**, **width**, and **resolution** in a balanced way.
- Outperforms traditional CNNs (e.g., ResNet) with fewer parameters.
- High accuracy and efficiency for tasks like image classification.
![[efficentnet.png]]
## Comparison:
| Model        | Key Innovation                        | Application                            |
| ------------ | ------------------------------------- | -------------------------------------- |
| LeNet-5      | Early CNN for digit recognition       | Handwritten digit recognition          |
| AlexNet      | ReLU, Dropout, Data Augmentation      | Image classification                   |
| VGGNet       | Small filters, deep architecture      | Image classification                   |
| U-Net        | Encoder-Decoder with skip connections | Image segmentation                     |
| ResNet       | Residual connections for deeper nets  | Image classification, object detection |
| MobileNets   | Depthwise Separable Convolutions      | Mobile and low-power devices           |
| EfficientNet | Compound Scaling                      | Image classification                   |
![[cnn_comparision.png]]
