#ComputerVision 
## Definition
- Camera calibration is the prerequisite for any task involving 3D geometry in [[Computer Vision]].
- One of the most popular projection models for this is the **Pinhole Camera Model**:
    - One downside is it neglects the effect of lenses (like radial distortion).
        - This means lines that are straight in the world might appear curved in the image.
    ![[pinhole-camera-model.png]]
- The projection is described by basic similar triangles:$$x = f\frac{X}{Z}, \quad y = f\frac{Y}{Z}$$
    - $f$ is the focal length, $(X,Y,Z)$ is the 3D point, and $(x,y)$ is the 2D image point.
- However, this projection is nonlinear due to the division by $Z$, which makes direct linear algebra estimation difficult.
## Homogeneous Coordinates
- **Homogeneous Coordinates** are a system where we represent a 2D point as a 3-element vector by adding a non-zero scale factor (usually 1).
- Linearity is desired because it allows us to use standard matrix algebra (like calculating inverses or solving systems) to model the entire projection process.
    - Using homogenous coordinates postpones the nonlinear operation to the very end of all computations which prevents messy division in intermediate operations.
- To avoid nonlinearity we use Homogenous Coordinates by simply adding 1 to the end of the coordinate vector of Euclidian coordinates: $$(x,y) \in \mathbb{R}^2 \rightarrow (x,y,1) \in \mathbb{P}^2$$
- In this system, points are defined by "equivalence classes." This means that multiplying the entire vector by a constant number ($k$) does not change the point it represents. $$(x,y,1) \equiv (k_1x, k_1y, k_1) \equiv (k_2x, k_2y, k_2) \quad k_1,k_2 \in \mathbb{R}$$
- To go back to Euclidian coordinates we simply divide by the third coordinate: $$(x',y',k) \in \mathbb{P}^2 \rightarrow (x'/k, y'/k) \in \mathbb{R}^2$$
- Projection equation in homogeneous coordinates (Linear): $$\begin{align} \underbrace{\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix}}_x = \underbrace{\begin{pmatrix} f & 0 & 0 & 0 \\ 0 & f & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}}_P \underbrace{\begin{pmatrix} X \\ Y \\ Z \\ 1 \end{pmatrix}}_X\end{align}$$
    - $P$ is the **Projection Matrix**.
    - In normal scenarios, the 0 entries are different and determined by the specific camera setup, so determining the $P$ matrix is called **camera calibration**.
    - ==Note==: The $P$ matrix has only **11 degrees of freedom** (not 12) because scaling the entire matrix does not change the resulting 2D point.
## Projection Matrix
- The basic matrix above was mostly zeros, but a real camera has rotation, translation, and internal properties that fill the matrix.
- The Projection Matrix is the mathematical machine that turns the 3D world into a 2D image.
- It is a linear operator that takes a 3D point (in homogeneous coordinates) and calculates its position on the image sensor.
- It can be decomposed into two main parts: $$P = K \cdot M = \underbrace{\begin{pmatrix} \alpha_x & s & x_0 \\ 0 & \alpha_y & y_0 \\ 0 & 0 & 1 \end{pmatrix}}_\text{Internal Parameters} \cdot \underbrace{\begin{pmatrix} r_{11} & r_{12} & r_{13} & t_{1} \\ r_{21} & r_{22} & r_{23} & t_{2} \\ 0 & 0 & 0 & 1 \end{pmatrix}}_\text{External Parameters}$$
- ==Note:== It must have **rank 3** to project to a plane.
    - If the rank were less than 3, the projection would collapse the 3D world into a single line or a single point, rather than a 2D image.
- **Internal Parameters ($K$):** $${\begin{pmatrix} \alpha_x & s & x_0 \\ 0 & \alpha_y & y_0 \\ 0 & 0 & 1 \end{pmatrix}}$$
    - Represents the camera's internal optics and sensor geometry.
        - Also called the camera calibration matrix.
	    - Typically don't change since they are part of the camera manufacturing.
    - $\alpha_x \rightarrow$ Focal length multiplied by the pixel width in the x-direction (zoom/scale factor).
    - $\alpha_y \rightarrow$ Focal length multiplied by the pixel width in the y-direction.
    - $x_0, y_0 \rightarrow$ The principal point, which is the origin (center) of the image plane.
    - $s = \alpha_x \cos \phi \rightarrow$ The skew parameter, describing the angle of the pixel grid.
        - It is essentially always zero (pixels are rectangular), except in rare cases like taking a photo of a physical photo.
    - ==Note:== On square sensors, $\alpha_x$ and $\alpha_y$ are identical. However, focal length is not static and can change while recording a video due to autofocus or optical zoom.
- **External Parameters ($M$):** $$ \begin{pmatrix} r_{11} & r_{12} & r_{13} & t_{1} \\ r_{21} & r_{22} & r_{23} & t_{2} \\ 0 & 0 & 0 & 1 \end{pmatrix}$$
    - Represents the pose of the camera relative to a world coordinate system.
        - Also represented as $M=(R|t)$ consisting of rotation and translation.
    - $R$ is a $3\times3$ Rotation Matrix describing the camera's orientation.
    - $t$ is a Translation Vector describing the camera's position.
    - **Affine Camera Model:**
        - A simplified model where the last row is $(0,0,0,1)$ instead of $(0,0,1,0)$.
        - This removes perspective effects (division by Z), keeping parallel lines parallel (orthographic projection).
        - **Why use it?** It is linear even in Euclidean coordinates and is a good approximation if objects are far away or have small depth variation (like objects on a tabletop).
## Process: 3D Calibration Object
- To find these parameters, we use a controlled setting where we know the "ground truth" geometry.
- The Camera Calibration process goal is estimating the camera parameters from suitable images of a **known calibration object** (typically with known 3D points).
- **Requisites:** 
	- We need information about the true size of the observed object and its pose.
	- If this is missing (e.g. Structure from Motion), we can only estimate internal parameters (self-calibration).
#### Step 1: Setup
- **Idea:** 
	- We use a precisely manufactured object where we know the exact 3D position of every feature.
- **Goal:** 
	- To create a list of pairs: $(x_i, X_i)$ linking a 2D pixel to a 3D coordinate.
- **Process:**
    - We use a calibration object (like two planes with black squares) with known 3D points $X_i$.
    - We capture an image and find the corresponding 2D points $x_i$ using a corner detector.
        - A typical detector applies edge detection (gradient magnitude), fits lines to edges (Hough transform), and finds corner crossings.
    - This gives us a set of **2D-3D correspondences** $(x_i, X_i)$.
#### Step 2: Constraint
- **Idea:** 
	- We exploit the geometry of projection.
	- If a 3D point projects to a 2D pixel, the vector to the pixel and the projected vector must point in the same direction.
- **Goal:** 
	- Convert geometric alignment into an algebraic equation we can solve.
- **Process:**
    - Each correspondence yields the constraint that the cross product of the image point and the projected point is zero: $$x_i \times (PX_i) = 0$$
    - This is because in homogeneous coordinates, two equivalent points are parallel vectors, so their cross product vanishes.
    - Expanding this vector product gives 3 equations. Since they are linearly dependent, we drop the last one and keep two linear equations per point.
    - For a single point, the system looks like this: $$\begin{pmatrix} 0 & 0 & 0 & 0 & -X_i & -Y_i & -Z_i & -1 & y_iX_i & y_iY_i & y_iZ_i & y_i \\ X_i & Y_i & Z_i & 1 & 0 & 0 & 0 & 0 & -x_iX_i & -x_iY_i & -x_iZ_i & -x_i \end{pmatrix} p = 0$$
#### Step 3: Linear System
- **Idea:** 
	- We combine the constraints from many points to lock down the solution.
- **Goal:** 
	- Build one massive "System Matrix" $A$ to solve for all 12 camera parameters at once.
- **Process:**
    - We stack the equations from Step 2 for all $N$ points to create a $2N \times 12$ matrix $A$.
    - Since we have 11 unknowns, we need at least **6 point correspondences** ($6 \times 2 = 12$ equations).
    - We want to solve the over-determined system $Ap = 0$.
        - **Problem:** The trivial solution is $p=0$, which is useless.
        - **Fix:** We introduce the constraint $||p||=1$ to fix the scale.
    - This converts the problem into a minimization task: $$\text{Minimize } \frac{||Ap||}{||p||}$$
#### Step 4: Singular Value Decomposition (SVD)
- **Idea:** 
	- We use a standard linear algebra factorization technique to find the vector that minimizes the error.
- **Goal:** 
	- To extract the parameter vector $p$ from matrix $A$.
- **Process:**
    - We use **SVD**, which factorizes matrix $A$ into $UDV^T$.
        - $U$ and $V$ are orthogonal matrices containing singular vectors.
        - $D$ is a diagonal matrix containing singular values (sorted by size).
    - The solution to the homogeneous least squares problem ($Ax=0$ s.t. $||x||=1$) is simply the **last column of V**.
        - This corresponds to the singular vector associated with the **smallest singular value**, representing the "direction of least error.
#### Step 5: Normalization
- **Idea:** 
	- Numerical algorithms struggle when input numbers have vastly different magnitudes
	- Example, pixel coordinates ~1000 vs. 3D coordinates ~1
- **Goal:** 
	- To stabilize the math and treat errors homogeneously across the image.
- **Process:**
    - Before building matrix $A$, we normalize both 2D and 3D points.
    - We shift the centroid of the points to the origin $(0,0)$.
    - We scale points so the average distance from the origin is $\sqrt{2}$ (for 2D) or $\sqrt{3}$ (for 3D).
    - We compute the projection matrix $\tilde{P}$ in this normalized space, then un-transform it at the end ($P = T^{-1}\tilde{P}U$) to get the real parameters.
## Process: Planar Calibration Object
- Building a perfect 3D calibration rig is difficult. Alternatively, we can use a **planar object** (like a flat chessboard), which is much easier to manufacture and print.
- This procedure is especially good if we only need the internal parameters ($K$), as it naturally factorizes $P=KM$.
- **Note:** Since all points lie on a plane (we can set $Z=0$), the projection simplifies from a $3\times4$ matrix to a $3\times3$ **Homography Matrix** $H$.$$\underbrace{\begin{pmatrix} x \\ y \\ 1 \end{pmatrix}}_{\text{Image Point}} = \underbrace{\begin{pmatrix} h_{11} & h_{12} & h_{13} \\ h_{21} & h_{22} & h_{23} \\ h_{31} & h_{32} & h_{33} \end{pmatrix}}_{H} \underbrace{\begin{pmatrix} X \\ Y \\ 1 \end{pmatrix}}_{\text{Planar Point}}$$
	- Homography Matrix: $$H = K \cdot (r_1 \quad r_2 \quad t)$$
		- Where $r_1$ and $r_2$ are the first two columns of the rotation matrix $R$, and $t$ is the translation vector.
#### Step 1: Homography Estimation
- **Idea:** First, we find the mapping from the flat board to the image for each view.
- **Goal:** Estimate the homography $H$ for each camera position.
- **Process:**
    - Just like in the 3D case, we find correspondences and define a constraint $x' \times Hx = 0$.
    - We build a linear system $Ah=0$ (where $A$ is $2n \times 9$) and solve it using SVD to find $H$.
    - We also apply normalization here for accuracy.
#### Step 2: Decomposition
- **Idea:** The Homography $H$ contains a mix of internal ($K$) and external ($r_1, r_2, t$) parameters. We need to separate them.
- **Goal:** Extract $K$ using constraints from multiple views.
- **Process:**
    - We know $H = K(r_1 r_2 t)$. Using the fact that rotation vectors are orthogonal ($r_1 \perp r_2$) and unit length, we derive constraints on $K$.
    - Each homography (one view) gives us 2 constraints. Since $K$ has 5 unknowns (or fewer), we need **at least 3 views** (homographies) to solve for the calibration matrix.
    - We solve this via Cholesky factorization or SVD to get the final $\alpha_x, \alpha_y, x_0, y_0$.
## Radial Distortion
- **Problem:**
    - The pinhole model assumes a perfect linear projection, but real lenses (especially wide-angle or cheap ones) introduce curvature.
    - This is called **Radial Distortion** (or "fisheye effect").
    - It is nonlinear and increases as you move further from the center of the image ($r$ increases).
- **Solution:**
    - We model the distortion as a polynomial function $L(r)$ applied to the perfect radius: $$L(r) = 1 + \kappa_1 r + \kappa_2 r^2 + \dots$$
    - We assume the center of distortion is the principal point $(x_0, y_0)$.
    - We estimate the coefficients ($\kappa_1, \kappa_2$) by minimizing the difference between the observed curved points and the ideal straight-line projection.
    - This is solved via a least-squares method (like Householder).