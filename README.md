# AtmoGraph: Supply Chain Ripple Effect Predictor

<p align="center">
  <strong>AI-Powered Supply Chain Disruption Analysis</strong>
</p>

AtmoGraph is a graph-based supply chain disruption analysis project that studies how disruptions at one point in a supply chain can affect connected suppliers, manufacturers, ports, distributors, and transportation routes.

The project combines **Graph Neural Networks (GNN), Natural Language Processing (NLP), graph-based network analysis, heuristic propagation, and interactive network visualization** to analyze supply chain dependencies and understand potential disruption ripple effects.

The application includes a FastAPI backend and a React-based dashboard for exploring the supply chain graph and analyzing potential disruption impacts.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Team Members and Responsibilities](#team-members-and-responsibilities)
- [Datasets and Data Sources](#datasets-and-data-sources)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Work Progress: Week 1 to Week 4](#work-progress-week-1-to-week-4)
- [Current Graph Statistics](#current-graph-statistics)
- [Heuristic Ripple-Effect Baseline](#heuristic-ripple-effect-baseline)
- [Experimental GNN Implementation](#experimental-gnn-implementation)
- [NLP Disruption Event Integration](#nlp-disruption-event-integration)
- [Backend Development](#backend-development)
- [Frontend Development](#frontend-development)
- [Testing and Integration](#testing-and-integration)
- [Repository Structure](#repository-structure)
- [Running the Project Locally](#running-the-project-locally)
- [Current Project Status](#current-project-status)
- [Future Scope](#future-scope)

---

## Project Overview

Modern supply chains consist of interconnected entities. A disruption at one location can affect multiple connected entities and transportation routes.

AtmoGraph addresses this problem by representing supply chain networks as graphs, processing disruption-related information, analyzing multi-hop dependencies, and visualizing potential ripple effects.

The system is designed to help understand:

- Which supply chain entities may be affected by a disruption.
- How disruptions can propagate across connected ports and routes.
- Which routes have higher dependency influence.
- How graph-based techniques can support supply chain risk analysis.
- How different disruption severity levels can influence potential impact.

## Project Objectives

- Analyze supply chain datasets and identify important entities and relationships.
- Represent supply chain networks using graph structures.
- Prepare graph features and node representations for analysis.
- Extract disruption-related information from text using NLP.
- Develop a heuristic baseline for multi-hop disruption propagation.
- Explore Graph Neural Networks for graph-based disruption analysis.
- Visualize supply chain networks and potential disruption impacts.
- Develop APIs for accessing graph data and analysis results.
- Integrate the backend and frontend into a unified application.

---

## Team Members and Responsibilities

**Group:** 15

| Team Member | Role | Responsibilities |
|---|---|---|
| Sridhar Pedhamanishi | Team Leader / Data Scientist / GNN Developer | Data analysis, preprocessing, graph feature engineering, heuristic baseline, GNN development, backend integration |
| Krish Mangal | Graph Database Engineer | Neo4j database design, graph entities, relationships, dataset collection |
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

**Original structured graph statistics:**

| Entity Type | Count |
|---|---:|
| Suppliers | 5 |
| Manufacturers | 5 |
| Ports | 13 |
| Distributors | 10 |
| Disruption Events | 12 |
| **Total** | **45** |

Five additional standalone NLP disruption event nodes are included in the integrated graph.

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

A MultiDiGraph is used during route influence analysis to preserve multiple route records between the same source and destination.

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

The NLP component processes sample disruption-related text and extracts event information.

Its implemented workflow includes:

- Rule-based extraction of disruption-related information.
- Identification of disruption events from text.
- Preparation of structured event records.
- Integration of five additional NLP event nodes into the graph.

Some extracted events do not have reliable mappings to the existing supply chain entities. These events are retained as standalone nodes rather than assigning incorrect relationships.

**Current limitation:** The NLP implementation does not represent a live news collection or continuously updated news ingestion system.

### Dataset Usage

| Dataset | Project Component | Purpose |
|---|---|---|
| Supply Chain Network Data | Graph Construction | Create nodes and relationships |
| Port and Route Data | Feature Engineering | Prepare graph and route features |
| Port Disruption Data | Target Preparation | Prepare historical disruption targets |
| News and External Information | NLP Module | Extract disruption events and entities |

**Data Transparency:** The current graph combines structured records with manually approximated geographic information. Historical disruption coverage is limited, and external news integration is based on sample text. Original dataset names and source URLs should be added once verified.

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
| Matplotlib | Data visualization |
| FastAPI | Backend API development |
| React | Frontend development |
| Vite | Frontend development server and build tooling |
| React Flow | Interactive graph visualization |
| NLP Libraries | Disruption text processing and extraction |
| Neo4j | Graph database component |
| Git and GitHub | Version control and collaboration |

---

## System Architecture

The implemented AtmoGraph application consists of the following components:

1. **Data Collection and Preprocessing:** Supply chain and disruption datasets are inspected, cleaned, and prepared for analysis.

2. **Graph Construction:** Suppliers, manufacturers, ports, distributors, routes, and disruption events are represented using graph structures.

3. **NLP Module:** Rule-based extraction processes sample disruption-related text and creates structured event records.

4. **Heuristic Baseline:** Route influence and cycle-safe multi-hop propagation are used to estimate potential disruption impacts.

5. **GNN Module:** A heterogeneous GraphSAGE architecture generates graph-based node embeddings for experimental analysis.

6. **Backend:** FastAPI exposes graph data, ripple-effect analysis, and GNN-related outputs through REST APIs.

7. **Frontend:** A React and Vite dashboard uses React Flow to display the supply chain network and analysis results.

**Application Flow:**

```text
Supply Chain and Disruption Data
              |
              v
     Data Preprocessing
              |
              v
       Graph Construction
              |
       +------+------+
       |             |
       v             v
 Heuristic       Heterogeneous
 Baseline        GraphSAGE GNN
       |             |
       +------+------+
              |
              v
        Analysis Outputs
              |
              v
         FastAPI Backend
              |
              v
        React Dashboard
              |
              v
      Interactive Visualization
```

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

- Worked on the graph database component.
- Focused on modeling supply chain entities and their relationships.

**Sneha | NLP**

- Worked on news data preprocessing and disruption-related information extraction.
- Focused on identifying relevant entities and disruption events.

**Vedant | Frontend**

- Planned the frontend interface.
- Worked on the interactive supply chain network visualization.

### Week 3: Graph Processing and Component Development

**Sridhar | Data Science and GNN**

- Completed route feature selection, encoding, and scaling.
- Prepared port-level disruption prediction targets.
- Validated graph structure, node mappings, and edge indices.
- Exported processed graph data and metadata.

**Krish | Graph Database**

- Continued work on the graph database component and supply chain graph representation.

**Sneha | NLP**

- Continued work on news preprocessing, named entity extraction, and disruption identification.

**Vedant | Frontend**

- Continued work on the frontend component and network visualization interface.

### Week 4: Baseline Analysis and Application Integration

**Sridhar | Data Science and GNN**

- Developed a heuristic route influence scoring method.
- Implemented cycle-safe multi-hop disruption propagation.
- Tested disruption scenarios with different severity levels.
- Implemented an experimental heterogeneous GraphSAGE-based GNN.
- Generated node embeddings and port similarity results.
- Compared heuristic baseline and experimental GNN outputs.
- Generated unified CSV and JSON output formats.
- Completed artifact and numerical validation.
- Integrated graph and analysis functionality with FastAPI.

**Krish | Graph Database**

- Continued work on graph database design and supply chain entity relationships.

**Sneha | NLP**

- Worked on news preprocessing, named entity extraction, and disruption identification.

**Vedant | Frontend**

- Developed the React frontend and interactive network visualization component.

**Application Integration:**

- Connected the React dashboard to the FastAPI backend.
- Integrated graph visualization, ripple-effect analysis, and GNN result endpoints.
- Tested the integrated application and its API responses.

> **Note:** Individual module descriptions reflect assigned responsibilities and available implementation progress. They should not be interpreted as confirmation that every independently assigned component, such as live news ingestion or full Neo4j integration, is complete.

---

## Current Graph Statistics

The integrated heterogeneous supply chain graph contains **50 nodes and 108 relationships**.

### Node Distribution

| Node Type | Count |
|---|---:|
| Suppliers | 5 |
| Manufacturers | 5 |
| Ports | 13 |
| Distributors | 10 |
| Original Disruption Events | 12 |
| Additional NLP Event Nodes | 5 |
| **Total** | **50** |

### Relationship Distribution

| Relationship Type | Count |
|---|---:|
| Supplies To | 25 |
| Ships Via | 9 |
| Route To | 50 |
| Delivers To | 12 |
| Had Disruption | 12 |
| **Total** | **108** |

The five additional NLP event nodes are currently standalone nodes because reliable entity mappings were not available.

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
- Supports scenario-based disruption analysis with different severity levels.

**Generated Outputs:**

- Route influence scores.
- Multi-hop impact scores.
- Strongest propagation paths.
- Scenario-based disruption analysis.
- Impact graph visualization.

The baseline was tested using multiple disruption severity scenarios. Higher severity values produce proportionally higher scores by design.

**Important:** These scores are relative heuristic estimates. They are not calibrated real-world probabilities or empirically validated predictions.

---

## Experimental GNN Implementation

A heterogeneous GraphSAGE-based Graph Neural Network architecture was implemented using PyTorch Geometric.

### Architecture Configuration

| Parameter | Value |
|---|---:|
| Architecture | Heterogeneous GraphSAGE |
| Hidden Dimension | 32 |
| GNN Layers | 2 |
| Dropout | 0.2 |
| Trainable Parameters | 22,912 |

### Implementation Results

- Processes all five node types.
- Performs heterogeneous graph message passing.
- Generates 32-dimensional node embeddings.
- Produces port embeddings with dimensions 13 × 32.
- Generates 78 unique port similarity pairs.
- Successfully validates embedding dimensions and numerical values.

### Current Limitation

The GNN architecture has been implemented and its forward pass has been tested, but **the model has not been trained**.

Only 4 of the 13 ports have observed disruption target labels. This is insufficient for credible supervised training and predictive evaluation.

The generated embeddings and cosine similarity values are exploratory outputs from an untrained model. They must not be interpreted as disruption probabilities or reliable predictions.

Additional historical labelled disruption data is required before supervised GNN training and evaluation can be considered.

---

## NLP Disruption Event Integration

The NLP component processes sample disruption-related text and prepares structured event records.

The current implementation:

- Extracts disruption-related information using rule-based logic.
- Creates structured event records.
- Loads five additional NLP event nodes into the integrated graph.
- Preserves unmatched events without forcing incorrect relationships.

Some extracted events mention locations that are not present in the existing port master list. These events remain unmapped.

**Current Limitation:** The NLP pipeline is not a trained classification model and does not provide live news monitoring or automatic continuous updates.

---

## Backend Development

The backend was developed using FastAPI.

It connects the graph data, heuristic analysis, and GNN experiment outputs through REST API endpoints.

### Available API Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/health` | GET | Check backend health |
| `/graph` | GET | Retrieve supply chain graph data |
| `/ports` | GET | Retrieve port information |
| `/analysis/ripple` | GET | Perform ripple-effect analysis |
| `/gnn/ports/embeddings` | GET | Retrieve port GNN embeddings |
| `/gnn/ports/similarities` | GET | Retrieve port similarity results |

### Local API Documentation

FastAPI automatically provides interactive API documentation.

```text
http://127.0.0.1:8000/docs
```

---

## Frontend Development

The frontend was developed using React and Vite, with React Flow for interactive graph visualization.

### Dashboard Features

- Interactive supply chain network visualization.
- Display of suppliers, manufacturers, ports, distributors, and disruption events.
- Visual distinction for additional NLP event nodes.
- Disruption source port selection.
- Disruption severity selection.
- Ripple-effect analysis.
- Display of affected ports and impact rankings.
- Visualization of propagation paths.
- GNN port embedding similarity information.
- Clear indication that the GNN is currently untrained.

The dashboard communicates with the FastAPI backend to retrieve graph information and analysis results.

---

## Testing and Integration

The backend and frontend were tested together to verify that the major application components work as expected.

### Integration Test Results

| Test | Result |
|---|---|
| Backend health endpoint | Passed |
| Graph API | Passed |
| Ports API | Passed |
| Ripple analysis API | Passed |
| GNN embeddings API | Passed |
| GNN similarities API | Passed |
| Graph node and relationship loading | Passed |
| NLP event node loading | Passed |
| Frontend and backend integration | Passed |

### Validation Results

- All six API endpoints returned successful HTTP responses during integration testing.
- The integrated graph returned 50 nodes and 108 relationships.
- Five additional NLP event nodes were loaded successfully.
- Unmatched NLP event nodes retained their missing mappings.
- Severity-based ripple analysis returned affected port results.
- GNN API returned 13 port embeddings and 78 similarity pairs.
- The GNN API correctly indicates that the model is untrained.

---

## Repository Structure

```text
AtmoGraph-Supply-Chain-Ripple-Predictor/
│
├── dashboard/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── docs/
│   ├── FEATURE_PREPROCESSING_SUMMARY.md
│   ├── week3_route_feature_preprocessing.md
│   ├── week4_heuristic_baseline.md
│   └── week4_heuristic_baseline_and_gnn.md
│
├── notebooks/
│   ├── 02_gnn_feature_engineering.ipynb
│   ├── 03_gnn_feature_preprocessing.ipynb
│   └── 04_heuristic_ripple_baseline.ipynb
│
├── outputs/
│   ├── processed_features/
│   ├── prediction_targets/
│   ├── baseline/
│   ├── gnn_experiment/
│   └── event_records.json
│
├── src/
│   └── atmo_graph/
│       ├── __init__.py
│       ├── app.py
│       ├── analysis.py
│       └── data.py
│
├── tests/
│   └── test_data.py
│
├── README.md
├── requirements.txt
└── .gitignore
```

---

## Running the Project Locally

### Prerequisites

- Python installed.
- Node.js and npm installed.
- Git installed.

### 1. Clone the Repository

```bash
git clone https://github.com/Sridharpeddamanishi9710/AtmoGraph-Supply-Chain-Ripple-Predictor.git
```

### 2. Open the Project Directory

```bash
cd AtmoGraph-Supply-Chain-Ripple-Predictor
```

### 3. Set Up the Python Environment

```bash
python -m venv .venv
```

Activate the environment on Windows:

```bash
.venv\Scripts\activate
```

### 4. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 5. Start the FastAPI Backend

```bash
python -m uvicorn src.atmo_graph.app:app --reload --host 127.0.0.1 --port 8000
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 6. Start the React Frontend

Open a second terminal and navigate to the dashboard directory:

```bash
cd dashboard
```

Install frontend dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://127.0.0.1:5173/
```

Keep both the backend and frontend terminals running while using the application.

---



## Future Scope

- Improve historical disruption data coverage.
- Train and evaluate the GNN using sufficient labelled historical data.
- Improve disruption event extraction and entity matching.
- Integrate reliable external news sources.
- Complete Neo4j integration with the application.
- Improve heuristic impact estimation using validated historical observations.
- Explore disruption impact timelines when sufficient data and validated logic are available.
- Expand the application with additional supply chain entities and routes.

---

## Project Goal

The ultimate goal of AtmoGraph is to develop an integrated supply chain analysis system that identifies disruptions, analyzes network dependencies, and helps users understand their potential ripple effects across the supply chain.

The project combines graph-based analysis, heuristic propagation, experimental GNN techniques, NLP-based event extraction, and interactive visualization to support supply chain disruption analysis.

---

**Project:** AtmoGraph - Supply Chain Ripple Effect Predictor  
**Team:** Group 15  
**Repository:** [AtmoGraph-Supply-Chain-Ripple-Predictor](https://github.com/Sridharpeddamanishi9710/AtmoGraph-Supply-Chain-Ripple-Predictor)
