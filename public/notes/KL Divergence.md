## Definition: 
- KL Divergence = Kullback-Leibler Divergence
- KL Divergence is a measure of how one probability distribution diverges from another expected probability distribution. 
	- Measures how far the current class distribution $p$ is from another distribution $q$.
- It quantifies information loss when using $q(x)$ to approximate $p(x)$.
- Used to measure the difference between the learned and prior distributions
## Formula:
The formula for KL divergence between two distributions $p$ and $q$ is:
$$
D_{KL}(p || q) = \sum_x p(x) \log \frac{p(x)}{q(x)}
$$
where:
- $p(x)$ is the true distribution (target),
- $q(x)$ is the approximation of $p(x)$ (model predictions).
