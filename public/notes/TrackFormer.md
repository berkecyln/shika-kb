#AdvancedDeepLearning
## Definition
- TrackFormer extends [[DETR]] to handle **multi-object tracking (MOT)**.
- It introduces a mechanism to track objects across video frames using [[Transformers|transformer]]-based queries.
- One of the model type of [[Vision Transformers]].
## Architecture
![[trackformer.png]]
- Based on DETR's encoder-decoder transformer structure.
- Key innovation: **re-use “active” object queries** from the previous frame in the current frame.
    - These queries carry **identity and position information** forward in time.
    - This allows the model to **re-detect and associate** objects across frames.
- The rest of the pipeline (CNN backbone, encoder, decoder, FFN heads) remains similar to DETR.
## Applications
- **Multi-object tracking in videos**
    - Track people, vehicles, or objects across time without hand-designed tracking rules.
- Works on surveillance, sports analytics, autonomous driving, etc.
## Advantages & Disadvantages
| **Advantages**                                                    | **Disadvantages**                                                            |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Fully learned tracking — no need for Kalman filters or heuristics | Still inherits DETR's **slow training** and **sensitivity to small objects** |
| Reuses DETR's clean architecture and set-based predictions        | Requires careful handling of long-term occlusion and re-identification       |
| Identity tracking is done **end-to-end via query propagation**    | May not generalize well without large video datasets                         |

