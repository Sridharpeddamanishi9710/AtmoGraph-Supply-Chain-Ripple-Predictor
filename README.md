# AtmoGraph: Supply Chain Ripple Effect Predictor

AtmoGraph is an AI-powered supply chain disruption analysis project that aims to understand how disruptions at one point in a supply chain can affect connected suppliers, manufacturers, ports, distributors, and transportation routes.

The project combines graph-based data analysis, Graph Neural Networks (GNN), Natural Language Processing (NLP), and interactive network visualization to analyze supply chain dependencies and estimate potential disruption ripple effects.

## Project Objectives

- Analyze supply chain datasets and identify important entities and relationships.
- Represent supply chain networks as graphs.
- Extract disruption-related information from news and other sources.
- Develop a heuristic baseline for multi-hop disruption propagation.
- Explore Graph Neural Networks for graph representation and disruption analysis.
- Visualize supply chain networks and potential ripple effects.
- Prepare model outputs for future backend and frontend integration.

## Datasets and Data Sources

AtmoGraph uses structured supply chain, transportation, port and disruption data to construct the supply chain network and analyze potential disruption impacts.

### 1. Supply Chain Network Dataset

Contains the entities and relationships required to construct the heterogeneous supply chain graph.

**Entities:**
- Suppliers
- Manufacturers
- Ports
- Distributors
- Disruption Events

**Original structured graph statistics (before NLP event integration):**
- Total nodes: 45
- Total relationships: 108
- Suppliers: 5
- Manufacturers: 5
- Ports: 13
- Distributors: 10
- Structured disruption events: 12

The application adds five NLP-extracted disruption-event nodes to this graph.
The current API graph therefore contains **50 nodes and 108 relationships**:
17 disruption-event nodes in total (12 structured and 5 NLP). The five NLP
events do not add relationships.

### 2. Port and Route Dataset

Contains transportation and route-related information used for feature engineering and heuristic ripple-effect analysis.

**Features:**
- Lead time (days)
- Transportation volume
- Distance (km)
- Average freight cost (USD)
- Average port congestion
- Dependency weight
- Transportation mode
- Cargo type

**Dataset statistics:**
- Total route records: 50
- Unique source-destination pairs: 44
- Encoded route feature matrix: 50 × 15

### 3. Port Disruption Dataset

Contains historical port disruption records and their associated impact information.

**Attributes:**
- Port identifiers
- Disruption severity
- Average affected days
- Reduction days
- Shutdown days
- Recovery days

The disruption information is used to prepare port-level prediction targets.

Currently:
- Total ports: 13
- Ports with observed target labels: 4
- Ports with unknown historical targets: 9

Unknown historical values are retained as missing targets rather than incorrectly treating them as zero-impact events.

### 4. News and External Disruption Information

An initial NLP event-extraction and graph-integration path is implemented using
five sample news records. The event output is stored in
`outputs/event_records.json` and the API loader exposes each record as a
`disruption_event` node with its available event fields. The React dashboard
renders these nodes and distinguishes them with an NLP marker.

The current sample events have no available dates and no matched graph node
IDs. They remain visible as event nodes, but no port relationships are created
for them. Entity-to-node mapping, date enrichment, and broader news collection
remain future work.

### Dataset Usage

| Dataset | Project Component | Purpose |
|---|---|---|
| Supply Chain Network Data | Graph Construction | Create nodes and relationships |
| Port and Route Data | Feature Engineering | Prepare graph and route features |
| Port Disruption Data | Prediction Target Preparation | Prepare historical disruption targets |
| News and External Information | NLP Module | Extract disruption events and entities |

**Data transparency:** The original structured graph combines prepared records
with manually approximated geographic information. The API graph adds five
sample NLP events without changing the original 108 relationships. Their
unmatched node IDs and unavailable dates remain null; the events are not
presented as linked port disruptions. Complete historical coverage and
production news integration remain under development.

## My Role: Team Leader, Data Scientist & GNN Developer

**Team:** Group 15  
**Team Member:** Sridhar Pedhamanishi  
**Branch:** `sridhar`

My responsibilities include:

- Supply chain dataset analysis and preprocessing.
- Node and edge feature engineering.
- Heterogeneous graph construction using PyTorch Geometric.
- Development of a heuristic ripple-effect propagation baseline.
- Experimental heterogeneous GNN architecture development.
- Port embedding generation and similarity analysis.
- Model output validation and documentation.

## Team Members and Responsibilities

| Team Member | Role | Responsibilities |
|---|---|---|
| Sridhar Pedhamanishi | Team Leader / Data Scientist / GNN Developer | Data analysis, graph features, heuristic baseline and GNN |
| Krish Mangal | Graph Database Engineer | Neo4j database and graph relationships |
| Sneha | NLP Engineer | News preprocessing, entity extraction and disruption identification |
| Vedant | Frontend Developer | React interface and network visualization |

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Core development |
| Pandas and NumPy | Data processing and numerical analysis |
| NetworkX | Supply chain graph analysis and propagation |
| PyTorch | Deep learning |
| PyTorch Geometric | Heterogeneous GNN implementation |
| Scikit-learn | Feature encoding and scaling |
| Matplotlib | Graph visualization |
| Neo4j | Planned graph database integration |
| FastAPI | REST API and frontend integration |
| React | Dashboard frontend |
| React Flow | Interactive network visualization |
| Git and GitHub | Version control and collaboration |

## Project Architecture

The current application consists of the following components:

1. **Data Processing:** Collect, inspect and preprocess supply chain datasets.
2. **Graph Data:** The API loads the prepared heterogeneous graph into
   NetworkX. Neo4j database integration remains planned.
3. **NLP Module:** Extract disruption events and relevant entities from news sources.
4. **Heuristic Baseline:** Estimate ripple effects using route influence and graph propagation.
5. **GNN Module:** Generate graph-based node representations for experimental disruption analysis.
6. **Backend:** FastAPI loads the graph artifacts, exposes the graph and GNN
   artifacts, and provides heuristic ripple analysis.
7. **Frontend:** A React dashboard uses React Flow to display the network,
   including the five NLP event nodes.

The heuristic uses the existing route relationships. The five NLP event nodes
are currently unconnected and therefore do not affect heuristic propagation.

## Work Completed: Week 1 to Week 4

### Week 1: Project Understanding and Setup

- Studied the problem statement and project objectives.
- Explored supply chain datasets and potential data sources.
- Identified important supply chain entities and relationships.
- Studied graph databases and Graph Neural Networks.
- Formed Group 15 and assigned team responsibilities.
- Created the GitHub repository and development environment.

### Week 2: GNN Feature Engineering

- Analyzed node and edge attributes.
- Performed data cleaning and preprocessing.
- Applied categorical encoding and numerical scaling.
- Created global node ID mappings.
- Generated node feature matrices and edge indices.
- Converted processed features into PyTorch tensors.
- Constructed the heterogeneous graph using PyTorch Geometric.

### Week 3: GNN Feature Preprocessing and Validation

- Analyzed repeated source-destination route connections.
- Selected and encoded route features.
- Generated a 50 × 15 route feature matrix.
- Converted route features into PyTorch tensors.
- Prepared port disruption prediction targets.
- Validated graph structure, node mappings and edge indices.
- Exported processed graph data and metadata.

### Week 4: Heuristic Ripple Baseline and Experimental GNN

- Analyzed route attributes and their influence on supply chain dependencies.
- Developed a heuristic route influence scoring method.
- Implemented cycle-safe multi-hop disruption propagation.
- Tested disruption scenarios using different severity levels.
- Developed a heterogeneous GraphSAGE-based GNN architecture.
- Completed the GNN forward pass and generated node embeddings.
- Generated port embedding similarity results.
- Compared heuristic baseline outputs with experimental GNN outputs.
- Created unified CSV and JSON output formats.
- Completed artifact and numerical validation.

## Current Graph Statistics

| Component | Count |
|---|---:|
| Original Structured Nodes | 45 |
| Total Relationships | 108 |
| Suppliers | 5 |
| Manufacturers | 5 |
| Ports | 13 |
| Distributors | 10 |
| Structured Disruption Events | 12 |
| Route Connections | 50 |

The API graph adds five NLP disruption-event nodes, for a current total of
**50 nodes and 108 relationships**. The disruption-event total in that API
graph is 17. No relationships are added for the unmatched NLP events.

### Graph Relationship Types

| Relationship | Count |
|---|---:|
| Supplies To | 25 |
| Ships Via | 9 |
| Route To | 50 |
| Delivers To | 12 |
| Had Disruption | 12 |

## Heuristic Ripple-Effect Baseline

The heuristic baseline estimates how a disruption can propagate through connected ports.

The route influence calculation uses dependency weight and normalized route volume:

`Route Influence = Dependency Weight × Normalized Volume`

The propagation algorithm evaluates simple paths up to a maximum of four hops and retains the strongest path score for each destination.

The baseline generates:
- Route influence scores.
- Multi-hop impact scores.
- Strongest propagation paths.
- Scenario-based disruption analysis.
- Impact visualization.

These are relative heuristic estimates, not calibrated real-world probabilities.

## Experimental GNN Implementation

A heterogeneous GraphSAGE-based GNN architecture was implemented using PyTorch Geometric.

**Architecture configuration:**
- Hidden dimension: 32
- GNN layers: 2
- Dropout: 0.2
- Trainable parameters: 22,912

The experimental implementation successfully:
- Processes all five node types.
- Performs a heterogeneous graph forward pass.
- Generates 32-dimensional node embeddings.
- Generates port embedding similarity results.

**Current limitation:** The GNN has not been trained. Only 4 of the 13 ports have observed disruption target labels. Therefore, supervised training and reliable predictive evaluation are not yet established. Embedding similarities are exploratory and should not be interpreted as disruption probabilities.

The checked-in GNN outputs correspond to the original 45-node structured graph.
The five later NLP event nodes are included in the API graph response, but have
not been added to the GNN feature artifacts or used to regenerate embeddings.

## Repository Structure

```text
AtmoGraph-Supply-Chain-Ripple-Predictor/
│
├── notebooks/
│   ├── 02_gnn_feature_engineering.ipynb
│   ├── 03_gnn_feature_preprocessing.ipynb
│   └── 04_heuristic_ripple_baseline.ipynb
│
├── docs/
│   ├── FEATURE_PREPROCESSING_SUMMARY.md
│   ├── week3_route_feature_preprocessing.md
│   ├── week4_heuristic_baseline.md
│   └── week4_heuristic_baseline_and_gnn.md
│
├── outputs/
│   ├── event_records.json
│   ├── processed_features/
│   ├── prediction_targets/
│   ├── baseline/
│   └── gnn_experiment/
│
├── src/
│   └── atmo_graph/
├── dashboard/
│   └── src/
├── tests/
│   └── test_data.py
├── README.md
├── requirements.txt
└── .gitignore
```

## Current Project Status

- [x] Project setup and team formation
- [x] Dataset exploration and graph planning
- [x] GNN feature engineering
- [x] Heterogeneous graph construction
- [x] Route feature preprocessing
- [x] Prediction target preparation
- [x] Heuristic ripple-effect baseline
- [x] Multi-hop propagation and scenario validation
- [x] Experimental heterogeneous GNN architecture
- [x] GNN forward pass and embedding generation
- [x] Baseline and GNN output analysis
- [x] Unified CSV and JSON output generation
- [x] Week 4 artifact validation
- [x] FastAPI backend for graph data and heuristic ripple analysis
- [ ] Additional labelled disruption data collection
- [ ] GNN training and predictive evaluation
- [x] FastAPI backend integration
- [x] React dashboard frontend
- [x] API and dashboard integration smoke test for NLP event nodes
- [ ] NLP event-to-node matching and date enrichment
- [ ] End-to-end testing with broader real-world news data

## Run the API

From the repository root, create the Python 3.11 environment once if needed,
then install runtime dependencies and start the backend with that interpreter:

```powershell
# Run once only if the project .venv does not exist
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn src.atmo_graph.app:app --host 127.0.0.1 --port 8000 --http h11 --ws none
```

The API reads the existing graph, route-influence, embedding, and similarity CSV
artifacts under `outputs/`, along with `outputs/event_records.json`, at startup.
The five NLP records are appended as event nodes; no relationships are inferred
for their unmatched IDs. The API does not load or claim predictions from the
untrained GNN. The backend uses Python's standard-library CSV reader; Pandas is
not required by the API. Interactive API documentation is available at
`http://127.0.0.1:8000/docs`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Backend and artifact status |
| GET | `/graph` | React-friendly graph nodes and edges |
| GET | `/ports` | Available source ports |
| POST | `/analysis/ripple` | Dynamic heuristic analysis |
| GET | `/gnn/ports/embeddings` | Exploratory port embeddings |
| GET | `/gnn/ports/similarities` | Exploratory port similarity pairs |

Submit ripple analysis as JSON, for example:

```json
{"source_port": "PORT_INMAA", "severity": 3}
```

Severity must be 1, 2, or 3. Ripple scores are relative heuristic estimates,
not calibrated probabilities. GNN endpoints return untrained exploratory
outputs and are separate from heuristic analysis.

## Run the dashboard

Start the backend separately using the command above. In another terminal:

```powershell
cd dashboard
npm install
npm run dev
```

Vite prints the local dashboard URL. The frontend connects to
`http://127.0.0.1:8000` by default; set `VITE_API_BASE_URL` to override it.
Vite's Rollup dependency is mapped to the matching official
`@rollup/wasm-node` build so the Windows native Rollup module is not loaded.

## Future Scope

- Improve historical disruption data coverage.
- Train and evaluate the GNN when sufficient labelled data is available.
- Expand NLP event-to-node mapping and date enrichment beyond the initial
  five-node graph integration.
- Connect the graph database, backend and prediction modules.
- Develop interactive network visualization.
- Test the integrated application using realistic disruption scenarios.

## Project Goal

The ultimate goal of AtmoGraph is to develop an integrated supply chain analysis system that identifies disruptions, analyzes network dependencies and helps understand their potential ripple effects across the supply chain.