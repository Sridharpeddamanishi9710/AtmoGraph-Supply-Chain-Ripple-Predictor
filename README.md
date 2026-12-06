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

**Current graph statistics:**
- Total nodes: 45
- Total relationships: 108
- Suppliers: 5
- Manufacturers: 5
- Ports: 13
- Distributors: 10
- Disruption events: 12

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

News and external disruption information are planned inputs for the NLP component.

The objective is to:
- Collect relevant supply chain and port disruption news.
- Extract named entities.
- Identify disruption events.
- Map extracted entities and events to the supply chain graph.

This component is under development.

### Dataset Usage

| Dataset | Project Component | Purpose |
|---|---|---|
| Supply Chain Network Data | Graph Construction | Create nodes and relationships |
| Port and Route Data | Feature Engineering | Prepare graph and route features |
| Port Disruption Data | Prediction Target Preparation | Prepare historical disruption targets |
| News and External Information | NLP Module | Extract disruption events and entities |

**Data transparency:** The current graph combines structured records with manually approximated geographic information. Historical disruption records, prepared scenarios and external news information are treated according to their actual availability. Complete historical coverage and external news integration remain under development.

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
| Neo4j | Graph database |
| FastAPI | Planned backend integration |
| React | Planned frontend development |
| D3.js / React Flow | Planned interactive network visualization |
| Git and GitHub | Version control and collaboration |

## Project Architecture

The planned system consists of the following components:

1. **Data Processing:** Collect, inspect and preprocess supply chain datasets.
2. **Graph Database:** Represent suppliers, manufacturers, ports, distributors and their relationships.
3. **NLP Module:** Extract disruption events and relevant entities from news sources.
4. **Heuristic Baseline:** Estimate ripple effects using route influence and graph propagation.
5. **GNN Module:** Generate graph-based node representations for experimental disruption analysis.
6. **Backend:** Expose analysis and model outputs through FastAPI.
7. **Frontend:** Display supply chain networks and disruption information through an interactive interface.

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
| Total Nodes | 45 |
| Total Relationships | 108 |
| Suppliers | 5 |
| Manufacturers | 5 |
| Ports | 13 |
| Distributors | 10 |
| Disruption Events | 12 |
| Route Connections | 50 |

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
│   ├── processed_features/
│   ├── prediction_targets/
│   ├── baseline/
│   └── gnn_experiment/
│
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
- [ ] Additional labelled disruption data collection
- [ ] GNN training and predictive evaluation
- [ ] FastAPI integration
- [ ] React frontend integration
- [ ] End-to-end system testing

## Future Scope

- Improve historical disruption data coverage.
- Train and evaluate the GNN when sufficient labelled data is available.
- Integrate NLP-extracted disruption events into the supply chain graph.
- Connect the graph database, backend and prediction modules.
- Develop interactive network visualization.
- Test the integrated application using realistic disruption scenarios.

## Project Goal

The ultimate goal of AtmoGraph is to develop an integrated supply chain analysis system that identifies disruptions, analyzes network dependencies and helps understand their potential ripple effects across the supply chain.