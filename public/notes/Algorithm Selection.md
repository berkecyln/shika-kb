#AutoML
## Definition
- **What is algorithm selection?**  
	-  Algorithm selection is the process of automatically choosing the most appropriate learning algorithm (or configuration) from a predefined portfolio for a given dataset and task. 
	- It leverages past experience and dataset characteristics to predict which algorithm will perform best without exhaustively testing all options.
- **Mathematical definition**  
	- Let:
		- $p(D)$ be a probability distribution over datasets $D \in \mathcal{D}$,  
		- $\mathcal{P}$ be a portfolio of algorithms $A \in \mathcal{P}$, and  
		- $c : \mathcal{P} \times \mathcal{D} \to \mathbb{R}$ be a cost metric (e.g., runtime or error).  
	- The per-instance algorithm selection problem seeks a mapping $s: \mathcal{D} \to \mathcal{P}$ that minimizes the expected cost:
  $$
    \underset{s}{\arg\min}\;\int_{D} c\bigl(s(D), D\bigr)\,p(D)\,\mathrm{d}D.
  $$

- **Parts of Algorithm Selection**  
	- Each component plays a distinct role in identifying the best algorithm for a dataset:
	- **Portfolio**  
		- A collection of candidate algorithms (and/or configurations) from which one is selected.
	- **Training Datasets**  
		- Historical datasets used to learn how dataset characteristics relate to algorithm performance.
	- **Feature Extraction**  
		- The process of computing “meta‐features” that describe properties of each dataset in a cost‐effective way.
	- **Algorithm Selector**  
		- A meta‐model that, given the extracted features, predicts which algorithm (or set of algorithms) will perform best.
	- **Performance Model**  
		- The underlying predictive model (or ensemble) used by the selector to estimate algorithm performance or rank algorithms.
## System Overview
- The AutoML algorithm‐selection pipeline transforms raw datasets into tailored algorithm choices through a sequence of interdependent components. 
![[algortihm-selection.png]]
- Each step builds on the previous one, ensuring efficient, accurate recommendations:
	1. **Define a Portfolio**  
	2. **Assemble Training Datasets**  
	3. **Extract Meta-Features**  
	4. **Select Algorithms**
	5. **Train a Performance Model**  	
### Portfolio
- The **portfolio** is the universe of candidate methods from which the selector can choose. Its composition directly shapes the possible outcomes and baseline comparisons.
- **Single Best Algorithm**  
	- The one algorithm that achieves the highest average performance across all historical datasets; provides a simple yet strong baseline.
- **Virtual Best Algorithm**  
	- An oracle that, for each dataset, “knows” which algorithm would perform best; defines the theoretical upper bound on selector performance.
- **Importance**  
	- By measuring the gap between a selector’s results and these two baselines, we quantify how much improvement the selector actually delivers.
### Training Datasets
- Historical datasets are needed to teach the selector how dataset characteristics map to algorithm performance.
- **Dataset Splitting**  
	- Partition your collection into a **training set** (to learn the selector) and a **test set** (to evaluate it impartially).
- **Balancing Difficulty**  
	- Ensure both easy and hard problems appear in each split so the selector does not become biased toward a narrow difficulty range.
- **Diversity Requirement**  
	- A wide variety of dataset domains, sizes, and feature types is essential for the selector to generalize to new, unseen tasks.
### Feature Extraction
- Before any prediction can occur, raw datasets are summarized into **meta‐features**—numerical descriptors that are cheap to compute relative to full algorithm runs.
- **Purpose**  
	- Capture dataset “shape” statistics that correlate with algorithm behavior without incurring high evaluation cost.
- **Syntactic & Information-Theoretic Features**  
	- Static, analytical measurements of a dataset’s structure and statistical properties (e.g., number of attributes, class entropy) computed without training any models.  
	- Examples: number of numeric vs. categorical attributes, class entropy, feature–target correlations, fraction of missing values.
- **Probing (Landmarker) Features**  
	- Quick, empirical tests where simple or short‐run algorithms are executed on the data (or a small sample) to observe their performance as a proxy for dataset learnability.  
	- Examples: accuracy of a decision stump, majority‐class accuracy, short (1% data) runs of a complex learner.  
	- Often more predictive than purely statistical descriptors.
- **Emerging No-Feature Methods**  
	- Directly ingest raw data structures (e.g., graphs, tensors) into a deep model—promising but not yet widely adopted.
- **Algorithm Features (Optional)**  
	- Describe algorithms themselves (code complexity, parameter counts) to improve interpretability and capture algorithmic biases.
### Algorithm Selection  
- This is the **meta‐learning phase** where we build the model that will predict algorithm performance.  
- **Inputs:**  
	- Portfolio of candidate algorithms  
	- Training datasets  
	- Extracted meta‐features for each training dataset  
- **Training:**  
	- Fit on a “meta‐dataset” of $(\text{meta‐features}, \text{actual performance})$ pairs.  
- **Enhancements:**  
	- Weight training examples by performance gap to emphasize critical cases.  
	- Incorporate feature‐computation cost into the loss so the selector balances accuracy and total runtime.  
- **Output:**  
	- A **trained performance model** (the meta‐model) ready for deployment.  
### Performance Model  
- This is the **deployment phase** where we use the trained meta‐model to choose algorithms for new datasets.  
- **Inputs:**  
	- Trained performance model from the meta‐learning phase  
	- Meta‐features extracted from each new dataset  
- **Outputs:**  
	- Algorithm recommendation(s) for each new dataset, in one of the following modes:  
		- **Single Best:** Recommend one algorithm.  
		- **Ranked List:** Provide a top-\(n\) ranking of algorithms.  
		- **Ensemble:** Combine several top candidates (e.g., via voting or stacking).  
- **Model Types**  
		![[perfırmance-model-types.png|500]]
	- **Portfolio‐Wide Classifier:** Predicts the best algorithm directly (e.g., random forest, SVM).  
	- **Individual Regressors:** One regressor per algorithm that forecasts runtime or accuracy, then picks the top performer.  
	- **Hybrid/Pairs:** Learn pairwise comparisons or use collaborative‐filtering to capture relationships between algorithms.
- **Selection Frequency:**  
	- **One-Shot:** Make a single choice before full training—ideal for static datasets.  
	- **Multi-Shot/Online:** Continuously re-evaluate features or performance (e.g., on data streams) and adapt choices dynamically.  
- **Integration with Hyperparameter Tuning:**  
	- Use as a front end to narrow candidates before expensive hyperparameter searches, or jointly optimize algorithm choice and settings.  
## Combinatorial Problems
- **Motivation**  
	- Algorithm selection techniques were first developed for combinatorial search and optimization domains (e.g., SAT, CSP) and have driven major performance gains beyond machine learning.
- **Example Algorithms**  
	- Constraint solvers, search heuristics, and modeling choices (e.g., variable ordering, propagation strategies).
- **Features for Combinatorial Instances**  
	- Structural metrics: number of variables, constraints or clauses, and their ratios.  
	- Graph‐based features: connectivity of variable‐constraint graphs.  
	- Probing data: search tree size or number of propagations within a time limit.  
	- Constraint tightness or symmetry measures.
- **Example System: SATzilla**  
	- **Portfolio**: Seven SAT solvers trained on 4,811 instances.  
	- **Features**: 33 syntactic and 15 probing features.  
	- **Performance Model**: Ridge regression to predict log-runtime per solver, later enhanced with random forests for pairwise algorithm comparisons and voting aggregation.  
	- **Pipeline Enhancements**: Pre-solving schedules, feature‐computation time prediction, hierarchical selection, and portfolio pruning.  
	- SATzilla has won multiple competitions, demonstrating the power of algorithm selection in practice.  
