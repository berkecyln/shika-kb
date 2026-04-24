#ComputerVision
## Definition
- **Disparity Estimation** is the process of recovering depth by finding the signed distance (disparity) between the images of the same 3D point in two views. 
    - It is the bridge between **Epipolar Geometry** and **Triangulation**.
    - From the epipolar geometry step, we obtain the epipolar constraint which restricts the search space.
    - We transfer the dense point correspondences (disparity map) to the triangulation step to recover the depth $Z$.
- It is a special case of [[Optical Flow]] where the search is restricted to 1D lines, making the optimization easier.
- However, since most stereo cases contain much larger displacements than typical flow videos, [[Optical Flow#Combinatorial Methods|Combinatoral Methods]] (like SGM) dominated the field before deep learning, as local optimization becomes problematic.
- **Ideal Stereo Configuration:** 
	- The ideal setup for estimation is when the two cameras are shifted only along the x-axis (pure translation) without rotation.
    - The epipolar constraint simplifies to ${x^{\prime}}^\top F x = 0$, implying $x_2 = x'_2$ (scanlines are aligned).
    - This turns the correspondence problem into a 1D search along horizontal rows, removing the vertical component.
    ![[ideal-stereo-setting.png]]
- If the two cameras do not satisfy this parallel case, we use **Rectification** to warp images into this special case so epipolar lines become horizontal scanlines.
    - We compute a Homography $H$ that maps the epipoles to infinity ($He' = (1,0,0)^\top$).
    - This process introduces some image distortion, which we minimize around a point of interest (e.g., image center).
    - This can be done effectively if the epipole is **not visible** (outside the image boundaries). 
    ![[retrification.png]]
- If the epipole is visible (e.g., forward motion), standard rectification leads to infinite distortion; in this case, we must apply **Polar Rectification**. ![[polar-retrification.png|500]]
## Process
- There are well-known methods for estimating disparity, ranging from classical variational and combinatorial approaches to modern Deep Neural Networks.
#### Estimating via Variational Methods
- This method does **not** require the special case or homography/rectification.
- To estimate disparity directly on original images by integrating the epipolar constraint into the optical flow energy functional.
- **Process:**
    - We define the epipolar line $l'(x)$ using the fundamental matrix: $l'(x) = Fx = (a, b, c)^\top$.
    - The flow vector $w=(u,v)^\top$ is constrained to move along this line, determined by a scalar disparity $d(x)$.
    - The energy functional is adapted to solve for $d$: $$E(d)=\int_{\Omega}\Psi((I_{2}(x+w(d))-I_{1}(x))^{2})+\alpha\Psi(|\nabla d|^{2})dx$$
- **Limitations:**
    - The variational approach is generally not convincing for pure disparity estimation.
    - It struggles with large displacements common in stereo setups (local optimization gets stuck).
#### Estimating via Message Passing
- This method assumes the images are **rectified** (epipolar lines are horizontal).
- It is a **combinatorial optimization** technique which was the gold standard for disparity estimation.
- To find the global optimum of an energy function defined on a graph where labels correspond to disparities.
	![[disparity-estimation-message-passing.png]]
- **Process:**
    - The graph is simplified to independent chains for each image row.
    - The energy term includes a matching cost (unary) and a smoothness term (pairwise).
    - The global optimum for each row is found via **Dynamic Programming** using forward and backward sweeps.
- **Limitations:**
    - There is no smoothness constraint in the y-direction (rows are processed independently).
    - This leads to characteristic "streaky" artifacts in the output.
- **Improvements (Semi-Global Matching - SGM):**
    - Instead of just horizontal lines, SGM considers 1D paths in multiple directions (e.g., 8 or 16).
    - It aggregates costs from all directions for each pixel to approximate a global 2D smoothness.
    - It is highly efficient and capable of real-time performance on FPGAs or GPUs32/
#### DispNet
- The architecture is very similar to [[Optical Flow with Deep Learning#FlowNetC|FlowNet]], utilizing an encoder-decoder structure.
![[DispNet.png]]
- **Features:**
    - It is trained end-to-end to compute the full disparity map directly from images.
    - It includes a **Correlation Layer** inside the network to explicitly compute matching costs (cost volume).
    - Training on synthetic data is possible and sufficient, provided the task is meaningful for the model to learn the geometry.
- **Advantages:**
    - It achieves interactive frame rates on GPUs.
    - It exploits global context between images better than patch-based methods.
    - The outputs are real numbers, allowing for sub-pixel accuracy without quantization limits.