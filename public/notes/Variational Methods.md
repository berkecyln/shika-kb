#ComputerVision 
## Definition
- **Variational methods** are a class of algorithms in image processing that re-frame problems like denoising as **energy minimization problems**.
- Instead of simulating a process over time (like diffusion), we define a single **energy function $E(u)$** (or "cost function") that measures how "good" a potential solution image $u$ is.
- The "best" denoised image is the one $u$ that achieves the **global minimum** (the lowest possible cost) of this energy function.
## Process
- The energy function is a trade-off between two competing goals:
    $$
    E(u) = \int_{\Omega}(u-I)^{2}dx + \alpha \int_{\Omega}\Psi(|\nabla u|^{2})dx
    $$
    - **Data Term $\int(u-I)^2 dx$:** This is the "faithfulness" cost. It penalizes the image $u$ for being too different from the original noisy input image $I$.
    - **Smoothness Term $\alpha \int\Psi(|\nabla u|^2)dx$:** This is the "smoothness" cost, or **penalizer**. The function $\Psi$ defines a penalty for having gradients (edginess) in the image $u$. $\alpha$ is a parameter that balances the two terms.
- **Relationship to [[Diffusion Filter]]:**
    - Solving this minimization problem (typically with the **Euler-Lagrange equation**) results in an equation that is directly related to the diffusion filters we've seen.
    - The derivative of the chosen penalizer, $\Psi'$, **acts exactly as the diffusivity $g$** in a corresponding diffusion process.
    - This means diffusion filters can be seen as a *gradient descent* process trying to find the minimum of one of these energy functions.
## Typical Penalizers
- The "flavor" of the filter is determined by the choice of the penalizer $\Psi$:
- **Quadratic Penalizer:** $\Psi(s^2) = s^2$
	- This corresponds to **Homogeneous Diffusion** (Gaussian blur).
- **Total Variation ([[TV Minimization|TV]]) Penalizer:** $\Psi(s^2) = \sqrt{s^2}$
	- This corresponds to **TV Flow**, a very important and robust edge-preserving filter.
- **Negative Exponential:** $\Psi(s^2) = 1-\lambda^2 \exp(-\frac{s^2}{\lambda^2})$
	- This corresponds to **Perona-Malik Diffusion**.