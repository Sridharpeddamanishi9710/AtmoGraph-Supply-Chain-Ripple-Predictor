# Week 4: Heuristic Ripple Effect Baseline and Experimental GNN

## 1. Objective

The objective of Week 4 was to develop a heuristic baseline for supply chain disruption propagation, implement an experimental heterogeneous Graph Neural Network (GNN), and examine the outputs of both approaches.

## 2. Heuristic Baseline Development

A directed NetworkX MultiDiGraph was constructed using the prepared supply chain route data. All 50 route records were retained, including repeated source-destination pairs.

The route influence formula was:

Route Influence = Dependency Weight × Normalized Volume

A cycle-safe propagation algorithm was implemented to calculate the strongest simple-path impact across multiple hops. Different disruption source ports and severity levels were tested.

Validation confirmed that impact scores increased monotonically with input severity. These scores represent relative heuristic impact, not calibrated probabilities.

## 3. Experimental GNN Implementation

A two-layer heterogeneous GraphSAGE architecture was implemented using PyTorch Geometric.

Model configuration:
- Node types: 5
- Relationship types: 5
- Hidden dimensions: 32
- GNN layers: 2
- Dropout: 0.2
- Trainable parameters: 22,912
- Execution device: CPU

The model generated 32-dimensional embeddings for all 45 nodes across the five node types.

The forward pass completed successfully. All 20 embedding validation checks passed, confirming the expected dimensions and finite values.

## 4. Port Embedding Analysis

The model generated embeddings for 13 ports and calculated a 13 × 13 cosine similarity matrix, resulting in 78 unique port-pair comparisons.

The highest observed similarity was between PORT_GBFXT and PORT_BRSSZ, with a cosine similarity of approximately 0.958.

These similarities are exploratory results from an untrained model. They must not be interpreted as disruption probabilities or validated supply chain relationships.

## 5. Baseline and GNN Comparison

| Aspect | Heuristic Baseline | Experimental GNN |
|---|---|---|
| Approach | Rule-based propagation | Heterogeneous GraphSAGE |
| Input | Route influence and disruption severity | Node features and graph relationships |
| Output | Multi-hop impact scores | Node embeddings |
| Training | Not required | Not completed |
| Validation | Scenario and severity checks | Forward pass and embedding checks |
| Current limitation | Depends on selected heuristic weights | Insufficient labelled data for credible supervised evaluation |

The heuristic baseline currently provides scenario-based impact estimates. The GNN currently provides exploratory node representations. A direct prediction-performance comparison is not yet possible.

## 6. Generated Artifacts

Heuristic baseline:
- route_influence_scores.csv
- scenario_impact_scores.csv
- strongest_propagation_paths.csv
- port_inmaA_ripple_effect.png
- heuristic_baseline_metadata.json

Experimental GNN:
- port_gnn_embeddings.csv
- port_embedding_similarity.csv
- port_similarity_pairs.csv
- suppliers_embeddings.csv
- manufacturers_embeddings.csv
- ports_embeddings.csv
- distributors_embeddings.csv
- disruption_events_embeddings.csv
- gnn_experiment_metadata.json
- baseline_vs_gnn_comparison.csv

## 7. Limitations

Only four of the thirteen ports have observed disruption target labels. The remaining nine have unknown historical target values. Therefore, the available labelled data is insufficient for reliable supervised GNN training and evaluation.

The GNN architecture and forward pass have been implemented, but the model has not been trained. Its embeddings and similarity values are experimental and are not validated predictions.

The heuristic scores are relative estimates based on selected route attributes and propagation rules. They are not calibrated probabilities or confirmed real-world forecasts.

## 8. Conclusion

Week 4 successfully delivered a cycle-safe heuristic ripple effect baseline and an experimental heterogeneous GNN implementation. Both approaches were validated at their current development stages, and their outputs and limitations were documented.

The heuristic baseline provides an initial explainable method for examining disruption propagation. The GNN implementation establishes the foundation for future graph-based representation learning. Further labelled data, model training, evaluation, and full application integration are required before reliable predictive claims can be made.

Development status: Heuristic baseline completed; experimental GNN architecture and embedding generation completed; initial NLP event integration into the API graph and dashboard completed; supervised training and predictive evaluation pending.

## 9. NLP Event and Application Integration (Post-Week 4)

The original structured graph described above contains 45 nodes and 108
relationships, including 12 structured disruption-event nodes. The application
now loads five additional NLP event records from
`outputs/event_records.json` as `disruption_event` nodes. The API graph
therefore contains 50 nodes and 108 relationships, including 17 disruption
events. No relationships are added for the NLP records.

The five sample events are included in the FastAPI `/graph` response and
rendered by the React dashboard with an NLP marker. The loader preserves
available event fields and null values, and rejects duplicate or conflicting
event IDs. The original graph nodes, relationships, heuristic route logic, and
GNN artifacts remain unchanged.

All five sample events currently have null `event_date` and
`matched_node_id` values. Their dates are not present in the sample news text,
and the events have not been mapped to graph nodes. Consequently, they are
visible in the graph but do not participate in port relationships or heuristic
ripple propagation.

The heterogeneous GraphSAGE prototype remains untrained. Its checked-in
features and embeddings correspond to the original 45-node structured graph;
the five NLP events have not been added to the GNN feature artifacts or used
to regenerate embeddings. Only four of the thirteen ports have observed
disruption target labels, so supervised training and predictive evaluation
remain pending.
