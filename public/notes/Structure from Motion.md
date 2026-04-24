#ComputerVision
## Definition
- **Structure from Motion** is the general case of [[Stereo Reconstruction]]. It includes multiple cameras or the same camera moved in space and observing a static scene from multiple views over time.
- There are two direct cases for 3 and 4 camera setups:
    - **Trifocal Tensor:** The direct counterpart to the fundamental matrix in the three-view case. It describes constraints for corresponding points in three cameras.
    - **Quadrifocal Tensor:** The tensor representation for the four-camera case.
- ==Important:== The tensor representation stops working for more than four views. We need a new method to estimate camera poses and reconstruct the 3D scene from a single moving camera or multiple cameras on a static scene. To make this possible we need:
    - **Internal camera parameters** $\rightarrow$ [[Camera Calibration]] (Offline calibration).
    - **Sparse point correspondences** to estimate the essential matrix $\rightarrow$ SIFT descriptor matching.
    - **Sparse or dense point correspondences** to reconstruct the scene $\rightarrow$ [[Disparity Estimation]].
    - **Optimization process** that couples these processes to refine results $\rightarrow$ [[Bundle Adjustment]].
- So basically, we can do **metric reconstruction** if we have internal camera parameters and the essential matrix, but only up to a similarity transform (meaning we might lack the correct scale).
- **Limitations**:
    - There were several limitations until ~2010 when trying to use internet image data for reconstruction, such as:
        - **Unknown Calibration:** Internal camera parameters are all different and unknown.
        - **Appearance Change:** Large variations in appearance due to different lighting conditions and different cameras.
        - **No Order:** The image graph has to be constructed via image similarity since we don't have a video sequence.
        - **Big Data:** We have to process massive amounts of data, requiring efficient image retrieval, matching, and optimization.
    - However, utilizing **EXIF** headers to get parameters and developing more efficient algorithms made it possible to solve these limitations.
## Methods
#### DTAM (Dense Tracking and Mapping):
- **Idea:** This is the real-time method that works differently from standard. Instead of just tracking a few sparse dots, it combines camera tracking using **dense depth maps** with fast depth estimation on a GPU. It treats the problem as an optimization loop that alternates between finding where the camera is and updating the map.
![[DTAM.png]]
- **Method (4-Step Process):**
    - **1. Initial Camera Tracking:**
        - Before we can do the dense magic, we need a starting point. We use a sparse method (like PTAM, a variant of sparse bundle adjustment) to get the initial camera pose $T_{rw}$ and establish a reference frame.
    - **2. Initial Depth Estimation:**
        - We start building the depth map by looking at a set of successive images.
        - We build a **Cost Volume** $C_r$ where we check how well pixels match across these frames for different depth hypotheses $\xi$.            
    - **3. Optimize Camera Parameters (Tracking):**
        - Now for each _new_ frame $j$, we figure out the camera position.
        - We optimize the 6 pose parameters ($T_{rj}$) to fit the new image to the "textured depth map" we built in step 2.
        - Basically, we move the virtual camera until the rendered image looks exactly like the real photo.
        - **Math:** Minimize photometric error: $E(T_{rj})=\int(I_{j}(x)-\tilde{I}_{j}(T_{rj}x))^{2}dx$.
    - **4. Update the Depth Map Estimate (Mapping):**
        - Once we know where the camera is, we refine the surface.
        - We update the depth map to make it smooth (using TV denoising to remove spikes) and integrate new information.
        - **Math:** We iterate between point-wise optimization (matching pixels) and spatial regularization (smoothing).