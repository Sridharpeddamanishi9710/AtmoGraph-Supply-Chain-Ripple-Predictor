import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
} from "@xyflow/react";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const TYPE_META = {
  supplier: { label: "Supplier", color: "#38bdf8" },
  manufacturer: { label: "Manufacturer", color: "#a78bfa" },
  port: { label: "Port", color: "#34d399" },
  distributor: { label: "Distributor", color: "#fbbf24" },
  disruption_event: { label: "Disruption event", color: "#fb7185" },
};

const COLUMN_ORDER = [
  "supplier",
  "manufacturer",
  "port",
  "distributor",
  "disruption_event",
];

const RELATION_COLORS = {
  supplies_to: "#38bdf8",
  ships_via: "#a78bfa",
  route_to: "#34d399",
  delivers_to: "#fbbf24",
  had_disruption: "#fb7185",
};

async function fetchApi(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      `Could not reach the API at ${API_BASE_URL}. Start the FastAPI backend and try again.`,
    );
  }

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const detail =
      typeof payload?.detail === "string"
        ? payload.detail
        : `Request failed (${response.status})`;
    throw new Error(detail);
  }
  return payload;
}

function SupplyNode({ data }) {
  const meta = TYPE_META[data.nodeType] || {
    label: data.nodeType,
    color: "#94a3b8",
  };
  return (
    <div
      className={[
        "supply-node",
        `supply-node--${data.nodeType}`,
        data.isNlpEvent ? "supply-node--nlp-event" : "",
        data.isSource ? "supply-node--source" : "",
        data.isAffected ? "supply-node--affected" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      title={`Click to use ${data.label} as the analysis source`}
    >
      <Handle type="target" position={Position.Left} />
      <span className="supply-node__dot" />
      <span className="supply-node__content">
        <span className="supply-node__type">{meta.label}</span>
        <span className="supply-node__label">{data.label}</span>
        {data.isNlpEvent && (
          <span className="supply-node__badge supply-node__badge--nlp">NLP</span>
        )}
        {data.isSource && <span className="supply-node__badge">SOURCE</span>}
        {!data.isSource && data.impactScore > 0 && (
          <span className="supply-node__impact">
            {data.impactScore.toFixed(3)}
          </span>
        )}
      </span>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { supplyNode: SupplyNode };

function Icon({ name, size = 18 }) {
  const paths = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    pulse: (
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    ),
    network: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="18" r="2.5" />
        <path d="m8 7.5 2.7 8M16 7.5l-2.7 8M8.5 6h7" />
      </>
    ),
    spark: (
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    ),
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    refresh: (
      <>
        <path d="M20 7v5h-5" />
        <path d="M4.9 16a8 8 0 0 0 13.5 2L20 16M4 17v-5h5" />
        <path d="M19.1 8A8 8 0 0 0 5.6 6L4 8" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </>
    ),
    nodes: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <circle cx="5" cy="18" r="2.5" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="m10.8 7.2-4.6 8.6m7-8.6 4.6 8.6M7.5 18h9" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function SectionHeading({ eyebrow, title, detail, action }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {detail && <p className="section-detail">{detail}</p>}
      </div>
      {action}
    </div>
  );
}

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selectedPort, setSelectedPort] = useState("");
  const [severity, setSeverity] = useState(2);
  const [analysis, setAnalysis] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");
    try {
      const [health, graph, ports, embeddings, similarities] =
        await Promise.all([
          fetchApi("/health"),
          fetchApi("/graph"),
          fetchApi("/ports"),
          fetchApi("/gnn/ports/embeddings"),
          fetchApi("/gnn/ports/similarities"),
        ]);
      setDashboard({ health, graph, ports, embeddings, similarities });
      setSelectedPort((current) => current || ports.ports[0]?.id || "");
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const affectedByPort = useMemo(
    () =>
      new Map(
        (analysis?.affected_ports || []).map((item) => [
          item.port_id,
          item.impact_score,
        ]),
      ),
    [analysis],
  );

  const flowNodes = useMemo(() => {
    if (!dashboard) return [];
    const maxColumnSize = Math.max(
      ...COLUMN_ORDER.map(
        (type) =>
          dashboard.graph.nodes.filter((node) => node.type === type).length,
      ),
    );

    return COLUMN_ORDER.flatMap((type, columnIndex) => {
      const group = dashboard.graph.nodes
        .filter((node) => node.type === type)
        .sort((a, b) => (a.node_index ?? 0) - (b.node_index ?? 0));
      const verticalOffset = ((maxColumnSize - group.length) * 90) / 2;
      return group.map((node, index) => {
        const impactScore = affectedByPort.get(node.id) || 0;
        return {
          id: node.id,
          type: "supplyNode",
          position: {
            x: columnIndex * 245,
            y: verticalOffset + index * 90,
          },
          data: {
            label: node.label,
            nodeType: node.type,
            isNlpEvent: node.origin === "nlp",
            impactScore,
            isSource: node.id === selectedPort,
            isAffected: impactScore > 0,
          },
        };
      });
    });
  }, [dashboard, selectedPort, affectedByPort]);

  const flowEdges = useMemo(() => {
    if (!dashboard) return [];
    const activeSegments = new Set(
      (analysis?.affected_ports || []).flatMap((item) =>
        item.propagation_path.slice(0, -1).map((port, index) => {
          const nextPort = item.propagation_path[index + 1];
          return `${port}->${nextPort}`;
        }),
      ),
    );

    return dashboard.graph.edges.map((edge) => {
      const color = RELATION_COLORS[edge.type] || "#64748b";
      const isActive =
        edge.type === "route_to" &&
        activeSegments.has(`${edge.source}->${edge.target}`);
      return {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        type: "smoothstep",
        animated: isActive,
        markerEnd: { type: MarkerType.ArrowClosed, color },
        style: {
          stroke: isActive ? "#fb923c" : color,
          strokeWidth: isActive ? 2.6 : 1.25,
          opacity: isActive ? 0.95 : 0.44,
        },
      };
    });
  }, [dashboard, analysis]);

  const runAnalysis = async (event) => {
    event.preventDefault();
    if (!selectedPort) return;
    setAnalysisLoading(true);
    setAnalysisError("");
    setAnalysis(null);
    try {
      const result = await fetchApi("/analysis/ripple", {
        method: "POST",
        body: JSON.stringify({
          source_port: selectedPort,
          severity,
        }),
      });
      setAnalysis(result);
      document.getElementById("results")?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    } catch (error) {
      setAnalysisError(error.message);
    } finally {
      setAnalysisLoading(false);
    }
  };

  const selectPortFromGraph = useCallback((event, node) => {
    if (node.data.nodeType === "port") {
      setSelectedPort(node.id);
    }
  }, []);

  const sortedSimilarities = useMemo(
    () =>
      [...(dashboard?.similarities.pairs || [])]
        .sort((a, b) => b.cosine_similarity - a.cosine_similarity)
        .slice(0, 7),
    [dashboard],
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="AtmoGraph overview">
          <span className="brand-mark">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="brand-copy">
            <strong>AtmoGraph</strong>
            <small>SUPPLY INTELLIGENCE</small>
          </span>
        </a>

        <div className="sidebar-caption">WORKSPACE</div>
        <nav className="side-nav" aria-label="Dashboard sections">
          <a
            className="side-nav__link side-nav__link--active"
            href="#overview"
            aria-label="Overview"
          >
            <Icon name="grid" />
            <span>Overview</span>
          </a>
          <a className="side-nav__link" href="#analysis" aria-label="Ripple analysis">
            <Icon name="pulse" />
            <span>Ripple analysis</span>
          </a>
          <a className="side-nav__link" href="#network" aria-label="Network graph">
            <Icon name="network" />
            <span>Network graph</span>
          </a>
          <a
            className="side-nav__link"
            href="#similarity"
            aria-label="GNN similarities"
          >
            <Icon name="spark" />
            <span>GNN similarities</span>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer__icon">
            <Icon name="layers" size={17} />
          </div>
          <div>
            <strong>Heuristic engine</strong>
            <span>Cycle-safe · up to 4 hops</span>
          </div>
          <span className="status-dot" />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <div className="breadcrumb">
              <span>OPERATIONS</span>
              <span className="breadcrumb__slash">/</span>
              <span>SUPPLY NETWORK</span>
            </div>
            <h1>Network overview</h1>
            <p className="topbar__subtitle">
              Monitor connections and explore disruption ripple effects.
            </p>
          </div>
          <div className="topbar__actions">
            <div
              className={`api-status ${loadError ? "api-status--offline" : ""}`}
              role="status"
            >
              <span className="status-dot" />
              {isLoading ? "Connecting" : loadError ? "API offline" : "API connected"}
            </div>
            <button
              className="icon-button"
              type="button"
              onClick={loadDashboard}
              disabled={isLoading}
              aria-label="Refresh dashboard data"
              title="Refresh dashboard data"
            >
              <Icon name="refresh" />
            </button>
          </div>
        </header>

        {loadError && (
          <div className="alert alert--error" role="alert">
            <div>
              <strong>Unable to load dashboard data</strong>
              <span>{loadError}</span>
            </div>
            <button className="button button--secondary" onClick={loadDashboard}>
              Retry
            </button>
          </div>
        )}

        {isLoading && !dashboard ? (
          <div className="loading-panel">
            <span className="spinner" />
            <strong>Connecting to AtmoGraph API</strong>
            <span>Loading graph, ports, and model artifacts…</span>
          </div>
        ) : dashboard ? (
          <>
            <section id="overview" className="metric-grid" aria-label="Network totals">
              <MetricCard
                icon="nodes"
                label="Supply-chain nodes"
                value={dashboard.health.graph.nodes}
                note="Across 5 entity types"
                accent="blue"
              />
              <MetricCard
                icon="network"
                label="Connections"
                value={dashboard.health.graph.edges}
                note="Directed relationships"
                accent="violet"
              />
              <MetricCard
                icon="layers"
                label="Network ports"
                value={dashboard.ports.ports.length}
                note="Available analysis sources"
                accent="green"
              />
              <MetricCard
                icon="pulse"
                label="Propagation depth"
                value="04"
                note="Maximum heuristic hops"
                accent="amber"
              />
            </section>

            <section id="analysis" className="analysis-grid">
              <div className="panel control-panel">
                <SectionHeading
                  eyebrow="SCENARIO BUILDER"
                  title="Ripple analysis"
                  detail="Configure a disruption scenario to trace its strongest downstream paths."
                />

                <form onSubmit={runAnalysis}>
                  <label className="field-label" htmlFor="source-port">
                    SOURCE PORT
                  </label>
                  <div className="select-wrap">
                    <select
                      id="source-port"
                      value={selectedPort}
                      onChange={(event) => setSelectedPort(event.target.value)}
                    >
                      {dashboard.ports.ports.map((port) => (
                        <option key={port.id} value={port.id}>
                          {port.id}
                        </option>
                      ))}
                    </select>
                    <span className="select-chevron">⌄</span>
                  </div>
                  <p className="field-hint">
                    Choose a port to model as the disruption origin.
                  </p>

                  <div className="field-label severity-label">
                    DISRUPTION SEVERITY
                  </div>
                  <div
                    className="severity-options"
                    role="group"
                    aria-label="Disruption severity"
                  >
                    {[1, 2, 3].map((level) => (
                      <button
                        key={level}
                        type="button"
                        className={`severity-option ${
                          severity === level ? "severity-option--selected" : ""
                        }`}
                        onClick={() => setSeverity(level)}
                        aria-pressed={severity === level}
                      >
                        <span className="severity-option__number">{level}</span>
                        <span className="severity-option__name">
                          {["Low", "Moderate", "High"][level - 1]}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="severity-scale">
                    <span>Initial impact</span>
                    <strong>{(severity / 3).toFixed(2)}</strong>
                  </div>

                  <button
                    className="button button--primary run-button"
                    type="submit"
                    disabled={analysisLoading || !selectedPort}
                  >
                    {analysisLoading ? (
                      <>
                        <span className="spinner spinner--small" />
                        Analyzing network
                      </>
                    ) : (
                      <>
                        Run analysis
                        <Icon name="arrow" size={17} />
                      </>
                    )}
                  </button>
                </form>

                <div className="method-note">
                  <span className="method-note__icon">
                    <Icon name="pulse" size={16} />
                  </span>
                  <p>
                    <strong>Heuristic estimate</strong>
                    <span>
                      Relative impact scores, not calibrated probabilities.
                    </span>
                  </p>
                </div>
              </div>

              <div className="panel results-panel" id="results">
                <SectionHeading
                  eyebrow="ANALYSIS OUTPUT"
                  title="Affected ports"
                  detail={
                    analysis
                      ? `Source: ${analysis.source_port} · Severity ${analysis.severity}`
                      : "Ranked strongest-path impacts appear here after analysis."
                  }
                  action={
                    analysis && (
                      <span className="result-count">
                        {analysis.affected_ports.length} AFFECTED
                      </span>
                    )
                  }
                />

                {analysisLoading ? (
                  <div className="results-state">
                    <span className="spinner" />
                    <strong>Tracing strongest paths</strong>
                    <span>Evaluating up to four route hops…</span>
                  </div>
                ) : analysisError ? (
                  <div className="results-state results-state--error" role="alert">
                    <span className="error-mark">!</span>
                    <strong>Analysis could not be completed</strong>
                    <span>{analysisError}</span>
                  </div>
                ) : analysis ? (
                  analysis.affected_ports.length > 0 ? (
                    <div className="affected-list">
                      {analysis.affected_ports.map((item) => (
                        <AffectedPort
                          key={item.port_id}
                          item={item}
                          onSelect={() => setSelectedPort(item.port_id)}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="results-state">
                      <span className="empty-mark">—</span>
                      <strong>No reachable affected ports</strong>
                      <span>
                        No positive-weight route paths were found from this
                        source within {analysis.max_hops} hops.
                      </span>
                    </div>
                  )
                ) : (
                  <div className="results-state">
                    <span className="empty-mark">
                      <Icon name="pulse" size={22} />
                    </span>
                    <strong>Ready to analyze</strong>
                    <span>
                      Select a source and severity, then run the heuristic
                      analysis.
                    </span>
                  </div>
                )}
              </div>
            </section>

            <section id="network" className="panel network-panel">
              <SectionHeading
                eyebrow="INTERACTIVE EXPLORER"
                title="Supply-chain network"
                detail="Pan, zoom, and drag nodes. Select any port node to set it as the analysis source."
                action={
                  <div className="graph-summary">
                    <span className="graph-summary__dot" />
                    {dashboard.graph.nodes.length} nodes
                    <span className="graph-summary__divider">·</span>
                    {dashboard.graph.edges.length} edges
                  </div>
                }
              />
              <div className="graph-legend">
                {COLUMN_ORDER.map((type) => (
                  <span key={type}>
                    <i style={{ backgroundColor: TYPE_META[type].color }} />
                    {TYPE_META[type].label}
                  </span>
                ))}
                <span className="graph-legend__path">
                  <i />
                  Active propagation path
                </span>
              </div>
              <div className="flow-canvas">
                <ReactFlow
                  nodes={flowNodes}
                  edges={flowEdges}
                  nodeTypes={nodeTypes}
                  onNodeClick={selectPortFromGraph}
                  fitView
                  fitViewOptions={{ padding: 0.12 }}
                  minZoom={0.12}
                  maxZoom={1.4}
                  nodesConnectable={false}
                  elementsSelectable
                  proOptions={{ hideAttribution: true }}
                >
                  <Background
                    variant={BackgroundVariant.Dots}
                    gap={22}
                    size={1}
                    color="#263345"
                  />
                  <Controls showInteractive={false} />
                  <MiniMap
                    pannable
                    zoomable
                    nodeColor={(node) =>
                      TYPE_META[node.data?.nodeType]?.color || "#64748b"
                    }
                    maskColor="rgba(8, 13, 21, 0.72)"
                  />
                </ReactFlow>
              </div>
              {analysis && (
                <p className="graph-footnote">
                  <span className="graph-footnote__line" />
                  Highlighted edges show route segments used by the strongest
                  paths in the latest analysis.
                </p>
              )}
            </section>

            <section id="similarity" className="panel similarity-panel">
              <div className="similarity-header">
                <SectionHeading
                  eyebrow="GNN EXPLORATION"
                  title="Port similarity"
                  detail="Closest port pairs by cosine similarity in the generated embedding space."
                />
                <div className="embedding-summary">
                  <span className="embedding-summary__icon">
                    <Icon name="spark" size={17} />
                  </span>
                  <span>
                    <strong>
                      {dashboard.embeddings.embedding_dimension ?? "—"}D
                    </strong>
                    <small>
                      {dashboard.embeddings.embeddings.length} port embeddings
                    </small>
                  </span>
                </div>
              </div>
              <div className="exploratory-banner">
                <span className="exploratory-banner__icon">
                  <Icon name="spark" size={15} />
                </span>
                <span>
                  <strong>Exploratory only</strong>
                  Similarities come from an untrained GNN and are not
                  disruption predictions.
                </span>
                <span className="untrained-tag">UNTRAINED MODEL</span>
              </div>
              <div className="similarity-list">
                {sortedSimilarities.map((pair, index) => (
                  <div
                    className="similarity-row"
                    key={`${pair.port_1}-${pair.port_2}`}
                  >
                    <span className="similarity-rank">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="similarity-pair">
                      <strong>{pair.port_1}</strong>
                      <span>↔</span>
                      <strong>{pair.port_2}</strong>
                    </div>
                    <div className="similarity-track" aria-hidden="true">
                      <span
                        style={{
                          width: `${Math.max(
                            0,
                            Math.min(100, pair.cosine_similarity * 100),
                          )}%`,
                        }}
                      />
                    </div>
                    <strong className="similarity-score">
                      {pair.cosine_similarity.toFixed(3)}
                    </strong>
                  </div>
                ))}
              </div>
            </section>

            <footer className="page-footer">
              <span>AtmoGraph · Supply Chain Ripple Effect Predictor</span>
              <span>Heuristic estimates · Untrained GNN embeddings</span>
            </footer>
          </>
        ) : (
          <div className="loading-panel loading-panel--empty">
            <strong>Dashboard data is unavailable.</strong>
            <span>Check the API connection and retry.</span>
          </div>
        )}
      </main>
    </div>
  );
}

function MetricCard({ icon, label, value, note, accent }) {
  return (
    <article className={`metric-card metric-card--${accent}`}>
      <div className="metric-card__top">
        <span className="metric-card__label">{label}</span>
        <span className="metric-card__icon">
          <Icon name={icon} />
        </span>
      </div>
      <strong className="metric-card__value">{value}</strong>
      <span className="metric-card__note">{note}</span>
    </article>
  );
}

function AffectedPort({ item, onSelect }) {
  const percentage = Math.max(0, Math.min(100, item.impact_score * 100));
  return (
    <article className="affected-port">
      <div className="affected-port__top">
        <div className="affected-port__identity">
          <span className="affected-port__rank">
            {String(item.rank).padStart(2, "0")}
          </span>
          <button
            className="port-link"
            type="button"
            onClick={onSelect}
            title={`Use ${item.port_id} as the next source`}
          >
            {item.port_id}
          </button>
        </div>
        <strong className="affected-port__score">
          {item.impact_score.toFixed(4)}
        </strong>
      </div>
      <div className="impact-track">
        <span style={{ width: `${percentage}%` }} />
      </div>
      <div className="affected-port__meta">
        <div className="path-chain">
          {item.propagation_path.map((port, index) => (
            <span className="path-chain__item" key={`${port}-${index}`}>
              {index > 0 && <span className="path-chain__arrow">›</span>}
              <span
                className={
                  index === item.propagation_path.length - 1
                    ? "path-chain__destination"
                    : ""
                }
              >
                {port}
              </span>
            </span>
          ))}
        </div>
        <span className="hop-count">
          {item.hop_count} {item.hop_count === 1 ? "hop" : "hops"}
        </span>
      </div>
    </article>
  );
}

export default App;
