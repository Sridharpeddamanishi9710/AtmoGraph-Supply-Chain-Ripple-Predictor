
# Week 4 - Heuristic Ripple Effect Baseline

## 1. Objective

Develop a heuristic baseline to estimate how a disruption at one
port can propagate through connected ports in the AtmoGraph
supply chain network.

## 2. Route Feature Analysis

Analyzed 50 route records covering 13 ports and identified
44 unique source-destination pairs. Six pairs contain repeated
route connections. All 50 route records were preserved using
a NetworkX MultiDiGraph.

The selected route features were:
- Dependency weight
- Shipment volume

Freight cost was excluded because it was perfectly correlated
with distance in the analyzed data. Port congestion was not
given a strong influence because its observed range was narrow.
Lead time was reserved for future delay-related analysis.

## 3. Heuristic Influence Calculation

Volume was normalized using min-max normalization:

normalized_volume = (volume - min_volume) /
                    (max_volume - min_volume)

Route influence was calculated as:

route_influence = dependency_weight * normalized_volume

This produces relative route influence scores between 0 and 1
for the current dataset.

## 4. Multi-Hop Disruption Propagation

Implemented a cycle-safe propagation algorithm using
NetworkX MultiDiGraph.

The algorithm:
- Starts from a selected disruption source port.
- Propagates impact through outgoing route connections.
- Multiplies impact by route influence at each hop.
- Prevents revisiting ports within an individual path.
- Retains the strongest path score for each destination.
- Limits propagation to a maximum of four hops.

## 5. Scenario Testing

Tested disruption scenarios using PORT_USNYC and PORT_INMAA
as source ports.

For PORT_INMAA, the highest downstream impact at severity 3
was observed at PORT_CAVAN, with a heuristic score of 0.9747.
PORT_CNSHA followed with a score of 0.2617.

Tested severity levels 1, 2 and 3 using severity / 3 as the
initial impact value.

All 13 ports passed monotonicity and proportional scaling
validation checks.

## 6. Validation

The following checks were completed:
- Route influence scores contained no missing values.
- Route influence scores remained within the expected range.
- All 50 route records were preserved.
- Propagation paths were checked for cycles.
- Impact scores remained between 0 and 1.
- All severity scenarios passed monotonicity checks.
- All severity scenarios passed proportional scaling checks.
- Five baseline output artifacts were saved and verified.

## 7. Output Artifacts

Saved under outputs/baseline/:

1. route_influence_scores.csv
2. scenario_impact_scores.csv
3. strongest_propagation_paths.csv
4. port_inmaA_ripple_effect.png
5. heuristic_baseline_metadata.json

## 8. Limitations

The heuristic scores are relative estimates and are not
calibrated probabilities or confirmed real-world predictions.
Route feature values were approximately reconstructed using
saved scaler metadata.

Historical disruption targets are available for only four
of the thirteen ports. Therefore, the current dataset does
not support reliable supervised GNN training and evaluation.

## 9. Conclusion

A heuristic baseline for supply chain disruption propagation
was implemented, tested across multiple scenarios, validated
and documented. This baseline provides an initial reference
for the upcoming experimental GNN implementation and
comparison.
