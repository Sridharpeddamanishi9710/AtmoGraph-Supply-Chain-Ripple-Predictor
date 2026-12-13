"""Load the checked-in graph and model artifacts used by the API."""

import csv
import json
import math
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import networkx as nx

PROJECT_ROOT = Path(__file__).resolve().parents[2]

NODE_FILES = {
    "suppliers": "suppliers_features.csv",
    "manufacturers": "manufacturers_features.csv",
    "ports": "ports_features.csv",
    "distributors": "distributors_features.csv",
    "disruption_events": "disruption_events_features.csv",
}
NLP_EVENT_FILE = "event_records.json"

EDGE_FILES = {
    "supplies_to": "supplies_to_features.csv",
    "ships_via": "ships_via_features.csv",
    "route_to": "route_influence_scores.csv",
    "delivers_to": "delivers_to_features.csv",
    "had_disruption": "had_disruption_features.csv",
}


@dataclass
class AtmoGraphData:
    graph: nx.MultiDiGraph
    nodes: list[dict[str, Any]]
    edges: list[dict[str, Any]]
    ports: list[dict[str, Any]]
    port_embeddings: list[dict[str, Any]]
    port_similarities: list[dict[str, Any]]
    gnn_metadata: dict[str, Any]


def _read_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as file:
        rows = list(csv.DictReader(file))
    if not rows:
        raise ValueError(f"Expected data rows in artifact: {path}")
    return rows


def _parse_value(key: str, value: str) -> Any:
    if value == "":
        return None
    try:
        number = float(value)
    except ValueError:
        return value
    if not math.isfinite(number):
        return None
    if key.endswith("_index"):
        return int(number)
    return number


def _parse_row(row: dict[str, str]) -> dict[str, Any]:
    return {key: _parse_value(key, value) for key, value in row.items()}


def _load_json(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as file:
        result = json.load(file)
    if not isinstance(result, dict):
        raise ValueError(f"Expected a JSON object in artifact: {path}")
    return result


def _load_event_records(path: Path) -> list[dict[str, Any]]:
    with path.open("r", encoding="utf-8") as file:
        records = json.load(file)
    if not isinstance(records, list):
        raise ValueError(f"Expected a JSON array in artifact: {path}")

    event_ids: set[str] = set()
    for index, record in enumerate(records):
        if not isinstance(record, dict):
            raise ValueError(f"Expected an event object at index {index}: {path}")
        event_id = record.get("event_id")
        if not isinstance(event_id, str) or not event_id:
            raise ValueError(f"Missing valid event_id at index {index}: {path}")
        if event_id in event_ids:
            raise ValueError(f"Duplicate NLP event ID: {event_id}")
        event_ids.add(event_id)
    return records


def load_artifacts(project_root: Path = PROJECT_ROOT) -> AtmoGraphData:
    """Load graph topology, route weights, and GNN exploratory outputs."""
    nodes: list[dict[str, Any]] = []
    node_types: dict[str, str] = {}
    graph = nx.MultiDiGraph()

    for node_type, filename in NODE_FILES.items():
        path = project_root / "outputs" / "processed_features" / "nodes" / filename
        for raw_row in _read_csv(path):
            node_id = raw_row["node_id"]
            if node_id in node_types:
                raise ValueError(f"Duplicate graph node ID: {node_id}")
            row = _parse_row(raw_row)
            attributes = {
                key: value
                for key, value in row.items()
                if key not in {"node_id", "node_index"} and value is not None
            }
            node = {
                "id": node_id,
                "type": node_type.removesuffix("s"),
                "label": node_id,
                "node_index": row.get("node_index"),
                "attributes": attributes,
            }
            nodes.append(node)
            node_types[node_id] = node["type"]
            graph.add_node(node_id, **node)

    event_path = project_root / "outputs" / NLP_EVENT_FILE
    for event in _load_event_records(event_path):
        event_id = event["event_id"]
        if event_id in node_types:
            raise ValueError(f"NLP event ID conflicts with graph node ID: {event_id}")
        node = {
            "id": event_id,
            "type": "disruption_event",
            "label": event.get("entity_name") or event_id,
            "node_index": None,
            "attributes": {
                key: value for key, value in event.items() if key != "event_id"
            },
            "origin": "nlp",
        }
        nodes.append(node)
        node_types[event_id] = node["type"]
        graph.add_node(event_id, **node)

    edges: list[dict[str, Any]] = []
    for relation, filename in EDGE_FILES.items():
        folder = "baseline" if relation == "route_to" else "processed_features/edges"
        path = project_root / "outputs" / folder / filename
        for index, raw_row in enumerate(_read_csv(path)):
            row = _parse_row(raw_row)
            source = raw_row["start_id"]
            target = raw_row["end_id"]
            if source not in node_types or target not in node_types:
                raise ValueError(
                    f"Edge {relation}[{index}] references an unknown node: "
                    f"{source} -> {target}"
                )
            attributes = {
                key: value
                for key, value in row.items()
                if key not in {"start_id", "end_id", "source_index", "target_index"}
                and value is not None
            }
            if relation == "route_to":
                influence = attributes.get("route_influence")
                if not isinstance(influence, (int, float)) or not 0 <= influence <= 1:
                    raise ValueError(
                        f"Invalid route influence on route edge {index}: {influence}"
                    )
            edge_id = f"{relation}:{index}"
            edge = {
                "id": edge_id,
                "source": source,
                "target": target,
                "type": relation,
                "attributes": attributes,
            }
            edges.append(edge)
            graph.add_edge(
                source,
                target,
                key=edge_id,
                relationship=relation,
                **attributes,
            )

    ports = [node for node in nodes if node["type"] == "port"]
    gnn_dir = project_root / "outputs" / "gnn_experiment"
    embedding_rows = _read_csv(gnn_dir / "port_gnn_embeddings.csv")
    port_embeddings = []
    for raw_row in embedding_rows:
        embedding = _parse_row(raw_row)
        port_id = embedding.pop("port_id")
        port_embeddings.append({"port_id": port_id, "embedding": embedding})

    similarity_rows = _read_csv(gnn_dir / "port_similarity_pairs.csv")
    port_similarities = []
    for raw_row in similarity_rows:
        row = _parse_row(raw_row)
        port_similarities.append(
            {
                "port_1": row["port_1"],
                "port_2": row["port_2"],
                "cosine_similarity": row["cosine_similarity"],
            }
        )

    return AtmoGraphData(
        graph=graph,
        nodes=nodes,
        edges=edges,
        ports=ports,
        port_embeddings=port_embeddings,
        port_similarities=port_similarities,
        gnn_metadata=_load_json(gnn_dir / "gnn_experiment_metadata.json"),
    )
