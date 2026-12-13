"""FastAPI application for AtmoGraph graph and heuristic analysis."""

from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from .analysis import analyze_ripple_effect
from .data import AtmoGraphData, load_artifacts

artifacts: AtmoGraphData = load_artifacts()

app = FastAPI(
    title="AtmoGraph Supply Chain Ripple Predictor",
    description=(
        "Supply-chain graph data, heuristic ripple analysis, and exploratory "
        "outputs from an untrained GNN."
    ),
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RippleAnalysisRequest(BaseModel):
    source_port: str = Field(min_length=1)
    severity: int = Field(ge=1, le=3)


@app.get("/health")
def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "graph": {"nodes": len(artifacts.nodes), "edges": len(artifacts.edges)},
        "gnn": {
            "trained": artifacts.gnn_metadata.get("trained", False),
            "output_type": "exploratory embeddings and similarities",
        },
    }


@app.get("/graph")
def get_graph() -> dict[str, Any]:
    """Return React-friendly nodes and links for network visualization."""
    return {"nodes": artifacts.nodes, "edges": artifacts.edges}


@app.get("/ports")
def get_ports() -> dict[str, Any]:
    return {"ports": artifacts.ports}


@app.post("/analysis/ripple")
def ripple_analysis(request: RippleAnalysisRequest) -> dict[str, Any]:
    port_ids = {port["id"] for port in artifacts.ports}
    if request.source_port not in port_ids:
        raise HTTPException(
            status_code=404,
            detail=f"Unknown source port: {request.source_port}",
        )
    return analyze_ripple_effect(
        artifacts.graph,
        source_port=request.source_port,
        severity=request.severity,
    )


@app.get("/gnn/ports/embeddings")
def get_port_embeddings() -> dict[str, Any]:
    return {
        "trained": artifacts.gnn_metadata.get("trained", False),
        "interpretation": artifacts.gnn_metadata.get(
            "similarity_interpretation",
            "Exploratory embeddings from an untrained model",
        ),
        "embedding_dimension": artifacts.gnn_metadata.get("embedding_dimension"),
        "embeddings": artifacts.port_embeddings,
    }


@app.get("/gnn/ports/similarities")
def get_port_similarities() -> dict[str, Any]:
    return {
        "trained": artifacts.gnn_metadata.get("trained", False),
        "interpretation": artifacts.gnn_metadata.get(
            "similarity_interpretation",
            "Exploratory similarity from untrained embeddings",
        ),
        "pairs": artifacts.port_similarities,
    }
