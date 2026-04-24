
## Definition: 
- Cross-entropy measures the difference between two probability distributions for a given set of events or states. 
- In classification tasks, it compares predicted probability distribution $\hat{y}$ with the true distribution $y$.
- Can be used as a loss function.
## Formula:
The formula for cross-entropy between two distributions $p$ and $q$ is:

$$
H(p, q) = -\sum_x p(x) \log q(x)
$$

where:
- $p(x)$ is the true probability distribution (e.g., the actual label distribution),
- $q(x)$ is the predicted probability distribution (e.g., model’s predictions).

