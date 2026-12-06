# AtmoGraph: Supply Chain Ripple Effect Predictor

<p align="center">
  <strong>AI-Powered Supply Chain Disruption Analysis</strong>
</p>

AtmoGraph is an AI-powered supply chain disruption analysis project that aims to identify how disruptions at one point in a supply chain can affect connected suppliers, manufacturers, ports, distributors, and transportation routes.

The project combines **Graph Neural Networks (GNN), Natural Language Processing (NLP), Graph Databases, and Interactive Network Visualization** to analyze supply chain dependencies and understand potential disruption ripple effects.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Team Members](#team-members-and-responsibilities)
- [Datasets and Data Sources](#datasets-and-data-sources)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Work Progress: Week 1 to Week 4](#work-progress-week-1-to-week-4)
- [Current Graph Statistics](#current-graph-statistics)
- [Heuristic Ripple-Effect Baseline](#heuristic-ripple-effect-baseline)
- [Experimental GNN Implementation](#experimental-gnn-implementation)
- [Repository Structure](#repository-structure)
- [Project Status](#current-project-status)
- [Future Scope](#future-scope)

---

## Project Overview

Modern supply chains consist of interconnected entities. A disruption at one location can affect multiple connected entities and transportation routes.

AtmoGraph aims to address this challenge by representing supply chain networks as graphs, extracting disruption-related information, analyzing multi-hop dependencies, and visualizing potential ripple effects.

The system is designed to help understand:
- Which supply chain entities are affected by a disruption.
- How disruptions can propagate across connected ports and routes.
- Which routes have higher dependency influence.
- How graph-based AI techniques can support supply chain risk analysis.

## Project Objectives

- Analyze supply chain datasets and identify important entities and relationships.
- Represent supply chain networks using graph structures.
- Manage supply chain relationships using a graph database.
- Extract disruption-related information from news using NLP.
- Develop a heuristic baseline for multi-hop disruption propagation.
- Explore Graph Neural Networks for graph-based disruption analysis.
- Visualize supply chain networks and potential disruption impacts.
- Integrate individual modules into a unified application.

---

## Team Members and Responsibilities

**Group:** 15

| Team Member | Role | Responsibilities |
|---|---|---|
| Sridhar Pedhamanishi | Team Leader / Data Scientist / GNN Developer | Data analysis, preprocessing, graph feature engineering, heuristic baseline, and GNN development |
| Krish Mangal | Graph Database Engineer | Neo4j database design, graph entities, and relationships |
| Sneha | NLP Engineer | News preprocessing, named entity extraction, and disruption identification |
| Vedant | Frontend Developer | React interface and interactive supply chain network visualization |

---

## Datasets and Data Sources

AtmoGraph uses structured supply chain, transportation, port, route, and disruption information to construct and analyze the supply chain network.

### 1. Supply Chain Network Dataset

Contains information about the main entities and their relationships.

**Entities:**
- Suppliers
- Manufacturers
- Ports
- Distributors
- Disruption Events

**Current dataset statistics:**

| Entity Type | Count |
|---|---:|
| Suppliers | 5 |
| Manufacturers | 5 |
| Ports | 13 |
| Distributors | 10 |
| Disruption Events | 12 |
| **Total Nodes** | **45** |

### 2. Port and Route Dataset

Contains transportation and route-related information used for feature engineering and ripple-effect analysis.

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

| Metric | Value |
|---|---:|
| Total Route Records | 50 |
| Unique Source-Destination Pairs | 44 |
| Encoded Route Feature Matrix | 50 × 15 |

### 3. Port Disruption Dataset

Contains historical port disruption records and associated impact information.

**Attributes:**
- Port identifiers
- Disruption severity
- Average affected days
- Reduction days
- Shutdown days
- Recovery days

Currently, only 4 out of 13 ports have observed disruption target labels. The remaining 9 ports have unknown historical target values.

Unknown historical values are retained as missing targets rather than incorrectly treating them as zero-impact events.

### 4. News and External Disruption Information

News and external disruption information are intended inputs for the NLP component.

The NLP module aims to:
- Collect relevant supply chain and port disruption news.
- Extract named entities from news articles.
- Identify disruption-related events.
- Map extracted entities and events to the supply chain graph.

This component is under development.

### Dataset Usage

| Dataset | Project Component | Purpose |
|---|---|---|
| Supply Chain Network Data | Graph Construction | Create nodes and relationships |
| Port and Route Data | Feature Engineering | Prepare graph and route features |
| Port Disruption Data | Target Preparation | Prepare historical disruption targets |
| News and External Information | NLP Module | Extract disruption events and entities |

**Data Transparency:** The current graph combines structured records with manually approximated geographic information. Historical disruption coverage is limited, and external news integration is still under development. Original dataset names and source URLs should be added once verified.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Core development |
| Pandas and NumPy | Data processing and numerical analysis |
| NetworkX | Graph construction and propagation analysis |
| PyTorch | Deep learning |
| PyTorch Geometric | Heterogeneous GNN implementation |
| Scikit-learn | Feature encoding and scaling |
| Matplotlib | Graph visualization |
| Neo4j | Graph database |
| NLP Libraries | News processing and entity extraction |
| FastAPI | Planned backend integration |
| React | Planned frontend development |
| D3.js / React Flow | Planned network visualization |
| Git and GitHub | Version control and collaboration |

---

## System Architecture

The planned AtmoGraph system consists of the following components:

1. **Data Collection and Preprocessing:** Collect, inspect, clean, and prepare supply chain and disruption datasets.
2. **Graph Database:** Represent suppliers, manufacturers, ports, distributors, routes, and disruptions as graph entities and relationships.
3. **NLP Module:** Extract disruption-related entities and events from news sources.
4. **Heuristic Baseline:** Estimate potential disruption ripple effects using route influence and multi-hop graph propagation.
5. **GNN Module:** Generate graph-based node representations for experimental disruption analysis.
6. **Backend:** Connect data processing, graph operations, and analysis through APIs.
7. **Frontend:** Display the supply chain network and disruption information through interactive visualizations.

---

## Work Progress: Week 1 to Week 4

The following section summarizes the progress of Group 15 during the first four weeks.

### Week 1: Project Understanding and Team Setup

**Team Activities:**
- Studied the project problem statement, objectives, and expected outcomes.
- Discussed the proposed system architecture and project workflow.
- Identified major supply chain entities and relationships.
- Explored potential datasets and information sources.
- Formed Group 15 and assigned responsibilities among team members.
- Created the GitHub repository and established the development environment.

### Week 2: Data Preparation and Module Development

**Sridhar | Data Science and GNN**
- Analyzed supply chain datasets and graph attributes.
- Performed data cleaning, preprocessing, and feature engineering.
- Created node ID mappings, feature matrices, and edge indices.
- Constructed the heterogeneous graph using PyTorch Geometric.

**Krish | Graph Database**
- Responsible for designing the Neo4j graph database.
- Assigned to model supply chain entities and their relationships.

**Sneha | NLP**
- Responsible for news data preprocessing and disruption-related information extraction.
- Assigned to identify relevant entities and disruption events.

**Vedant | Frontend**
- Responsible for planning the frontend interface.
- Assigned to develop the interactive supply chain network visualization.

### Week 3: Graph Processing and Component Development

**Sridhar | Data Science and GNN**
- Completed route feature selection, encoding, and scaling.
- Prepared port-level disruption prediction targets.
- Validated graph structure, node mappings, and edge indices.
- Exported processed graph data and metadata.

**Krish | Graph Database**
- Focused on the graph database component and representation of supply chain entities and relationships.

**Sneha | NLP**
- Focused on the NLP component for extracting named entities and disruption information from news.

**Vedant | Frontend**
- Focused on the frontend component and planned network visualization interface.

### Week 4: Baseline Analysis and Module Progress

**Sridhar | Data Science and GNN**
- Developed a heuristic route influence scoring method.
- Implemented cycle-safe multi-hop disruption propagation.
- Tested disruption scenarios with different severity levels.
- Implemented an experimental heterogeneous GraphSAGE-based GNN.
- Generated node embeddings and port similarity results.
- Compared heuristic baseline and experimental GNN outputs.
- Generated unified CSV and JSON output formats.
- Completed artifact and numerical validation.

**Krish | Graph Database**
- Continued work on the Neo4j graph database component and supply chain graph representation.

**Sneha | NLP**
- Continued work on news preprocessing, named entity extraction, and disruption identification.

**Vedant | Frontend**
- Continued work on the frontend and interactive network visualization component.

> **Note:** Individual module descriptions reflect assigned responsibilities and available progress information. They should not be interpreted as confirmation that every module is fully implemented or integrated.

---

## Current Graph Statistics

The current heterogeneous supply chain graph contains **45 nodes and 108 relationships**.

### Node Distribution

| Node Type | Count |
|---|---:|
| Suppliers | 5 |
| Manufacturers | 5 |
| Ports | 13 |
| Distributors | 10 |
| Disruption Events | 12 |
| **Total** | **45** |

### Relationship Distribution

| Relationship Type | Count |
|---|---:|
| Supplies To | 25 |
| Ships Via | 9 |
| Route To | 50 |
| Delivers To | 12 |
| Had Disruption | 12 |
| **Total** | **108** |

---

## Heuristic Ripple-Effect Baseline

A heuristic baseline was developed to estimate how disruptions can propagate through connected ports.

The route influence calculation uses dependency weight and normalized transportation volume:

```python
Route Influence = Dependency Weight × Normalized Volume
```

The propagation algorithm:
- Evaluates simple paths up to a maximum of four hops.
- Prevents cycles by avoiding repeated nodes in a path.
- Calculates cumulative influence along each path.
- Retains the strongest propagation score for each destination.

**Generated Outputs:**
- Route influence scores.
- Multi-hop impact scores.
- Strongest propagation paths.
- Scenario-based disruption analysis.
- Impact graph visualization.

These scores are relative heuristic estimates, not calibrated real-world probabilities.

---

## Experimental GNN Implementation

A heterogeneous GraphSAGE-based GNN architecture was implemented using PyTorch Geometric.

**Architecture Configuration:**

| Parameter | Value |
|---|---:|
| Hidden Dimension | 32 |
| GNN Layers | 2 |
| Dropout | 0.2 |
| Trainable Parameters | 22,912 |

**Implementation Results:**
- Processes all five node types.
- Performs heterogeneous graph message passing.
- Generates 32-dimensional node embeddings.
- Generates port embedding similarity results.
- Successfully validates embedding dimensions and numerical values.

**Current Limitation:** The GNN architecture has not been trained. Only 4 of the 13 ports have observed disruption target labels, which is insufficient for credible supervised training and predictive evaluation. Embedding similarities are exploratory and must not be interpreted as disruption probabilities.

---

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

---

## Current Project Status

### Completed

- [x] Project understanding and setup
- [x] Dataset exploration and graph planning
- [x] Team formation and role allocation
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

### Pending / Under Development

- [ ] Additional labelled disruption data collection
- [ ] GNN training and predictive evaluation
- [ ] Complete NLP news integration
- [ ] Backend and graph database integration
- [ ] React frontend integration
- [ ] End-to-end application testing

---

## Future Scope

- Improve historical disruption data coverage.
- Train and evaluate the GNN when sufficient labelled data is available.
- Integrate NLP-extracted disruption events into the supply chain graph.
- Complete Neo4j graph database integration.
- Connect graph processing and model outputs through FastAPI.
- Develop an interactive React-based network visualization.
- Explore disruption impact timelines when sufficient data and validated logic are available.
- Test the integrated application using realistic disruption scenarios.

---

## Project Goal

The ultimate goal of AtmoGraph is to develop an integrated supply chain analysis system that identifies disruptions, analyzes network dependencies, and helps users understand their potential ripple effects across the supply chain.

---

**Project:** AtmoGraph - Supply Chain Ripple Effect Predictor  
**Team:** Group 15  
**Repository:** [AtmoGraph-Supply-Chain-Ripple-Predictor](https://github.com/Sridharpeddamanishi9710/AtmoGraph-Supply-Chain-Ripple-Predictor)
