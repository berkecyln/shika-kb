#ComputerVision 
## Definition
- Most traditional [[Structure from Motion]] methods depend on parallax, which is the displacement of an object between two images.
- However, in 3D vision with [[deep learning]], we are not only bound to that; we can use the image itself to reconstruct depth.
- Training 3D vision networks in DL is a bit different compared to traditional methods:
	- They require much more data.
	- Most of the time, they require RGB images with corresponding ground truth depth maps.
	- Synthetic data is not very useful here, unlike in [[Optical Flow with Deep Learning]].
		- Reason: In optical flow, the important thing is the motion, not the objects or context of the scene. However, in 3D vision, the assets used and their context (like shape priors) are important for learning.
- One of the first works using this method was the Eigen et al. 2014 basic [[Encoder Decoder]] network.
## Models:
- ==Important:== The basic encoder-decoder setup is not really useful for structure from motion because the network basically ignores the second image and does not learn motion parallax. This is basically equal to giving the second image as full black.
	- This is because [[Convolutional Neural Networks]] are designed for pattern recognition, not for geometric matching.
	- So, most of the models below explicitly teach parallax to the network so it is forced to consider or use that knowledge.
#### DeMoN: Depth and Egomotion for two views
- **Core Idea:**
	- Instead of just stacking images, this model is designed to explicitly learn the geometric relationship between two views.
	- It solves the "lazy network" problem by including an optical flow estimation step inside the network, which forces it to look at pixel motion.
	- It mimics the traditional optimization process by using an iterative refinement loop (like a learned solver).
- **Architecture:** ![[demon.png]]
	- **Bootstrap Net:** This is the first block. It takes the image pair and makes an initial guess for the depth and camera motion.
	- **Iterative Net:** This block runs in a loop (usually 3 times). It takes the previous guess, computes the optical flow and error, and refines the depth and motion estimates.
	- **Refinement Net:** Finally, this block upsamples the result to give a high-resolution depth map.
	- Throughout the process, the network predicts three main things: depth, camera motion ($r, t$), and optical flow.
#### DeepTAM: Multi-frame tracking and mapping
- **Core Idea:**
	- This is a learned version of real-time SLAM (Simultaneous Localization and Mapping)
	- It splits the problem into two separate networks: 
		- one for **Tracking** (finding where the camera is)
		- one for **Mapping** (building the depth map)
	- It uses a "Keyframe" approach, where the system tracks the current camera view relative to a fixed reference image (keyframe) to prevent drift.
	- It is the deep learning version of the [[Structure from Motion#DTAM (Dense Tracking and Mapping)|DTAM]]
- **Architecture:** ![[deeptam.png]]
	- **Tracking Network:**
		- Inputs: A Keyframe (image + depth) and the Current Image.
		- The network renders a "Virtual Keyframe" using the current pose estimate and compares it to the actual input.
		- It outputs a pose update ($\delta\xi$) to fix the error, making the tracking robust even if the initialization is bad.
	- **Mapping Network:**
		- This part takes the tracking information and updates the depth map for the scene.
		- It is designed to handle noise and inaccurate poses better than classical methods.
#### NeRF: Neural Radiance Fields
- **Core Idea:**
	- Instead of storing a 3D mesh or point cloud, NeRF represents the scene as a continuous mathematical function inside a small neural network (MLP).
	- It learns to estimate the density (how solid a point is) and color of any point in space.
	- Produces really high quality 3D images
	![[nerf_idea.png]]
	-  ==Important==: This is not reconstruction of a full scene geometry but view interpolation.
		- It does not generalize to new scenes; every unique scene requires retraining the network from scratch.
- **Architecture:** ![[nerf.png]]
	- **Input:** The network takes a 5D coordinate: 3D position ($x, y, z$) + 2D viewing direction ($\theta, \phi$).
	- **MLP Network:** A fully connected network ($F_{\theta}$) processes these coordinates.
	- **Output:** It spits out the RGB color and Volume Density ($\sigma$) for that exact point.
	- **Volume Rendering:** To create an image, the system shoots rays through pixels. It samples points along the ray, runs them through the MLP, and sums up the color and density (math similar to ray tracing).
	- **Loss:** The rendered pixel is compared to the ground truth image pixel to train the weights.
#### Gaussian Splatting:
- **Core Idea:**
	- A method to represent radiance fields without a neural network, allowing for extremely fast rendering.
	- Instead of querying a network for every point on a ray (like NeRF), it represents the scene as a cloud of 3D Gaussians (fuzzy blobs).
	- Not a Deep Learning based method and not a new idea, but it replaced NeRF since it has fast real-time rendering, popularized by Kerbl et al. 2023.
- **Architecture:** ![[gaussian_spaltting.png]]
	- **Initialization:** It starts with a sparse set of points (usually from a classical SfM algorithm like COLMAP).
	- **3D Gaussians:** Each point is turned into a 3D Gaussian with learned parameters: position, shape (covariance), opacity, and color (spherical harmonics).
	- **Adaptive Density Control:** During optimization, it adds more Gaussians where detail is missing and removes them where they are not needed.
	- **Rasterizer:** A fast differentiable tile rasterizer projects (splats) these 3D blobs onto the 2D screen to create the image.
#### DUST3R:
- **Core Idea:**
	- A "Structure from Motion" approach that treats the problem as a pure regression task using [[Transformers]].
	- It does not need camera intrinsics or poses as input. It outputs a "Pointmap" which gives the 3D coordinate for every pixel in the image directly.
	- It solves the correspondence problem implicitly using the attention mechanism in the transformer.
- **Architecture:** ![[dust3r.png]]
	- **ViT Encoder:** Each image is fed into a [[Vision Transformers]] (ViT) with shared weights to extract features.
	- **Transformer Decoder:** The features from both images interact here. The attention layers allow the network to "match" parts of Image 1 to Image 2.
	- **Heads:** The network splits into two heads. One outputs the **Pointmap** (3D coordinates $X$) and the other outputs a **Confidence** map ($C$).
	- **Output:** The result is two dense 3D point clouds aligned in a common coordinate frame.
#### VGGT: Visual Geometry Grounded Transformer
- **Core Idea:**
	- Ideally, this is a scaled-up version of [[3D Vision with Deep Learning#DUST3R|DUST3R]] that works on long videos instead of just pairs.
	- It is trained on massive datasets to become a "[[Foundation Models]]" for geometry.
	- It tracks points and estimates geometry simultaneously over time.
	- It is a scaled version of DUST3R done by Meta.
- **Architecture:** ![[vggt.png]]
	- **Input Tokenization:** It takes video frames and adds a special "camera token" to represent the camera info.
	- **Alternating Attention:** It uses a transformer with two types of attention layers repeated $L$ times:
		- **Frame Attention:** Looks at features within the same image (spatial understanding).
		- **Global Attention:** Looks at features across different video frames (temporal tracking).
	- **Heads:** At the end, it has multiple output heads to predict Cameras, Depth maps, Point maps, and Tracks all at once.
## Self Supervised Learning in 3D Vision
- Self-supervised learning is possible and used via videos with egomotion (camera moves so extrinsic changes) in static scenes.
- These are mostly videos like walking or nature videos that are considered "boring" because nothing in the scene moves except the camera.
- These videos consist of a variety of depth and motion, so they give a good signal. This was used in Spencer et al. 2023 with the SlowTV dataset.
- This is achieved via **Photometric Error:** $$\mathcal{L_{rec}}=\sum_p \min_k \mathcal{{L_{ph}}}(I_t,I_{t+k}^`)$$
	- $\sum_p \rightarrow$ This means we sum the error over every single pixel coordinate $p$ in the image.
	- $\mathcal{{L_{ph}}}(\dots) \rightarrow$ This is the photometric loss function. It measures the difference in color or brightness between the original pixel and the warped pixel.
	- $I_t \rightarrow$ This represents the pixel value (color) in the current frame (Target).
	- $I_{t+k}^`\rightarrow$ This represents the pixel value in the neighboring frame (Source) that has been "warped" or projected to look like it's in the current frame.
- Each pixel ($p$) in the sum can be formalized as: $$p^`_{t+k} =K\hat{P}_{t+k}D_t(p_t)K^{-1}p_t$$
	- $p_t$ is the 2D pixel coordinate in the current image.
	- $K^{-1}$ is the inverse camera matrix. It converts the 2D pixel into a 3D ray.
	- $D_t(p_t)$ is the predicted depth. It tells us how far along that ray the object is, giving us a 3D point.
	- $\hat{P}_{t+k}$ (or Pose) is the predicted camera motion (rotation/translation). It moves the 3D point to the new camera position.
	- $K$ projects that moved 3D point back onto the 2D screen of the second image.
- So in this setup, all parameters (depth, motion) are predicted by the network, but you can give intrinsics if you have them and condition over them for more stabilization.
## 3D Hand Pose from Single Images
- This is also a 3D task, but it is a little bit different than reconstruction; it is more focused on lifting 2D detections to 3D space.
- **Core Idea:**
	- The goal is to take a single RGB image and find the 3D skeleton of the hand.
	- Since a single image is ambiguous (many 3D shapes can look like the same 2D shape), the network relies on learned priors about valid hand shapes.
	- It breaks the problem down: first find where the hand is in 2D, then "lift" that 2D shape into 3D.
- **Architecture:** ![[hand_base.png]]
	- **HandSegNet:** The first network simply segments the hand to find where it is in the image.
	- **Crop and Resize:** The image is cropped around the hand so the next network focuses only on the hand.
	- **PoseNet:** This network detects the 2D keypoints (knuckles, fingertips) on the cropped image.
	- **Lifting to 3D:** The final stage (PosePrior) splits the task into two heads:
		1.  **Viewpoint Head:** Estimates the camera angle relative to the hand.
		2.  **Canonical 3D Head:** Estimates the 3D shape of the hand in a standard, neutral orientation.
	- **Reconstruction:** It combines the canonical shape and the viewpoint rotation to give the final 3D hand pose.
- **Data & Ground Truth Generation:** 
	- **Synthetic Data:** 
		- One way to get training data is using synthetic renderings (computer-generated characters)
		- This gives perfect labels but might look different from reality
	- **Real Data (Multiview Setup):** 
		- Creating ground truth for real hands is hard due to self-occlusion (fingers hiding each other). 
		- Zimmermann et al. (2019) solved this with a special setup
		![[hand_zimmerman.png]]
		- **Multiview Rig:** 
			- They used a cage with multiple cameras. 
			- Having multiple views helps resolve depth ambiguities and occlusions that are impossible to see in a single view
		- **Iterative Refinement:** 
			- They fit a hand shape model to the data and used manual refinement to handle difficult cases like self-occlusion 
		- **Green Screen:** 
			- The setup used a green screen so they could paste the hands onto many different backgrounds. 
		- This diversity makes the network generalize much better to unseen data compared to just having a large number of images with similar backgrounds