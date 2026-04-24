#DeepLearning #AdvancedDeepLearning #ComputerVision
## Definition
- A **World Model** goes beyond standard [[Foundation Models]] by learning an internal representation of the environment's physics and dynamics.
- It consists of two main components:
    - **State Representation:** Encodes the current state of the world (from observations like images).
    - **Dynamics Model:** Predicts the distribution of **future states** conditioned on the current state and (optionally) actions.
- **Goal:** Enable an AI system to "think" by simulating future outcomes, planning actions, and reasoning about counterfactuals without acting in the real world.
- Unlike pure generation (creating a pretty image), a world model focuses on understanding **cause and effect** and temporal evolution.

## Models
#### V-JEPA (Video Joint Embedding Predictive Architecture)
- **Core Idea:** Learn semantic representations from video by predicting **missing information** in a high-level feature space, **without** using a pixel-level decoder.
![[V-JEPA.png]]
- **Motivation:**
    - Standard reconstruction (like [[Autoencoders]]) often focuses on unnecessary pixel details (compression) rather than semantics.
    - V-JEPA avoids this by predicting **latent embeddings** directly.
- **Architecture:**
    - **Encoder:** Processes the visible parts of the video (context) into latent tokens.
    - **Predictor:** Takes the context embeddings and predicts the embeddings of the masked (missing) spatio-temporal regions.
    - **Targets:** The targets are the embeddings of the masked regions produced by a target encoder (updated via EMA, similar to [[Self-Distillation#DINO]]).
- **Loss:** Minimizes the distance (L1/L2) between predicted embeddings and actual target embeddings.
- **Key Feature:** Because it has **no decoder** (it doesn't reconstruct pixels), it is forced to capture abstract, semantic features needed for prediction (planning/reasoning) rather than texture details.
