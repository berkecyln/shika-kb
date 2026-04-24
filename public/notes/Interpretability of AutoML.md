#AutoML 
## Definition
- Interpretability in AutoML addresses the crucial challenge of understanding not only the final machine learning (ML) system returned by an AutoML process but also the decision-making behavior of the AutoML optimizer itself.
- Automated empirical interpretability is proposed as a solution to this challenge, providing tools and methods to make both the output and internal workings of AutoML systems more transparent and comprehensible.
- **Approach:**
	- AutoML systems generate empirical metadata such as evaluated configurations, their corresponding costs, time of configuration and the final selected configuration.
	![[interpretabilit-approach-automl.png]]
	- The approach centers around analyzing metadata collected during the AutoML run, including:
		- The sequence of evaluated configurations $\lambda^{(i)}$,
		- Their associated performance or cost values $c(\lambda^{(i)})$,
		- And the finally selected incumbent configuration $\tilde{\lambda}^{(t)}$.
	- This metadata enables post-hoc analysis of the optimization process, guiding both technical debugging and user understanding.
## Analysis
- The goal of the analysis stage is to understand the decision-making behavior of the AutoML optimizer by interpreting the metadata it generates during the search process.
- This metadata includes all evaluated configurations $\lambda^{(i)}$, their performance scores $c(\lambda^{(i)})$, and the final selected configuration $\tilde{\lambda}^{(t)}$.
- To uncover *why* $\tilde{\lambda}^{(t)}$ was selected and *how* it compares to alternatives, we conduct three types of analysis: **performance**, **incumbent**, and **space** analysis.
#### Performance Analysis
- Understanding how the AutoML system improves over time can guide better resource allocation and system tuning.
- **Cost Over Time Analysis:**
	- Tracking how the loss or cost decreases throughout the AutoML run reveals whether the optimizer is still learning or has converged.
	- If the cost curve flattens, further evaluation might waste resources; if it’s still descending, more budget could help.
	- Plotting this curve on a log scale makes early progress visible, and aggregating multiple runs (e.g., using medians and quartiles) improves reliability.
	![[cost-over-time-anaylsıs.png|300]]
- **Multi-Fidelity Checks:**
	- When AutoML uses multiple budgets (e.g., low vs. high fidelity), it's critical to verify whether good low-budget configurations remain effective at higher budgets.
	- By plotting performance at different budgets and computing rank correlation (e.g., 0.69), we assess the stability of early decisions.
	- Strong correlation implies confident early pruning; poor correlation warns that early decisions may not transfer.
	![[multi-fidelity-analysis.png|300]]
#### Incumbent Analysis
- To justify the final choice $\tilde{\lambda}^{(t)}$, we investigate how each hyperparameter contributed to its performance.
- **Local Hyperparameter Importance:**
	- This method explores how small changes to individual hyperparameters affect performance near the incumbent.
	- Instead of re-running the ML system (which is expensive), [[Surrogate Model]]s are used to simulate and estimate performance shifts.
	- The importance is then quantified by measuring variance in performance when varying one parameter while holding others fixed.
	- To estimate the local importance of each hyperparameter around the incumbent configuration $\tilde{\lambda}^{(t)}$, we use variance-based measures computed using a surrogate model.

		$$
		\text{VAR}_{\lambda(i)} = \mathbb{E}_{v \sim \Lambda_i} \left[ L(\lambda) - L(\lambda[\lambda_i := v]) \right]^2
		$$

	- This measures how much the predicted performance (from the surrogate model) changes when varying only hyperparameter $\lambda_i$, while keeping all other hyperparameters fixed at the incumbent value.

		$$
		\text{LPI}(i \mid \lambda) = \frac{\text{VAR}_{\lambda(i)}}{\sum_j \text{VAR}_{\lambda(j)}}
		$$

	- This defines the Local Parameter Importance (LPI) of $\lambda_i$, by normalizing its variance relative to all others, producing a score between 0 and 1.
- **Ablation Studies:**
	- This analysis compares the incumbent to a known baseline or default configuration to identify which changes were most influential.
	- A local method.
	- A greedy ablation path flips one parameter at a time toward the optimized configuration and observes the performance gain at each step.
	- This step-by-step trace reveals which parameters mattered, which had negligible impact, and how their interactions affected the outcome.
	![[greedy-ablation-study.png]]
	- While computationally expensive ($O(n^2)$), surrogate models can accelerate this process.
	- Common patterns include:
		- A few dominant hyperparameters drive most improvements.
		- Some parameters show no effect at all.
		- Interaction effects may create plateaus, requiring several changes before seeing gains.
#### Space Analysis
- To understand how the optimizer explores the full configuration space $\Lambda$, we examine its sampling strategy and how well it covers promising regions.
- **Sampling Behavior:**
	- By visualizing sampled configurations in low-dimensional projections (e.g., 2D **MDS**), we can track where the optimizer focused its search.
	- Dots represent sampled configurations, red squares show incumbents, and background colors reflect predicted performance.
	![[sampling-analysıs.png|300]]
	- Watching how these evolve over time helps assess whether the optimizer is exploring or exploiting well.
- **Global Hyperparameter Importance (fANOVA):**
	- Unlike local importance, this method asks which hyperparameters matter most *across the entire search space*, not just around $\tilde{\lambda}^{(t)}$.
	- Surrogate models are queried using variance decomposition (e.g., fANOVA), attributing global performance variation to specific parameters or interactions.
		- fANOVA use/importance to varaince.
	- For example, in PPO on Cartpole, discount rate explained 19.3% of variance, while batch size and learning rate explained less.
	- This method is computationally cheap but relies heavily on the surrogate’s quality.
	- Limitations include:
		- High-order interactions are costly to compute.
		- Assumes the surrogate model generalizes well.
		- May produce different results than local importance, so both views should be combined for a full picture.

