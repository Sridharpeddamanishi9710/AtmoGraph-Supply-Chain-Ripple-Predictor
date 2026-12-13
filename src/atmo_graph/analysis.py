"""Heuristic disruption propagation over the route portion of the graph."""

from typing import Any

import networkx as nx

MAX_HOPS = 4


def analyze_ripple_effect(
    graph: nx.MultiDiGraph,
    source_port: str,
    severity: int,
    max_hops: int = MAX_HOPS,
) -> dict[str, Any]:
    """Return strongest simple-path impact scores for a severity scenario."""
    initial_impact = severity / 3
    impact_scores = {node: 0.0 for node, data in graph.nodes(data=True) if data["type"] == "port"}
    hop_levels: dict[str, int | None] = {port: None for port in impact_scores}
    strongest_paths: dict[str, list[str]] = {port: [] for port in impact_scores}

    impact_scores[source_port] = initial_impact
    hop_levels[source_port] = 0
    strongest_paths[source_port] = [source_port]
    frontier = [(source_port, initial_impact, [source_port])]

    for hop in range(1, max_hops + 1):
        next_frontier = []
        for current_port, current_score, visited_path in frontier:
            for _, target, _, edge_data in graph.out_edges(
                current_port, keys=True, data=True
            ):
                if edge_data.get("relationship") != "route_to" or target in visited_path:
                    continue
                new_score = current_score * edge_data["route_influence"]
                new_path = visited_path + [target]
                if new_score > impact_scores[target]:
                    impact_scores[target] = new_score
                    hop_levels[target] = hop
                    strongest_paths[target] = new_path
                next_frontier.append((target, new_score, new_path))
        frontier = next_frontier
        if not frontier:
            break

    affected_ports = [
        {
            "port_id": port,
            "impact_score": score,
            "hop_count": hop_levels[port],
            "propagation_path": strongest_paths[port],
        }
        for port, score in impact_scores.items()
        if port != source_port and score > 0
    ]
    affected_ports.sort(key=lambda result: result["impact_score"], reverse=True)
    for rank, result in enumerate(affected_ports, start=1):
        result["rank"] = rank

    return {
        "source_port": source_port,
        "severity": severity,
        "initial_impact": initial_impact,
        "max_hops": max_hops,
        "method": "Cycle-safe strongest simple-path propagation",
        "affected_ports": affected_ports,
        "unreachable_ports": [
            port
            for port, score in impact_scores.items()
            if port != source_port and score == 0
        ],
    }
