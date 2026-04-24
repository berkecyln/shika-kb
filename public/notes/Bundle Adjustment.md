#ComputerVision
## Definition
- Bundle adjustment is an optimization method in [[Structure from Motion]] that couples internal camera parameters and essential matrix variables to minimize the reprojection error: $$min_{P^i,X_j} \sum_{ij} d^2(P^iX_j,x_j^i)$$
    - $d^2(\dots) \rightarrow$ The geometric distance (error) between the observed point and the projected point.
    - $P^i \rightarrow$ The projection matrix of camera $i$.
    - $X_j \rightarrow$ The coordinates of the 3D point in the world.
    - $P^iX_j \rightarrow$ The predicted 2D position where the 3D point _should_ be in the image.
    - $x^i_j \rightarrow$ The actual observed 2D point in the image.
- This general case above may leave some ambiguities and is very sensitive to noise. However, since we mostly know the internal camera parameters of each camera, we can only estimate $R^i$ (rotation) and $t^i$ (translation) relative to a reference: $$min_{R^i,t^i,X_j} \sum_{ij} d^2(P^i(R^i,t^i)X_j,x_j^i)$$
- Intuitively, we try to **shift and rotate the bundle of projection rays** such that the ray intersections match the actual point locations in the image.
- Bundle adjustment is really flexible; we can even estimate some internal camera parameters (like focal length) and add them as a prior to keep them sane: $$min_{R^i,t^i,f^i,X_j} \sum_{ij} d^2(P^i(R^i,t^i, f^i)X_j,x_j^i)+ \alpha \sum_i(f^i-f_0)^2$$
    - $f^i \rightarrow$ The estimated focal length for camera $i$.
    - $f_0 \rightarrow$ The initial known focal length (e.g., from calibration) used as a target.
    - However, it has one big disadvantage:
        - It is **nonlinear** and **non-convex**, which creates lots of local minima and makes optimization really hard.
    - To minimize this disadvantage, bundle adjustment requires **good initialization**.
## How to get Good Initialization?
- **Goal:** Minimize reprojection error by starting from a **good initialization** point to eliminate non-convex and nonlinear issues so optimization is successful.
#### Solution 1: Linear Bundle Adjustment (Factorization)
- **Idea**: Simplify the camera model to make the math linear, allowing us to solve it directly without getting stuck in local minima.
- **Assumptions:**
    - **Foreshortening effect assumption:** We assume the depth variation in the scene is small compared to the distance to the camera (affine camera model). This means objects don't get smaller as they get farther away.
    - **No occlusion assumption:** We assume _all_ points are visible in _all_ cameras to build the full matrix.
- **Method:**
    - We use an **Affine Camera Model** so the projection becomes linear: $x = MX + t$.
    - We minimize the error $\sum ||x - (MX+t)||^2$. By subtracting the centroid from all points, we can set translation $t=0$.
    - We build a "Measurement Matrix" $W$ containing all 2D points from all cameras.
    - We use **SVD (Singular Value Decomposition)** to factorize $W$ into motion parts ($M$) and structure parts ($X$): $W = U D V^T$.
- **Affine Ambiguity:** The result is mathematically correct but might be skewed (stretched/sheared) in reality.
    - ==Note:== We fix this by upgrading to a **Metric Reconstruction** using the known internal camera parameters ($K$) to correct the measurements: $\hat{x} = K^{-1}x$.
- However, the "no occlusion" assumption is unrealistic in real life, which leads us to require a new solution.
#### Solution 2: Incremental Bundle Adjustment
- **Idea**: Start small with just two views (minimum subset) to handle occlusions better, then slowly add more cameras.
- **Method:**
    - Estimate the **Essential Matrix** for the first two frames using point correspondences.
    - Decompose it to find relative rotation $R$ and translation $t$.
    - Use **Transitivity** to find the next camera's pose: If we know $A \to B$ and $B \to C$, we can calculate $A \to C$:
        - $R_{AC} = R_{BC}R_{AB}$.
        - $t_{AC} = R_{BC}t_{AB} + t_{BC}$.
    - **Triangulate** the 3D points $X_j$ using constraints from all available cameras (solving $AX=0$).
- **Drift Correction:** We don't just chain all cameras blindly because errors accumulate (drift).
    - Instead, we run **Bundle Adjustment** each time we add a few frames to fix errors immediately.
    - We also use **Loop Closing** (detecting when we return to a previous spot) to snap the reconstruction back in place and reduce drift.
## Bundle Adjustment Optimization
- After getting a **good initialization**, we can apply bundle adjustment optimization for a refined result.
- However, even with a good starting point, our formula is still highly nonlinear because of the "division by the third component" (perspective projection).
- Normally, to solve these types of problems, we use the **Gauss-Newton** method, which assumes the function is smooth.
    - But here, a Gauss-Newton step does not always guarantee a decrease in energy (it might overshoot).
- So we can't use it directly; we need another method: **Levenberg-Marquardt**.
#### Levenberg-Marquardt Method:
- **Idea:** It is an adaptive mixture of **Gauss-Newton** (fast) and **Gradient Descent** (slow but safe). 
	- It guarantees the energy decreases in each iteration (Trust Region Method).
	- Move only in trusted region to not introduce instability.
	![[Levenberg-Marquardt.png]]
- **Method:**
    - We compute the Jacobian $J$ (derivatives of the error).
    - The standard Gauss-Newton update would be solving $$(J^TJ)dp = -J^TE$$
    - Levenberg-Marquardt adds a "damping" term to the diagonal: $$(J^TJ + \frac{1}{\tau^*}I)dp = -J^TE$$
    - If the error goes down, we reduce $\frac{1}{\tau}$ (act like Gauss-Newton). If error goes up, we increase it (act like Gradient Descent).
- **Software tools:**
    - **g2o solver:** An optimization library from Freiburg for graph-based problems.
    - **Ceres solver:** A large-scale optimization library from Google.
- ==Note:== It is highly similar to the [[Optical Flow]] case.
    - In both cases, each equation corresponds to a derivative for a specific point ($u, v$ components).
    - We are solving for parameters (camera/flow) by minimizing a non-linear geometric error.
## Advantages
- **Global Coupling:** All parameters are optimized together, so errors are distributed evenly rather than accumulating in one place.
- **Geometric Error:** It optimizes the actual visual distance (reprojection error), which makes physical sense, rather than just algebraic numbers.
- **Robustness:** It handles missing points (occlusions) easily, unlike factorization methods.
- **Refinement:** It allows us to refine parameters we assumed were fixed (like focal length) using priors.