#ComputerVision 
## Definition
- One of the first and most basic methods of [[Optical Flow]] in [[Computer Vision]]
- **Goal:** 
	- It tries to create a vector map using two frames for the whole images which every vector tells us where each pixel moved based on the first frame.
	- In principle it is a pixel matching problem.
- However since computers cannot see object like humans they depend on numbers on pixels which represents the brightness degrees of each pixel.
- To figure out movements based on these pixel information Horn-Schunck method base on 2 strict rule/assumption.
- ==Note==: The Base Horn-Schunck Model is very limited and fails the [[Optical Flow#^143580|Yosemite Test Sequence]] so we have advancements over base to solve these [[Horn-Schunck Model#Limitations|Limitations]]
## Assumptions:
#### Rule #1: Grey Value (Brightness) Constancy
- **Ideal case:**
	- If a pixel is dark gray in the first photo, it should still be dark gray in the second photo, just in a different spot
- **Computer perspective:**
	- It needs to find a pixel nearby in the second photo that matches the brightness of this pixel in the first photo.
	- Mathematically: $$I(x+u,y+ v,t+1)-I(x,y,t) = 0$$
		- The Intensity ($I$) at the new position $(x+u, y+v)$ in the next frame $(t+1)$ should be exactly equal to the Intensity at the old position $(x,y)$ in the current frame $(t)$. 
		- If you subtract them, you should get Zero
	- ==Note:== Linearization basically means approximating a curve with a straight line
	- Linearized Version: $$I_xu+I_yv+I_t =0$$
		- $I_x =\frac{\partial I}{\partial x}$, $I_y =\frac{\partial I}{\partial y}$ and $I_t =\frac{\partial I}{\partial t}$
		- (Change due to horizontal motion) + (Change due to vertical motion) + (Change due to time) = 0
- **Problem:** If the picture has monotone brightness (same/similar brightness level) everywhere the computer does not understand movement since it might go anywhere.
#### Rule #2: Smoothness
- **Ideal case:**
	- If neighboring pixels go one direction the target pixel also must follow that direction.
	- This rule solves the problem in Rule #1 by smoothing motion and prevents vectors from pointing in crazy, random directions
- **Computer perspective:**
	- Mathematically: $$|\nabla u|^2 +|\nabla v|^2 \rightarrow min$$
		- we try to keep magnitude of spatial change $(|\nabla|)$ of horizontal $(u)$ and vertical $(v)$ motion minimum for this pixel based on its neighbors motion.
#### Combination of Rules:
- We combine both of these rules under a Energy function so we can find smallest (lowest energy) value for some $u$ and $v$ pixel motion pair.
	$$\begin{aligned}
	E(u,v) &= \int_\Omega (I_xu+I_yv+I_t)^2 + \alpha(|\nabla u|^2 +|\nabla v|^2) \: dxdy 
	\\
	\\
	\implies
	&(I_xu+I_yv+I_t)I_x - \alpha \triangle u = 0 \text{ and }(I_xu+I_yv+I_t)I_y - \alpha \triangle v = 0
	\end{aligned}$$
	- Note: $\Omega$ means whole image i.e. Sum up this error calculation for **every single pixel** $(x, y)$ in the entire image area.
- By finding the minimum of this formula, we automatically find the optical flow field that is the **best compromise**: it matches the image pixels as closely as possible while keeping the movement arrows as organized and smooth as possible.
- The mathematical method used to find this minimum is called "Variational Calculus" (specifically, using Euler-Lagrange equations), which turns this big energy formula into a system of equations we can solve
## Limitations
#### 1. Problem: Motion Discontinuities
- **Problem: Blurring at edges**
	- Reason -> Smoothens assumption
	- When two objects move differently, there is a sharp line where the motion speed changes instantly from fast (10) to stopped (0). Since we assume a pixel act similar to its neighbors (Quadratic penalty) algorithm try to smoothen this huge cost and blur the edges which causes error in optical map
	- Essentially, the quadratic term treats a real object edge as a "massive error" that must be fixed/smoothed
- **Solution: Robust Penalizers (Non-quadratic Smoothness)**
	- Idea -> Replace Quadratic function ($|\nabla u|^2 +|\nabla v|^2$) with Robust Function($\Psi$).
	- If the algorithm sees a huge jump (an edge), the cost is high but not squared-high. The algorithm decides it is "cheaper" to keep the sharp jump (pay the linear cost once) than to smear it out (paying the cost over many pixels).
	- So the derivative $\Psi'$ act as a valve, if its an edge it becomes really small and prevent smoothing but if its not an edge it acts as same as old rule.
	- New Smoothness Rule becomes: $$E_{Smoothness} = \int_{\Omega} \Psi(|\nabla u|^2 + |\nabla v|^2) dxdy$$
		- The $\Psi$ can be [[TV Minimization]]: $\Psi(s^2) = \sqrt{s^2 + \epsilon^2}$
	- **New Problem:** adding this robust function $(\Psi)$ makes derivative ($\Psi'$) really hard to handle since $\Psi$ must know the flow the set to strength but knowing flow also requires knowing $\Psi$ so we have **nonlinear system problem**: 
		- Divergence:$$-div (\Psi'(|\nabla u|^2 + |\nabla v|^2)\nabla u) = 0$$
		- So we cannot solve this in single step so we need to use  **Fixed Point Iterations or Lagged Diffusivity:**
			1. **Guess:** Start with an initial guess for the flow $(u,v)$.
			2. **Freeze:** Calculate the value $\Psi'$ using that guess and **freeze it**. (Fixed Point)
			3. Now that $\Psi'$ is just a constant number, the equation becomes **Linear** again. Solve it easily to get a new, better flow $(u,v)$.
			4. **Repeat:** Update the $\Psi'$ with the new flow and do it again.
	- **In Computer:** 
		- We must apply discretization i.e. continuous math (calculus, curves) -> discrete code(grids, pixels) since computers don't understand calculus functions.
		- Discretization of divergence: $$\sum_{j \in \mathcal{N}(i)} \Psi'_{i \sim j} \cdot (u_j - u_i) = 0 \quad \forall i $$
			- The diffusivity $\Psi'_{i \sim j}$ discretized as: $$\Psi'_{i \sim j} = \frac{1}{2} (\Psi'(|\nabla u|^2 + |\nabla v|^2)_i + \Psi'(|\nabla u|^2 + |\nabla v|^2)_j)$$
			- The Gradient $(|\nabla u|^2_i)$ calculated as: $$|\nabla u|_i^2 = \left( \frac{u_{x+1, y} - u_{x-1, y}}{2} \right)^2 + \ \left( \frac{u_{x, y+1} - u_{x, y-1}}{2} \right)^2$$
- **Result of Improvement:** ![[motion-discontinuties.png]]
#### 2. Problem: Occlusions
- **Problem: Pixels disappearing**
    - Reason -> Quadratic Data Term and missing information.
    - When an object moves, it often covers (occludes) parts of the background. This means some pixels present in Frame 1 simply do not exist in Frame 2.
    - Since the basic algorithm tries to find a match for every pixel to satisfy the "Brightness Constancy" rule ($I_xu+I_yv+I_t=0$), and because the Quadratic penalty makes high errors extremely expensive, the algorithm panics. It forces the pixel to match with "whatever looks closest" in Frame 2, creating erroneous motion vectors.
- **Solution: Robust Data Term**
    - Idea -> Apply a **Robust Function** $(\Psi)$ to the Data Term (Brightness Constancy) just like we did for smoothness.
    - Ideally, if a pixel finds its perfect match, the error is $\approx 0$. If a pixel is occluded, the error is huge (e.g., 50).
    - By using a Robust Function, the algorithm gives **less importance** to pixels with these huge matching costs. It treats occluded pixels as "outliers" (noise) rather than valid data points that need to be fitted perfectly.
		- ==Note:== It does not solve occlusions directly (algorithm does not learn unseen parts) but give less importance the those parts
    - **New Combined Rule:** We now have robust functions on both the data term (to fix occlusions) and the smoothness term (to fix edges):$$E(u,v)=\int_{\Omega}\Psi((I_{x}u+I_{y}v+I_{t})^{2})+\alpha\Psi(|\nabla u|^{2}+|\nabla v|^{2})dxdy$$
    - **New Problem:** Just like before, adding this robust function creates a nonlinearity in the Euler-Lagrange equations. We get a new $\Psi'$ term attached to the data part: $$\Psi'((I_xu+I_yv+I_t)^2) \cdot (I_xu+I_yv+I_t)I_x - \text{ Smoothnes Part } = 0$$
    - **Solution to Math:**
        - We use the same **Fixed Point Iteration (Lagged Nonlinearity)** strategy.
        - We calculate the weight $\Psi'$ based on the current flow guess, freeze it (treating it as a constant weight that lowers the influence of bad matches), solve the linear system, and repeat.
- **Result of Improvement:**![[occolusions.png]]
#### 3. Problem: Illumination Changes
- **Problem: Lighting shifts**
    - Reason -> Gray Value Constancy Assumption
    - Real-world videos have shadows, light flickering, or camera auto-adjustments.
    - Since the basic Horn-Schunck model assumes a pixel keeps its exact brightness number ($I_t=0$) as it moves, any change in lighting makes the algorithm think the object has disappeared or changed, causing massive errors.
- **Solution: Gradient Constancy**
    - Idea -> Match the **Gradient** (texture/edges) instead of the raw Brightness (Gray Value).
    - If a shadow falls on a wall, the wall gets darker (gray value changes), but the _texture_ of the wall (the difference between neighboring pixels) stays the same.
    - By forcing the gradients to match, the algorithm becomes **invariant to additive brightness changes** (it ignores shadows).
    - New Data Rule: Instead of just $I(x+u) - I(x) = 0$, we require the gradient $\nabla I$ to match: $$\nabla I(x+u, y+v, t+1) - \nabla I(x,y,t) = 0$$
    - **Math Consequence (Higher Order Derivatives):**
        - Since we are matching gradients (which are already derivatives), linearizing this equation leads to **Second Order Derivatives** ($I_{xx}, I_{xy}$, etc.).
        - The matching equations become (for both u and v derivative):$$\begin{aligned}
        I_{xx}u + I_{xy}v + I_{xt} = 0
        \\
        I_{xy}u + I_{yy}v + I_{yt} = 0 \end{aligned}$$
    - **Combined Energy Function:**
        - We usually don't throw away the old rule completely, we combine them.
        - The Data Term now sums up the Gray Value error AND the Gradient error (weighted by $\gamma$): $$E_{Data} = \int_{\Omega} \Psi \left( \underbrace{(I_xu+I_yv+I_t)^2}_{\text{Gray Value}} + \gamma \underbrace{((I_{xx}u+ \dots)^2 + (I_{xy}u+ \dots)^2)}_{\text{Gradient}} \right) dxdy$$
    - **Trade-off:**
        - Pros: Ignores shadows/lighting changes.
        - Cons: More sensitive to sensor noise (since second derivatives amplify noise) and not rotation invariant.
- **Result of Improvement:**![[illimunation-changes.png]]
#### 4. Problem: Large Displacements
- **Problem: Linearization fails for fast motion**
    - Reason -> **The "Linearization" Shortcut.**
    - The standard formula ($I_xu+I_yv+I_t=0$) assumes the image intensity changes linearly (like a flat ramp). This is only true for tiny steps (sub-pixel).
    - If an object moves fast (e.g., 10 pixels), the "flat ramp" assumption is wrong. The algorithm looks at the slope where it stands, which gives no information about where the pixel actually went 10 steps away.
- **Solution: Image Pyramids & Warping (Coarse-to-Fine Strategy)**
    - Idea -> Turn one impossible "Big Jump" into a series of easy "Tiny Steps".
    - This is a continuation method.
    - **Step 1: Image Pyramid (Down sampling)**
	    - We shrink the image until the movement is small enough (< 1 pixel) for the math to work .
	    - We solve the flow on the tiny image first.
	- **Step 2: Warping (Motion Compensation)**
	    - We take the flow calculated at the coarser (smaller) level and **upsample** it to the current level.
	    - We **warp** (shift) the pixels of the second image based on this guess .
	    - This cancels out the major motion. The _remaining_ difference (residual) between the first image and the _warped_ second image is now tiny again.
	- **Step 3: Refinement**
	    - We solve for the tiny residual flow using the standard algorithm and add it to our total.
- **Math Adjustment (Non-linearized Constancy)**
    - For maximum accuracy, we abandon the linearization shortcut entirely.
    - The Exact Energy Formula:$$E(u,v)=\int_{\Omega}\Psi(\underbrace{(I(x+w)-I(x))^{2}}_{\text{Exact Difference}}) + \alpha\Psi(|\nabla u|^{2}+|\nabla v|^{2})dx$$
    - The unknown flow $w=(u,v)$ is now trapped _inside_ the image function $I(x+w)$. This creates a highly **nonlinear** and **non-convex** system.
    - The "Nested Loop" Solution: 
        - We must solve two different nonlinearities at once, so we put one loop inside another.
        - **1. Outer Loop (Gauss-Newton):** _Handles Motion Nonlinearity._
            - Goal: Solve for the flow update (increment) $du, dv$.
            - Formula: We linearize the exact error around the current warp $w^k$: $$\underbrace{I(x+w^k)-I(x)}_{I_z \text{ (Current Error)}} + \underbrace{I_x du + I_y dv}_{\text{Gradient} \cdot \text{Increment}} \approx 0$$
            - This creates a linear system for the increment $(du,dv)$ which is passed to the Inner Loop.
            - **Result:** Updates the warp $w^{k+1} = w^k + (du, dv)$.
        - **2. Inner Loop (Fixed Point / Lagged Diffusivity):** _Handles Robustness Nonlinearity._
            - Goal: Solve the system for $du, dv$ while respecting Robust Penalizers ($\Psi$).
            - **Problem:** The edge-preserving term $\Psi'(...)$ depends on the flow we haven't found yet.
            - Formula: We calculate $\Psi'$ based on the current guess and freeze it: $$-div(\underbrace{\Psi'}_{\text{Fixed Value}} \cdot \nabla (du)) + \dots = 0$$
            - **Result:** Solves the linear algebra equation to find the exact $du, dv$ for the Outer Loop.
-  **Result of Improvement:** ![[large-displacements.png]]