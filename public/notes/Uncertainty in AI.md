#ArtificialIntelligence  
## Definition:
- **What is Uncertainty in AI?**
	- In AI, uncertainty arises when the [[Agents]] lacks complete information about the world or outcomes of its actions. This is common in real-world environments where observations are noisy or incomplete.
	- AI systems must often make predictions or decisions without knowing all the relevant variables or future consequences.
	- Decision Theory = Utility Theory + Probability Theory
	- To reason and act effectively under uncertainty, we use **Decision Theory**, which combines:
		- **Probability Theory**: to model the likelihood of different outcomes.
		- **Utility Theory**: to evaluate how desirable those outcomes are.
- **Motivation:**
	- Intelligent agents must make optimal decisions even when outcomes are uncertain or partially observable.
	- Applications such as medical diagnosis, autonomous driving, and natural language understanding all involve significant uncertainty.
	- **Uncertainty** comes not only from missing data but also from unreliable sensors or ambiguous rules. For example, expert systems in medicine often operate under incomplete or imprecise rules.
- **Goal:**
	- Build rational agents that choose actions maximizing expected utility despite incomplete or uncertain information.
	- Logical rules alone fail under uncertainty; decision-theoretic agents must reason **probabilistically** and **choose actions** that **maximize expected utility**.
## Important Background Informations
- **Conditional Probabilities:**
	- The probability of an event given that another event has occurred.
	- Used in AI to update beliefs based on new evidence.
	- Formula: $P(A \mid B) = \frac{P(A \land B)}{P(B)}$
- **Joint Probabilities:**
	- The probability of two or more events happening together.
	- Useful for computing full models over multiple variables in probabilistic reasoning.
	- Formula: $P(A, B) = P(A \mid B) \cdot P(B)$
- **Bayes Rule:**
	- A method to reverse conditional probabilities using known likelihoods and priors.
	- Core to probabilistic inference and belief updates in AI.
	- Formula: $P(A \mid B) = \frac{P(B \mid A) \cdot P(A)}{P(B)}$
- **Normalization:**
	- Ensures that computed probabilities sum to 1 across all possible values.
	- Used after calculating unnormalized probabilities in inference steps.
	- Formula: $P(X \mid e) = \alpha \cdot P(X, e)$ where $\alpha = \frac{1}{\sum_X P(X, e)}$
- **Conditional Independence:**
	- Two variables are conditionally independent given a third if knowing the third makes them independent.
	- Reduces complexity of probabilistic models by simplifying dependency structures.
	- Formula: $P(A \mid B, C) = P(A \mid C)$ if $A \perp B \mid C$
- **Utility Theory:**
	- Utility theory assigns **numerical values to states** to express how desirable they are from the perspective of an agent. This allows the agent to compare and reason about different outcomes.
	- The **utility function** $U(S)$ maps a given state $S$ to a number that reflects the agent’s preference for that state.
	- In many environments, actions are **non-deterministic**: the same action can lead to different outcomes depending on chance or external factors.
	- Because of this uncertainty, agents must evaluate actions using **expected utility**:
		$$
		EU(A \mid E) = \sum_i P(\text{Result}(A) = i \mid Do(A), E) \cdot U(i)
		$$
	- Where:
		- $EU(A \mid E)$ → expected utility of taking action $A$ given evidence $E$
		- $\text{Result}(A) = i$ → action $A$ will lead to result $i$
		- $Do(A)$ → denotes that the agent performs action $A$
		- $E$ → represents the current knowledge or evidence the agent has
		- $U(i)$ → utility (i.e., desirability) of result $i$
	- **MEU (Maximum Expected Utility)**: a rational agent should choose the action that **maximizes expected utility**.
		- This often requires planning and continuously updating beliefs.
		- Computing MEU is **NP-complete** for Bayesian networks.
- **Axioms of Utility Theory** (these define rational preferences):
	- **Orderability:**
		- $(A \succ B) \vee (B \succ A) \vee (A \sim B)$
		- An agent should be able to compare any two options. It must either prefer one over the other or be indifferent between them—no ambiguity allowed.
	- **Transitivity:**
		- $(A \succ B) \wedge (B \succ C) \implies (A \succ C)$
		- If an agent prefers $A$ over $B$ and $B$ over $C$, it must also prefer $A$ over $C$. Otherwise, it might irrationally cycle between options and lose resources or opportunities.
	- **Continuity:**
		- $A \succ B \succ C \implies \exists p \, \text{such that} \, [p, A; 1-p, C] \sim B$
		- If $B$ lies between $A$ and $C$ in preference, then there is some probability $p$ where the agent is indifferent between receiving $B$ for sure and a lottery between $A$ and $C$. This captures risk-based trade-offs.
	- **Substitutability:**
		- $A \sim B \implies [p, A; 1-p, C] \sim [p, B; 1-p, C]$
		- If an agent is indifferent between $A$ and $B$, then replacing one with the other in a more complex lottery should not change the agent's preference.
	- **Monotonicity:**
		- $A \succ B \implies (p > q \Rightarrow [p, A; 1-p, B] \succ [q, A; 1-q, B])$
		- If $A$ is preferred over $B$, then a lottery that gives $A$ with a higher probability should also be preferred. More of what you like is better.
	- **Decomposability:**
		- $[p, A; 1-p, [q, B; 1-q, C]] \sim [p, A; (1-p)q, B; (1-p)(1-q), C]$
		- Compound lotteries (lotteries within lotteries) can be **flattened** into a single equivalent lottery. This follows basic probability rules and avoids irrational complexity.

## Making Simple Decisions:
- [[Bayesian networks]] are **directed acyclic graphs (DAGs)** that represent the joint probability distribution over a set of variables. 
- Each node corresponds to a variable, and edges encode conditional dependencies.
- We use Bayesian networks to **compactly represent and reason** about uncertainty by decomposing complex joint distributions into local conditional distributions.
- They support efficient **inference**: computing the probability of some variables given others.
- **Example: $P(\text{Burglary} \mid \text{JohnCalls}= \text{true}, \text{MaryCalls}= \text{true})$**
	![[bayes-network-example.png]]
	- **Evidence variables**: JohnCalls = true, MaryCalls = true  
	- **Hidden variables**: Alarm, Earthquake  
	- **Query variable**: Burglary
	- We want:
	$$
	P(B \mid j, m) = \alpha \cdot P(B, j, m)
	$$

	- We expand the joint distribution:
	$$
	P(B, j, m) = \sum_E \sum_A P(B, E, A, j, m)
	$$
	- Using conditional independence:
	$$
	P(B, j, m) = \sum_E \sum_A P(B) \cdot P(E) \cdot P(A \mid B, E) \cdot P(j \mid A) \cdot P(m \mid A)
	$$
	- Then compute for both values of $B$ (true and false):
	- For $B = \text{true}$:
		$$
		P(b \mid j, m) = \alpha \cdot \sum_e \sum_a P(b) \cdot P(e) \cdot P(a \mid b, e) \cdot P(j \mid a) \cdot P(m \mid a)
		$$
	- For $B = \text{false}$:
		$$
		P(\neg b \mid j, m) = \alpha \cdot \sum_e \sum_a P(\neg b) \cdot P(e) \cdot P(a \mid \neg b, e) \cdot P(j \mid a) \cdot P(m \mid a)
		$$
	![[bayes-network-solution.png]]
	- Compute both unnormalized values and normalize them to ensure the total is 1.
## Acting
- Based on **utility theory**, agents can make decisions about states in the environment by calculating the **expected utility of possible actions**.
- To standardize such decision problems, we use the formalism of a [[Markov Decision Problem]] (MDP):
	- Set of states $S$
	- Set of actions $A$
	- Transition model $P(s′ \mid s, a)$, with $s, s′ ∈ S$ and $a ∈ A$
	- Reward function $R(s)$, with $s ∈ S$
	- **Policy**: a complete mapping $\pi$ that specifies for each state $s$ which action $\pi(s) ∈ A$ to take
- **Goal**: Find the **optimal policy** $\pi^*$ that maximizes the future expected reward
- Optimal policies can vary depending on the environment:
	- If the environment is **punishing**, the agent may try to escape or avoid additional steps
	- If the environment is **rewarding**, the agent may prefer to explore or stay in favorable states
- For **finite horizon problems**, the optimal policy depends on the current state and the number of remaining steps
	- This makes the policy **nonstationary** (changes over time)
- For **infinite horizon problems**, the optimal policy depends only on the current state
	- The policy is **stationary** (does not change over time)
- For stationary systems, there are two standard ways to assign utilities to state sequences:
	- **Additive rewards**:
		- $U_h([s_0, s_1, s_2, \dots]) = R(s_0) + R(s_1) + R(s_2) + \dots$
	- **Discounted rewards**:
		- $U_h([s_0, s_1, s_2, \dots]) = R(s_0) + \gamma R(s_1) + \gamma^2 R(s_2) + \dots$
		- The term $\gamma \in [0,1[$ is the **discount factor**
		- Ensures that the utility of an infinite sequence remains finite
		- Reflects how the agent values current vs. future rewards:
			- High $\gamma$ → agent cares strongly about future rewards
			- Low $\gamma$ → agent prioritizes immediate rewards
- The utility value for a state under a given policy can be calculated with two well-known methods:
	- [[Value Iteration]]:
		- Value iteration is an algorithm used to compute the **optimal value function** $v^*(s)$ and derive the **optimal policy** $\pi^*$
		- It directly applies the **Bellman optimality update** to improve the value function at each step
		- It merges policy evaluation and improvement into a single step
		- Formula:
			$$
			v_{k+1}(s) = \max_a \sum_{s', r} p(s', r \mid s, a) \left[ r + \gamma v_k(s') \right]
			$$

	- [[Policy Iteration]]:
		- Policy iteration is a two-step algorithm used to compute the **optimal policy** for a given MDP
		- It alternates between:
			- **Policy evaluation**: computing $v_\pi(s)$ under the current policy $\pi$
			- **Policy improvement**: updating $\pi$ to be greedy w.r.t. $v_\pi$
		- Repeats until the policy converges to $\pi^*$
		- Policy evaluation formula:
			$$
			v_{k+1}(s) = \sum_a \pi(a \mid s) \sum_{s', r} p(s', r \mid s, a) \left[ r + \gamma v_k(s') \right]
			$$
		- Policy improvement formula:
			$$
			\pi'(s) = \arg\max_a \sum_{s', r} p(s', r \mid s, a) \left[ r + \gamma v_\pi(s') \right]
			$$
