#ComputerVision 
## Definition
- In [[Computer Vision]], **Total Variation (TV) Minimization** is another, more robust way to do edge-preserving smoothing, which falls under the category of [[Variational Methods]].
- It is the "very important special case" of variational methods where the smoothness term is the **TV norm**, $\alpha \int|\nabla u|dx$.
- The goal is to find the image $u$ that minimizes this specific energy function:
    $$
    E(u) = \int_{\Omega}(u-I)^{2} + \alpha|\nabla u|dx
    $$
- This method is important because it is a **convex optimization problem**, which (unlike Perona-Malik) guarantees a unique, global minimum. It's required for later topics like optical flow because it **prefers piecewise-constant solutions**, which is a useful model.
## Problem
- The main difficulty is that the TV-norm $\Psi(s^2) = \sqrt{s^2}$ (the absolute value of the gradient) is **not differentiable at 0**.
- Its derivative, $\Psi'(s^2) = \frac{1}{2\sqrt{s^2}}$, **explodes to infinity** when the gradient is zero. This makes it impossible to solve with simple gradient descent and requires special algorithms.
#### Solution 1: Regularization
- **Approach:**
    - The simplest solution is to avoid the division-by-zero by **regularizing** the potential. We add a small constant $\epsilon^2$ inside the square root.
    - This creates a new, differentiable potential called the **Huber norm**:
        $$
        \Psi(s^2) = \sqrt{s^2 + \epsilon^2}
        $$
    - The derivative is now well-behaved at zero:
        $$
        \Psi'(s^2) = \frac{1}{2\sqrt{s^2 + \epsilon^2}}
        $$
- **Drawback:**
    - This solution is **very slow**. To be stable, a very small $\epsilon$ (needed to stay true to the TV norm) requires an *extremely* small time step $\tau$ (e.g., $\tau \le \frac{\epsilon}{4}$), which means many iterations are needed.
#### Solution 2: Dual Formulation
- **Approach:**
    - A more modern and efficient solution is to replace the non-differentiable TV norm with its **dual formulation**.
    - We introduce a new "dual variable" $p$ and use the identity:
        $$
        |\nabla u| = \max\{p \cdot \nabla u : ||p|| \le 1\}
        $$
    - This changes our simple minimization problem into a **saddle-point problem** that we *can* solve:
        $$
        \min_{u} \max_{||p||\le 1} \{\int(u-I)^{2}+\alpha(p\cdot\nabla u)dx\}
        $$
- **Primal-Dual Algorithm (Chambolle-Pock 2011):**
    - This algorithm finds the saddle point by alternating between "descending" on the primal variable $u$ and "ascending" on the dual variable $p$.
    - **1. Dual Ascent Step:** Update $p$ by taking a step to *maximize* it, then "project" it back (clamping its length to be $\le \alpha$ in this specific formulation).
        $$
        p^{k+1} = \frac{p^{k}+\sigma\nabla\tilde{u}^{k}}{\alpha~max(1,\frac{|p^{k}+\sigma\nabla\tilde{u}^{k}|}{\alpha})}
        $$
    - **2. Primal Descent Step:** Update $u$ by taking a step to *minimize* it.
        $$
        u^{k+1} = \frac{u^{k}+2\tau I+\tau div~p^{k+1}}{1+2\tau}
        $$
    - **3. Extrapolation (Optional):** An optional step to help the algorithm converge faster.
        $$
        \tilde{u}^{k+1} = u^{k+1}+\theta(u^{k+1}-u^{k})
        $$
- **Dual Algorithm (Chambolle 2004):**
    - This is a different, very clever algorithm that **eliminates the primal variable $u$** entirely.
    - **The Trick:** It uses a direct mathematical link to define $u$ in terms of $p$:
        $$
        u = I + \alpha \text{div } p
        $$
    - **New Problem:** This leaves a new minimization problem that *only* depends on $p$.
    - **The Algorithm:** We solve this new problem with a two-step iterative loop:
        1.  **Gradient Descent Step:** Take a normal gradient descent step to update $p$.
            $$
            \tilde{p}^{k+1}=p^{k}+\frac{\tau}{\alpha}(\nabla(I+\alpha div~p^{k}))
            $$
        2.  **Projection Step:** The new $\tilde{p}^{k+1}$ may have a length $> 1$. We force it back into the "feasible set" by dividing it by its own magnitude.
            $$
            p^{k+1} = \frac{\tilde{p}^{k+1}}{max(1,|\tilde{p}^{k+1}|)}
            $$
    - We repeat these two steps until $p$ is stable, and then we compute the final denoised image $u$ *just once* using the $u = I + \alpha \text{div } p$ formula.