#ComputerVision
## Definition
- **Scene Flow** is defined as **3D optical flow** utilizing a stereo or depth camera.
- It is a mix of [[Optical Flow]] and [[Disparity Estimation]] that includes depth estimation, optical flow estimation, and the estimation of the change in depth over time.
	![[scene-flow.png]]
- **Use in [[Computer Vision]]:**
    - It yields a 3D point and its corresponding 3D motion vector for all visible points in the scene.
    - It is computed using stereo videos or RGB-D videos.
    - While classical methods use variational optimization, modern dense point tracking methods (like TAPIR) expand this concept to multiple frames.
## Method
- Modern implementations utilize a **Scene Flow Network** (such as one based on [[Optical Flow with Deep Learning#FlowNetC|FlowNet]] and DispNet) to predict flow, disparity, and occlusions.
- The network processes image pairs from time $t=0$ and $t=1$, utilizing warping (e.g., warping disparity from $t=1$ back to $t=0$) to ensure consistency.
![[scene-flow-network.png]]
- **Optimization with all dependencies**
	- This variational formulation attempts to solve for optical flow $(u,v)$, disparity $(d)$, and disparity change $(d')$ simultaneously. 
	$$\begin{align} E(u,v,d,d^{\prime}) & =\int\Psi(|I_{2}^{L}(x+u,y+v))-I_{1}^{L}(x,y)|^{2})dxdy \\ & + \int\Psi(|I_{1}^{R}(x+d,y))-I_{1}^{L}(x,y)|^{2})dxdy \\ & +\int\Psi(|I_{2}^{R}(x+d+u+d^{\prime},y+v))-I_{1}^{R}(x+d,y)|^{2})dxdy \\ & +\int\Psi(|I_{2}^{R}(x+d+u+d^{\prime},y+v))-I_{2}^{L}(x+u,y+v)|^{2})dxdy \\ & +\alpha\int\Psi(|\nabla u|^{2}+|\nabla v|^{2}+\lambda|\nabla d^{\prime}|^{2}+\mu|\nabla d|^{2})dxdy \end{align}$$

	    - **Optical Flow Term ($1^{st}$ line):** Matches the left image at time $t$ ($I_1^L$) to the left image at time $t+1$ ($I_2^L$).
	    - **Stereo Term ($2^{nd}$ line):** Matches the left image ($I_1^L$) to the right image ($I_1^R$) at the same time step (standard disparity).
	    - **Right Motion Term ($3^{rd}$ line):** Ensures consistency for motion in the right camera view ($I_1^R \to I_2^R$) using the combined flow and disparity change.
	    - **Future Stereo Term ($4^{th}$ line):** Matches the left and right images at time $t+1$ ($I_2^L \leftrightarrow I_2^R$).
	    - **Regularization ($5^{th}$ line):** Enforces smoothness on the flow ($\nabla u, \nabla v$), disparity change ($\nabla d'$), and disparity ($\nabla d$).
- **Optimization without depth dependencies**
	- This method is used when **separating depth estimation**, allowing disparity $d$ to be estimated independently (e.g., via [[Disparity Estimation#Estimating via Message Passing|Semi-Global Matching]]).
	- It is directly applicable to RGB-D videos where depth is already provided.
	$$\begin{align} E(u,v,d^{\prime}) & =\int\Psi(|I_{2}^{L}(x+u,y+v))-I_{1}^{L}(x,y)|^{2})dxdy \\ & +\int\Psi(|I_{2}^{R}(x+d+u+d^{\prime},y+v))-I_{1}^{R}(x+d,y)|^{2})dxdy \\ & +\int\Psi(|I_{2}^{R}(x+d+u+d^{\prime},y+v))-I_{2}^{L}(x+u,y+v)|^{2})dxdy \\ & +\alpha\int\Psi(|\nabla u|^{2}+|\nabla v|^{2}+\lambda|\nabla d^{\prime}|^{2})dxdy \end{align}$$
    - The standard stereo term is removed because disparity $d$ is fixed and not part of the optimization.
    - The smoothness term for disparity ($\mu|\nabla d|^2$) is also removed from the regularization.
    - The remaining terms ensure that the calculated flow $(u,v)$ and depth change $(d')$ are consistent with the pre-calculated depth map and the future frames.
