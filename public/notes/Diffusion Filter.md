#ComputerVision
## Definition
- In [[Computer Vision]], a diffusion filter is an image smoothing technique that uses a physics-based analogy. We interpret the image's **pixel intensities as concentrations** (like heat or a chemical).
- The main goal is to let these "concentrations" diffuse, or "flow," from high-intensity areas (bright pixels) to low-intensity areas (dark pixels). 
- The intensity gradient drives this "flow" (or flux). 
- The result is that the image intensities are **smoothed**, which is a powerful way to remove noise. 
- The real goal is to do this *smartly*, creating **edge-preserving smoothing**.
## Types
#### Homogeneous Diffusion:
- **Definition:**
    - This is the simplest case where the diffusion is "dumb" and uniform across the entire image. The diffusion tensor is just the **identity matrix**, meaning the smoothing is the same in all directions (isotropic) and at all locations (homogeneous).
    - This process is mathematically **equivalent to Gaussian smoothing** (or Gaussian blur). The "stopping time" $T$ of the diffusion process is directly related to the standard deviation $\sigma$ of the Gaussian kernel by the formula $T = \frac{1}{2}\sigma^2$.
- **Process:**
    - The process is described by the **heat equation**, a partial differential equation (PDE):
        $$
        \partial_{t}u = \Delta u = u_{xx} + u_{yy}
        $$
        - This says the "change in the image over time" ($\partial_t u$) is equal to its "spikiness" or curvature (the Laplacian $\Delta u$).
    - To solve this on a computer, we must "discretize" it by replacing the continuous derivatives with finite difference approximations.
    - We approximate the **temporal derivative** (change in time $k$ with step size $\tau$):
        $$
        \partial_{t}u \approx \frac{u_{i,j}^{k+1}-u_{i,j}^{k}}{\tau}
        $$
    - We approximate the **spatial derivatives** (change in space $i,j$ with grid size $h$):
        $$
        \partial_{xx}u \approx \frac{u_{i+1,j}^{k}-2u_{i,j}^{k}+u_{i-1,j}^{k}}{h^{2}} \quad \text{and} \quad \partial_{yy}u \approx \frac{u_{i,j+1}^{k}-2u_{i,j}^{k}+u_{i,j-1}^{k}}{h^{2}}
        $$
    - Plugging these into the heat equation and reordering to solve for the *next* time step $u^{k+1}$ gives the final **iterative scheme**:
        $$
        u_{i,j}^{k+1}=(1-\frac{4\tau}{h^{2}})u_{i,j}^{k}+\frac{\tau}{h^{2}}(u_{i+1,j}^{k}+u_{i-1,j}^{k}+u_{i,j+1}^{k}+u_{i,j-1}^{k})
        $$
        This is just a weighted average of a pixel and its four neighbors.
- **Limitation**
    - The main problem is that homogeneous diffusion is "dumb"—it **blurs and dislocates important edges** just as much as it removes noise. It destroys the signal along with the noise.
    - To fix this, we need a filter that can adapt to the local image structure, which leads to non-homogeneous diffusion.
#### Linear Isotropic Diffusion:
- **Definition:**
    - This is a "smarter" filter that tries to **reduce smoothing when it's near an edge**.
    - The smoothing is weighted by a scalar factor called the **diffusivity $g$**.
    - It is "linear" because $g$ is calculated *only once* from the **original input image $I$** and does not change.
    - **Diffusivity $g$** is a scalar value (a "brake pedal") that controls how much smoothing is allowed at each pixel, based on the *gradient* at that pixel.
        - It must be a **positive, decreasing function**.
        - **Positive:** To ensure *forward diffusion* (smoothing). Negative values would cause unstable sharpening.
        - **Decreasing:** This is the key to preserving edges. When the gradient is **low** (a flat, noisy region), $g$ is **high** ($\approx 1$), allowing *full smoothing*. When the gradient is **high** (an edge), $g$ is **low** ($\approx 0$), "pressing the brake" to *prevent* smoothing.
- **Process:**
    - The PDE is modified to include the new "brake pedal" $g$, which depends on the gradient of the *input image $I$*:
        $$
        \partial_{t}u = div(g(|\nabla I|^{2})\nabla u)
        $$
    - The $g^k$ values in the formula are just set to $g^0$ (computed once from $I$) and never change.
- **Limitation**
    - The edge detector $g$ is based on the **noisy input image $I$**.
    - Noise causes "fake" high gradients, which confuses the edge detector. The filter sees this noise, thinks it's an edge, and *preserves the noise* instead of smoothing it.
    - A much more reliable edge detector could be derived from the **denoised image $u$** as it evolves. This is the main idea behind nonlinear diffusion.
#### Linear Anisotropic Diffusion:
- This is a case where the diffusion tensor is a *matrix* that is independent of the image $u$. It would allow smoothing in different directions (e.g., *along* an edge but not *across* it).
#### Nonlinear Isotropic Diffusion:
- **Definition:**
    - This is a "nonlinear" filter, most famously the **Perona-Malik (1990) filter**.
    - It is "nonlinear" because the diffusivity $g$ is now a function of the **evolving, denoised image $u$**—not the static input image $I$.
    - This creates a powerful feedback loop: the filter uses the *cleaner* image $u$ to get a *more reliable* edge map, which in turn leads to *smarter* smoothing on the next step.
- **Process:**
    - The PDE now shows $g$ as a function of the gradient of $u$:
        $$
        \partial_{t}u = div(g(|\nabla u|^{2})\nabla u)
        $$
    - The discrete implementation uses this iterative formula:
        $$
        u_{i,j}^{k+1}=(1-\tau(\sum g^k))u_{i,j}^{k} + \tau(g_{i+\frac{1}{2},j}^{k}u_{i+1,j}^{k}+g_{i-\frac{1}{2},j}^{k}u_{i-1,j}^{k}+g_{i,j+\frac{1}{2}}^{k}u_{i,j+1}^{k}+g_{i,j-\frac{1}{2}}^{k}u_{i,j-1}^{k})
        $$
    - The critical difference is that the diffusivity values (all the $g^k$ terms) must be **recomputed at every single iteration $k$** based on the current image $u^k$.
- **Edge Enhancement**
    - This filter doesn't just preserve edges; it can actually make them **sharper than the original**.
    - This happens because of the **flux function** $\Phi$.
    - **Flux $\Phi$** is the "total flow of intensity," defined as $\Phi(u_x) = g(u_x^2)u_x$ (Diffusivity $\times$ Gradient). It comes from the original physics model.
    - The *derivative (slope)* of the flux $\Phi'$ determines the behavior:
        - For **small gradients** (noise), the slope $\Phi'$ is **positive**. This causes **forward diffusion** (smoothing).
        - For **large gradients** (edges), the slope $\Phi'$ becomes **negative**. This causes **backward diffusion** (sharpening), an un-physical process that pushes intensity *away* from the edge to enhance it.
- **Limitations:**
    - The Perona-Malik filter is **ill-posed** in the continuous mathematical setting.
    - A problem is **well-posed** if 1) it has a unique solution, and 2) the solution depends continuously on the input (a tiny input change $\rightarrow$ a tiny output change).
    - An **ill-posed** problem violates one of these conditions.
    - This issue arises because the **backward diffusion** part is unstable. A tiny, insignificant speck of noise could theoretically be "enhanced" infinitely, causing the solution to "explode".
    - Fortunately, this is mainly a theoretical problem. The **discrete (pixel-based) version** of the filter that we actually implement **is well-posed** and stable so the real world application we do not encounter with ill posing issue much.
#### NonLinear Anisotropic Diffusion:
- This is the most complex type of filter, where the diffusivity is a full *matrix* that also depends on the evolving image $u$. This would allow the filter to adapt its smoothing to both the *strength* and the *direction* of edges.
## Relation to [[Variational Methods]]
- Variational methods are an alternative approach to denoising, reformulating it as an **energy minimization problem**.
- The goal is to find a denoised image $u$ that minimizes a total "energy" (or cost) $E(u)$.
- This energy function $E(u)$ has a "data term" (stay close to the original image $I$) and a "smoothness term" (penalize gradients).
- The connection is that the diffusion process is mathematically equivalent to a gradient descent on this energy function. 
- The **derivative of the smoothness term ($\Psi'$)** in the variational method is **identical to the diffusivity ($g$)** in the diffusion filter.