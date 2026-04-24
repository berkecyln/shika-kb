#ComputerVision
## Definition
- Stereo reconstruction is the logical next step after [[Camera Calibration]], moving from understanding single cameras to recovering 3D structure from multiple views.
- **Stereo Reconstruction** is the process of recovering depth and 3D shape by finding point correspondences between two (or more) different images of the same scene.
- The **aim** is to reverse the projection process (which collapses 3D to 2D) to retrieve the lost depth dimension ($Z$).
- **Examples:**
    - **Autonomous Driving:** Reconstructing the 3D environment to detect obstacles and distances using stereo cameras.
    - **3D Modeling:** Creating digital 3D models of artifacts or buildings from a set of overlapping photographs.
- Stereo Reconstruction steps:
    1. **Epipolar Geometry:** Calibration and estimation
        - Fundamental Matrix and Auto calibration
    2. **Disparity Estimation:** Finding the corresponding points
    3. **Triangulation:** Reconstructing the 3D point from 2D point correspondences
## Epipolar Geometry
- Epipolar geometry is the intrinsic projective geometry between two views.
- The epipolar geometry is independent of the scene structure.
- It only depends on the internal parameters of the camera and their relative pose.
![[epipolar-geometry.png]]
- **Epipolar Line:**
    - It is the intersection of the epipolar plane (formed by the camera centers and the 3D point) with the image plane.        
    - **Visually:** It appears as a straight line across the image that passes through the epipole.
    - **Importance:** It provides the **Epipolar Constraint**. If we know a point in one image, its corresponding match _must_ lie on this specific line in the other image.
    - **Result:** It reduces the search space for matching from the whole 2D image to a 1D line.
- **Epipole ($e, e'$):**
    - It is the projection of one camera's center onto the other camera's image plane.
    - **Visually:** It looks like the point where all epipolar lines converge (intersect).
    - **Importance:** It defines the geometry of the camera setup; the camera center, the 3D point, and the epipoles are always coplanar.
    - **Result:** It tells us the direction of the other camera. If the cameras are side-by-side, the epipoles might be at infinity (lines are parallel).
- **Focus of Expansion (FOE):**
    - It is a specific instance of the epipole when the camera moves forward (into the scene).
    - **Visually:** It looks like the point from which all scene objects appear to radiate or move away.        
    - **Importance:** It indicates the direction of motion in video sequences.
    - **Result:** In this case, the epipole is visible inside the image boundaries.
#### Fundamental Matrix
- The Fundamental Matrix ($F$) is the algebraic representation of epipolar geometry that is independent of scene structure.
- **Goal:** To encapsulate the epipolar geometry so we can map points to lines without needing full 3D calibration.
- The epipolar geometry is described by the fundamental matrix which describes the mapping of an image point in one camera to the corresponding epipolar line in the other camera in [[Camera Calibration#Homogeneous Coordinates|homogeneous coordinates]]: $$ l'=Fx, \quad \quad l=F^\top x'$$
    - This formula means if you multiply the matrix $F$ by a point $x$ from Image 1, you get the vector for the line $l'$ in Image 2.
- It is a $3\times3$ matrix of **rank 2**. It is rank 2 since we are mapping from a point (2 DOF) to a line (1 DOF), so the mapping is singular (not invertible).
- Mathematically, a point $x'$ lies on a line $l'$ if their dot product is zero ($x'^\top l' = 0$).
    - If we substitute the first relation ($l' = Fx$) into this dot product, we get the **Epipolar Constraint**: $$x'^\top F x = 0$$
- ==Note:== In contrast to the [[Camera Calibration#Projection Matrix|projection matrices]], the fundamental matrix can be estimated from 2D point correspondences alone without a calibration object.
- The fundamental matrix can be estimated in two different ways:
- **Calibrated Case:**
    - We assume we already know the projection matrices $P$ and $P'$ (e.g. from a checkerboard calibration).
    - **Goal:** Derive $F$ analytically from the known camera parameters.
	- **Method**:
		- Compute the camera center $C$ of the first camera by solving $PC=0$.
		- Compute the epipole $e'$ in the second image: $e' = P'C$.
		- Compute the pseudo-inverse of $P$: $P^{\dagger} = (P^\top P)^{-1} P^\top$.
		- Combine them to get $F$: $$F = [e']_{\times} P' P^{\dagger}$$
		- Where $[e']_{\times}$ is the skew-symmetric matrix of the epipole vector.
- **Uncalibrated Case:**
    - We do not know the camera parameters; we only have matched points between images.
    - **Goal:** Estimate $F$ using only point correspondences $(x_i, x'_i)$.
	- **Method**: (8-point algorithm)
		- Use the constraint $x'^\top F x = 0$ for each point pair to write a linear equation.
		- Since $F$ has 9 entries but is defined up to scale, we need at least 8 points to solve it linearly.
		- Stack the equations into a system $Af=0$ where $A$ is an $N\times9$ matrix containing the coordinate products (like $x'_i x_i, x'_i y_i$, etc.).
		- Solve for $f$ (the flattened $F$) using SVD (Singular Value Decomposition). The solution is the singular vector corresponding to the smallest singular value.
		- **Important:** Inputs must be normalized (centered and scaled) before solving to avoid numerical instability.
- **Improvements Over Estimation:**
    - **Enforcing Rank Constraint:**
        - **What is it:** The linear 8-point algorithm usually produces a matrix of rank 3 due to noise.
        - **Importance:** A rank 3 matrix is not a valid fundamental matrix (epipolar lines wouldn't intersect at one point).
        - **Applied:** We enforce rank 2 by performing SVD on the estimated $F$, setting the smallest singular value to 0, and reconstructing it.
    - **Outliers:**
        - **What is it:** False matches in the point correspondences (e.g., matching a window to a door).
        - **Importance:** Even one outlier can severely disturb the least-squares estimation, leading to a useless $F$.
        - **Applied:** We must detect and remove them before the final calculation.
    - **RANSAC:**
        - **What is it:** RANdom Sample Consensus. A robust iterative method to estimate parameters in the presence of outliers.
        - **Importance:** It allows us to find the correct $F$ even if many point matches are wrong.
        - **Applied:**
            1. Randomly select a minimal subset (e.g., 8 points).
            2. Estimate $F$.
            3. Count how many other points ("inliers") agree with this $F$.
            4. Repeat and pick the $F$ with the most inliers.
    - **Sampson Distance:**
        - **What is it:** A geometric error measure used for non-linear refinement.
        - **Importance:** The standard algebraic error ($Af=0$) is not geometrically meaningful; Sampson distance approximates the true distance from points to epipolar lines.
        - **Applied:** Formula: $$\sum_{i} \frac{(x_i'^\top F x_i)^2}{(Fx_i)_1^2 + (Fx_i)_2^2 + (F^\top x_i')_1^2 + (F^\top x_i')_2^2}$$
    - **Reprojection Error:**
        - **What is it:** The gold standard error metric.
        - **Importance:** It measures the error in the actual image plane (pixels).
        - **Applied:** We reconstruct 3D points $X$ and minimize the distance between the projected $PX$ and the observed 2D points (Bundle Adjustment).
#### Auto-Calibration
- Once we have the Fundamental Matrix, we can proceed to finding the cameras without a calibration object.
- **Definition:** Auto-calibration (or self-calibration) is the process of computing camera projection matrices directly from the fundamental matrix.
- **Goal:** To obtain projection matrices $P$ and $P'$ so we can triangulate 3D points.
- **Projective Ambiguity:**
    - The camera matrices we derive are not unique.
    - Because $F$ has only 7 degrees of freedom while the pair of cameras has 22. 
    - The missing 15 degrees of freedom correspond to a $4\times4$ 3D projective transformation. 
    - The scene will look "stretched" or skewed.
- There are 2 main ways to solve this ambiguity:
- **1. Projective Reconstruction:**
    - **Goal:** Reconstruct the scene up to a projective transformation (valid for tasks where angles/distances don't matter).
    - **Process:** We use "Canonical" matrices derived from $F$:
        - $P = (I | 0)$
        - $P' = ([e']_{\times}F | e')$
        - Here, $e'$ is found by solving $F^\top e' = 0$.
- **2. Metric Reconstruction:**    
    - **Goal:** Reconstruct the true Euclidean shape (up to scale).
    - **Process:** We must know the internal parameters ($K, K'$) to "upgrade" the reconstruction.
        - We calculate normalized coordinates: $\hat{x} = K^{-1}x$.
    - **Essential Matrix ($E$):**
        - **What is it:** The specialized version of $F$ for calibrated cameras: $\hat{x}' E \hat{x} = 0$.
        - **Relation:** $E = K'^\top F K$.
        - **Decomposition:** It contains the metric info. We decompose it via SVD: $E = U \text{diag}(1,1,0) V^\top$.
        - **Result:** This gives us the Rotation ($R$) and Translation ($t$) via $E = [t]_{\times}R$. There are 4 mathematical solutions, but only one where the point is in front of both cameras.
- There are some remaining ambiguities, however, it is natural also for humans:
    - Translation -> Where is my absolute position? (Need GPS/Landmarks)
    - Rotation -> In which direction do I look? (Need Compass/Landmarks)
    - Scaling -> Is the object small or far away? (Need a known reference length)
- ==Note:== A fixed stereo camera allows for full offline calibration up to position and viewing direction (no scale ambiguity).
    - Estimate internal parameters of both cameras as well as relative rotation and translation (calibration procedure from last class).
    - However, it can be only useful in non-static scenes (dynamic objects).
## [[Disparity Estimation]]
- Disparity estimation is a restricted version of optical flow that recovers depth by finding the horizontal displacement of corresponding pixels in rectified images.
- **Old Methods:** 
	- Classical techniques relied on **Variational methods** (minimizing continuous energy) which struggled with large displacements, or **Combinatorial methods** (like Semi-Global Matching) which optimized energy on a graph and served as the previous gold standard
- **Current Methods:** 
	- State-of-the-art results are achieved with **Deep Networks** (e.g., DispNet) that learn an end-to-end mapping from raw images to disparity values, offering interactive frame rates and sub-pixel accuracy.
## Triangulation
- The mathematical process of finding the 3D coordinates of a point $X$ given its matching 2D projections $x$ and $x'$.
- Goal is to intersect the two back-projected rays in 3D space.
- Process:
    - Ideally, $x = PX$ and $x' = P'X$.
    - In reality, rays don't intersect due to noise.
    - We use the cross product constraint for collinearity: $x \times (PX) = 0$.
    - This gives 2 linear equations per camera.
    - We stack them into a system $AX=0$ (Total 4 equations).
    - Solve for $X$ using Least Squares (SVD) to find the point closest to both rays.
    - For Metric reconstruction, we set the 4th coordinate to 1: $X=(X,Y,Z,1)$.
## Uncertainty in Estimate
- Errors in 2D point detection propagate to the 3D depth estimate.
- This error propagation is geometrically dependent on the angle between the rays.
- If rays are nearly parallel (small baseline), small 2D errors cause huge 3D depth errors.
- **Large Baseline:** Positive for accuracy (better triangulation angle).
- **Trade-off:** A larger baseline makes **Disparity Estimation** harder (more perspective distortion and occlusions).
![[uncertanit-estimate-in-stereo-reconstruction.png]]