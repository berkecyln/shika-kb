#ComputerVision
## Definition
- One of the core tasks of [[Computer Vision]], but it is a complex task to solve. 
- Until recent developments, we didn't have consistently successful results from algorithms until **SAM** and the SAM algorithm family.
- **Video Segmentation** is based on **Motion Segmentation**, which tries to separate image regions based on their motion patterns.
    - However, motion segmentation has a fundamental problem: the computation of motion is error-prone and not unique in all areas.
    - This is known as the **Aperture Problem**: computers can detect that an edge is moving, but they often cannot determine the true direction of motion because they view the world through a small, local window.
        - **Example:** If you look at a moving vertical line through a small circular hole, you cannot tell if it is moving purely horizontally or diagonally. You only see the motion perpendicular to the edge.
    - Because of this ambiguity, the task requires estimating two variables simultaneously: the **motion field** and the **partitioning** (segmentation).
    - These variables depend on each other: accurate motion requires segmentation (to handle boundaries), and accurate segmentation requires motion (to group pixels).
    - This creates a "Chicken-and-Egg" loop dependency.
    - To solve this, we use a standard approach:
        - **Step 1:** First compute [[Optical Flow]].
        - **Step 2:** Then compute segmentation based on the estimated optical flow.
- Early works tried to do this using only two frames, but they were not very accurate and failed in specific movement scenarios.
    - These methods required **distinct object motion** in all frames of interest. If an object stops moving for a moment, it disappears from the segmentation, which is a common failure case.
    - To solve this, the **Point Trajectories** method was introduced.
- **Point trajectories:**
    - **Definition:** A trajectory is a path that contains the full motion history of a specific point across multiple frames.
    - **Method:** We select points to track (sparse or dense) and concatenate the optical flow vectors frame-by-frame to build the path.
    - **Problem:** The most critical issue is **Occlusion**. If a point moves behind another object, the tracker might drift onto the occluder, corrupting the trajectory history.
    - **Solution:** We use **Forward-Backward Consistency** checks.
        - We compute flow forward ($t \to t+1$) and backward ($t+1 \to t$).
        - If the backward flow does not return to the starting position, the consistency is violated (indicating occlusion), and we stop the trajectory.
## Methods
#### Pairwise Distances
- One of the earliest successful Video Segmentation methods.
- **Definition:**
    - It is a clustering approach built on **Point Trajectories**. 
    - Instead of segmenting raw pixels, we group the trajectories we computed earlier.
    - It relies on the **Gestalt Law:** "Points that move together belong together." 
	    - This acts as a prior assumption to group different tracks.
    - We define a distance metric between trajectories and then use [[Spectral Clustering]] to separate them into object group.
- **Method:**
    - We calculate the distance $d(a,b)$ between two trajectories $a$ and $b$ as the **maximum spatial difference** between them over their entire lifespan: $$d(a,b) = \max_{t}d_{t}(a,b)$$
    - We construct a graph where nodes are trajectories and edges are these distances, then run spectral clustering on the Laplacian eigenmap to find the segments.
    - This results in a **Sparse Segmentation** (labels only on tracked points). We turn this into a **Dense Segmentation** via **Variational Label Interpolation**.
        - We minimize an energy function $E(u)$ that forces the dense output to match the known sparse labels (Data Term) while keeping the regions smooth and respecting image edges (Smoothness Term) $$E(u(x))=\frac{\alpha}{2}\int a(x)\sum_{i=1}^{n}(u_{i}(x)-\tilde{u}_{i}(x))^{2}dx + (1-\alpha)\int w(x)\sqrt{\sum_{i=1}^{n}|\nabla u_{i}(x)|^{2}}dx$$
	![[variational-label-interpolation.png|500]]
- **Good & Bad:**
    - **Good:** Handles long-term motion well; objects don't disappear just because they stop moving for a few frames.
    - **Bad:** Computationally expensive due to the graph clustering step; relies on the quality of the initial sparse feature tracking.
#### Semi-Supervised Video Segmentation
- **Definition:**
    - A "Human-in-the-loop" approach where a user provides sparse inputs (scribbles) on a few frames, and the algorithm propagates them to the entire video.
    - It is crucially important because it allows the creation of massive labeled datasets (like those used for SAM), which would be impossible to label manually frame-by-frame.
- **Method:**
    - A user draws simple "seed" scribbles (e.g., Red for object, Blue for background).
    - The algorithm uses **Point Trajectories** and the pairwise distance graph to automatically propagate these seeds to all other pixels and frames.
- **Good & Bad:**
    - **Good:** Extremely efficient; reduces annotation time significantly compared to full manual labeling.
    - **Bad:** Not fully automatic; still requires some human interaction to define the object of interest.
#### TAPIR:
- **Definition:**
    - **T**racking **A**ny **P**oint with per-frame **I**nitialization and temporal **R**efinement. 
    - A modern [[Deep Learning]] approach to point tracking.
    - It improves on classical trajectories by predicting **occlusion** and **position uncertainty** explicitly.
- **Method:**
    - Instead of just linking optical flow, it refines initial trajectories iteratively using a neural network that looks at all frames.
    - It is trained on synthetic videos to learn robust tracking features.
- **Architecture:**
	![[tapir.png]]
    - **Feature Extraction:** A generic network extracts local features from video frames.
    - **Cost Volume:** Computes similarity scores between the query point and the search space.
    - **Iterative Refinement:** A recurrent block (run $\times 12$) updates the estimate. It inputs the current $(x,y)$ and outputs an updated position, occlusion flag, and uncertainty score.
- **Good & Bad:**
    - **Good:** Very fast (theoretical 150fps); handles occlusions robustly by maintaining uncertainty estimates38.
    - **Bad:** Still operates on sparse points rather than dense regions by default.
#### OMNIMOTION:
- **Definition:**
    - A method that improves on 2D trajectories by modeling the entire video as a **Canonical 3D Volume**.
    - It creates a consistent 3D representation where every point in the video has a permanent place, even when occluded.
- **Method:**
    - It learns a mapping (transformation) from every 2D video frame into a shared 3D space (Canonical Volume) and back.
    - It models "pseudo-depth" to handle occlusions, if a point is "behind" another in the 3D volume, it is occluded.
- **Architecture:**
	![[omnimotion.png]]
    - **Invertible[[ Neural Networks]]:** Used to map points $x_i$ from Frame $i$ to a global coordinate $u$ in the canonical volume $G$.
    - **Density Modeling:** Assigns density to points to determine visibility and occlusion logic.
- **Good & Bad:**
    - **Good:** Provides globally consistent long-term tracking; naturally handles occlusions via 3D logic.
    - **Bad:** **Test-time training:** A new network must be trained from scratch for _each_ specific video, making it very slow and costly.
#### SAM (Segment Anything Model):
- **Definition:**
    - A [[Foundation Models|Foundation Model]] for segmentation trained on millions of images and videos (SA-1B dataset).       
    - It represents a shift towards "Promptable Segmentation," where the model takes a generic input (click, box) and solves the segmentation task generally.
- **Method:**
    - Uses a **Prompt [[Encoder Decoder|Encoder]]** to understand user clicks or boxes and an **Image Encoder** to understand the scene.
    - For video, it uses a **Memory Bank** to store information about the object from previous frames, allowing it to "remember" the segment over time.
- **Architecture:**
	![[sam.png]]
    - **Image Encoder:** A heavy [[Transformers|Transformer]]-based network to extract image features.
    - **Prompt Encoder:** Converts clicks, boxes, or masks into feature vectors.
    - **Mask Decoder:** Combines image and prompt features to generate the segmentation mask.
    - **Memory Attention & Bank:** Allows the model to refer back to segments seen in past frames to maintain temporal consistency.
- **Good & Bad:**
    - **Good:** Massive generalization capability; works on unseen objects and new domains without retraining.
    - **Bad:** High computational cost during inference due to the large image encoder.
## Future of Video Segmentation
- While supervised models like SAM yield great results, the problem is not "solved" because models may fail on edge cases (unseen view points, rare articulations) and we still rely on massive labeled datasets rather than generic self-supervised motion principles.
    - A major open question is whether object segmentation will eventually emerge automatically from **self-supervised learning** rather than needing human supervision.
- **World Models:**
    - **Concept:** Instead of training specifically for segmentation, we train models to predict the **next frame** of a video (autoregressive prediction).
    - **Potential:** To perfectly predict the next frame (like **Gaia-1**), the model must implicitly learn the geometry, motion, and distinct objects of the world. 
    - This "World Model" could act as a powerful, self-supervised foundation for segmentation.
    ![[gaia-1.png]]