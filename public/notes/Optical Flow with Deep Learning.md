#ComputerVision 
## Definition
- Latest and SOTA method of [[Optical Flow]] in [[Computer Vision]]
- Instead of defining a mathematical energy function and solving optimization equations at runtime (like Horn-Schunck), we train a [[Convolutional Neural Networks|CNN]] to look at two images and directly predict the flow field $(u,v)$.
- The main requirement to make this possible is having a massive training data which is a really hard to get in optical flow area.
    - To bypass gathering real data and labeling them for ground truth optical flow maps researchers used synthetic data like "Flying Chair Dataset".
    - This data set was not realistic but has good features that explains optical flow maps to networks and it worked even better than real datasets so here we favor usefulness over realism.
- These method require training which is GPU heavy operation however once they are trained their inference time are really short which makes them much much faster than old variational or combinatorial methods.
    - In this area KITTI and SINTEL are most accepted datasets that used for benchmarking by community:
        - **SINTEL:** Derived from an open-source animation movie ("Sintel"). It provides sequences with naturalistic movements and complex lighting/blur, serving as a hard benchmark.
        - **KITTI:** Real-world driving data where ground truth is collected via laser scanners and car odometry. It originally contained only static scenes (2012) but later added moving cars (2015) via manual annotation.
- RAFT is considered SOTA in this area and this problem considered mostly solved.
- ==NOTE==: **Training Schedule (Curriculum Learning):**
	- Deep optical flow networks cannot simply be trained on complex data from the start; they require a specific **learning schedule** to converge.
	- ![[flownet-tarining-schedule.png|500]]
	- **Strategy:** They are trained in a sequence from "easy" to "hard":
	    - **Step 1:** Train on simple, synthetic data first (e.g., **FlyingChairs**).
	    - **Step 2:** Fine-tune on more complex, 3D data (e.g., **FlyingThings3D**).
	- This "curriculum" helps the network learn basic motion concepts before tackling complex occlusions and details.
## Models
#### FlowNetS:
![[flownets.png]]
- **Idea:**
    - Simplest deep learning approach: Stack the two images (Input 1 + Input 2) together and feed them into a standard [[Convolutional Neural Networks#U-Net (2015)|U-Net]] style network.
    - It lets the network figure out how to match pixels purely through learning filters, without any explicit help or mathematical correlation.
- **Architecture:**
    - **Encoder (Contracting Part):** A series of convolutional layers (`conv1` to `conv6`) that reduce the image size while increasing feature depth to extract high-level motion info.
    - **Decoder (Expanding Part):** A series of up-convolutions (`upconv5` to `upconv2`) that restore resolution to generate the dense flow map.
    - **Skip Connections:** Connections between the encoder and decoder (e.g., `conv3` to `upconv3`) to ensure high-resolution details are not lost during downsampling.
    - **Prediction Heads:** The network outputs flow predictions at multiple scales (flow5, flow4, etc.) to refine the result iteratively.
- **Advantages:** Simple to implement; learns everything end-to-end.
- **Limitations:** Lacks explicit matching logic; slightly less accurate than correlation-based models.
#### FlowNetC:
![[flownetc.png]]
- **Idea:**
    - Instead of stacking images blindly, we help the network by explicitly calculating how similar features are between the two images.
    - It adds a "Correlation Layer" which mathematically mimics the "matching" step in classical [[Optical Flow#Combinatorial Methods|combinatorial methods]].
- **Architecture:**
    - **[[Metric Learning#Siamese Network|Siamese]] Feature Extraction:** The first part of the network processes Image 1 and Image 2 separately to create feature maps for each.
    - **Correlation Layer:**
        - It takes the feature maps from both images and computes a "matching score" (dot product) between them.
        - It explicitly tells the network "this pixel in Image A looks like that pixel in Image B".
    - **Cost Volume:** The output of the correlation layer. 
	    - It acts as a map containing all the correlation results (similarity scores), which the rest of the network uses to decide the flow.
    - **Skip Connections:** Just like FlowNetS, it connects earlier layers to later layers to provide high-resolution details for the final prediction.
    - **Refinement:** The successive part of the network (decoder) takes the Cost Volume and assembles the actual flow field from those matching scores.
- **Advantages:** Generalizes better to new data because it understands "matching" rather than just memorizing shapes.
- **Limitations:** Slightly more complex architecture than FlowNetS.
#### FlowNet 2.0/3.0:
![[fllownet2-3.png]]
- **Idea:**
    - One network isn't enough. We "stack" multiple networks (FlowNetC followed by FlowNetS) in a sequence.
    - It uses "Iterative Refinement": The first network makes a rough guess, and the next network fixes the errors of the previous one.
- **Architecture:**
    - **FlowNetC:** The first network in the stack. It does the heavy lifting to find large displacements.
    - **FlowNetS:** The subsequent networks in the stack. They receive the error/residual from the first network and refine small details.
    - **Wrap:** A "Warping" operation between networks. It uses the flow estimated by the previous network to shift (warp) Image 2. 
	    - This removes the big motion, so the next network only has to find the small remaining error.
    - **Occlusion**: Specialized sub-outputs or layers designed to detect and handle occluded areas.
    - **Boundary:** Sub-outputs focused on getting sharp motion boundaries.
    - **Refinement:** A final small network or layer at the very end to smooth out artifacts and fuse the results.
    - **Skip connections:** (Specifically in FlowNet 3) Residual connections are added _across_ the stacked networks to improve gradient flow.
- **Advantages:** Much higher accuracy than 1.0; handles both large and small motions well.
- **Limitations:** Slower and much larger (more parameters) due to stacking multiple networks.
#### PWC-Net:
![[pwc-net.png]]
- **Idea:**
    - Combines Deep Learning and  [[Horn-Schunck Model#4. Problem Large Displacements|Coarse-to-Fine]].
    - It takes the logic of classical methods (Pyramids, Warping) and builds them directly into the neural network structure.
    - It changes the black-box approach of FlowNet to a structured, interpretable architecture based on proven vision principles.
- **Architecture:**
    - **Feature Pyramid:** Extracts features at multiple scales (Level 1 to Level 5) for both images, just like classical image pyramids.
    - **Warping Logic:** We feed the upsampled flow to the warping layer to "undo" the motion we already found. We feed coarse features to the cost volume to find the new, smaller motion.
    - **Warping Layer:** Warps the features of the second image toward the first image using the current flow estimate from the coarser level.
    - **Cost Volume Layer:** Computes the matching cost (correlation) between the features of Image 1 and the _warped_ features of Image 2.
    - **Optical Flow Estimator Layer:** A small CNN that looks at the cost volume and predicts the flow _update_ (residual flow) for the current level.
    - **Context Network:** A post-processing block that uses contextual information to refine the flow and filter out artifacts.
- **Advantages:** Very efficient (smaller size) and high accuracy (better than FlowNet2) because it uses domain knowledge.
- **Limitations:** Still relies on the coarse-to-fine assumption (though learned features help mitigate typical failures)
#### RAFT:
![[raft.png]]
- **Idea:**
    - Instead of stacking networks (FlowNet2) or using a fixed pyramid (PWC-Net), it uses a **[[Recurrent Neural Networks|RNN]]**.
    - It acts like an optimizer: it starts with a flow of 0 and iteratively "polishes" the flow field pixel-by-pixel until it's perfect.
- **Architecture:**
    - **4D Correlation Volumes:** Instead of a single cost volume, it computes correlations for _all_ pairs of pixels across the images to ensure robust matching at any scale.
    - **Feature Encoder:** A network that extracts features from Frame 2 to be matched against Frame 1.
    - **Context Encoder:** A separate network that extracts features from Frame 1 to help the RNN understand image boundaries and texture (context).
    - **Recurrent Network:** A [[GRUs]]-based block that loops (iterates) 10+ times. 
	    - In each loop, it looks up values in the correlation volume and updates the flow estimate.
- **Advantages:** Currently SOTA; extremely robust; generalizes very well to new datasets.
- **Limitations:** Can be memory intensive due to the correlation volumes.
#### Unsupervised Learning Models:
![[oticalflow-unsupervised.png]]
- **Idea:**
    - Train the network _without_ ground truth labels. We use the original images to calculate the loss.
    - The loss function is basically the **[[Horn-Schunck Model]]'s Energy Formula** (Brightness Constancy + Smoothness), but used to train a neural net.
- **Architecture:**
    - **General Structure:** Can use architectures similar to PWC-Net.
    - **Forward-Backward Consistency:** Often adds a check where flow is calculated forward and backward; if they don't match, it detects an occlusion.
- **Advantages:** No need for difficult-to-get ground truth data; flexible loss functions.
- **Limitations:** Risk of "unexplainable failure cases" because the network learns filters we don't fully understand; hard to learn in ambiguous regions (like flat walls) without supervision
## Uncertainly Estimates
![[opticalflow-uncertanity.png]]
- **Empirical Ensembles:**
    - **Idea:** Train multiple different networks independently (e.g., 5 FlowNets).
    - **Estimation:** Measure the **variance** (disagreement) between the predictions of these networks. If they disagree, uncertainty is high.
    - **Good:** Simple to implement.
    - **Bad:** extremely computationally expensive (training and running 5+ networks).
- **Predictive Distribution:**
    - **Idea:** The network predicts parameters of a probability distribution (Mean and Variance) instead of just a single flow value.
    - **Estimation:** The network outputs a "Predicted Variance" map directly along with the flow.
    - **Good:** Fast (only requires one network pass).
    - **Bad:** Can be overconfident (doesn't capture "model uncertainty," i.e., what the network doesn't know).
- **Predictive Ensembles:**
    - **Idea:** Combine both methods above. Train an ensemble of networks, where _each_ network predicts a distribution.
    - **Estimation:** Combines the predicted variance (data noise) and the variance between networks (model uncertainty).
    - **Good:** Captures both data uncertainty (noise) and model uncertainty (ignorance).
    - **Bad:** Still very expensive computationally.
- **FlowNetH:**
    - **Idea:** A single network that produces **multiple hypotheses** (K different flow predictions) in one go.
    - **Estimation:** It produces K answers and selects the best one locally. The spread of these K hypotheses indicates uncertainty.
    - **Good:** Provides the benefits of an ensemble (diversity) without the massive cost of training multiple networks.
    - **Bad:** Requires a specialized "Fusion network" to merge the hypotheses.



