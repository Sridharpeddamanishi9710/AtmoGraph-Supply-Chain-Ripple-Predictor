import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from src.atmo_graph.data import PROJECT_ROOT, _load_event_records, load_artifacts


class NlpEventGraphTests(unittest.TestCase):
    def test_loads_nlp_events_without_changing_existing_topology(self):
        records = _load_event_records(PROJECT_ROOT / "outputs" / "event_records.json")
        artifacts = load_artifacts()
        event_nodes = {
            node["id"]: node for node in artifacts.nodes if node.get("origin") == "nlp"
        }

        self.assertEqual(len(records), 5)
        self.assertEqual(len(artifacts.nodes), 50)
        self.assertEqual(len(artifacts.edges), 108)
        self.assertEqual(set(event_nodes), {record["event_id"] for record in records})

        for record in records:
            node = event_nodes[record["event_id"]]
            self.assertEqual(node["type"], "disruption_event")
            self.assertEqual(
                node["attributes"],
                {key: value for key, value in record.items() if key != "event_id"},
            )
        self.assertFalse(
            any(
                edge["source"] in event_nodes or edge["target"] in event_nodes
                for edge in artifacts.edges
            )
        )

    def test_rejects_duplicate_nlp_event_ids(self):
        duplicate_records = [
            {"event_id": "EVT-duplicate"},
            {"event_id": "EVT-duplicate"},
        ]
        with TemporaryDirectory() as directory:
            path = Path(directory) / "events.json"
            path.write_text(json.dumps(duplicate_records), encoding="utf-8")

            with self.assertRaisesRegex(ValueError, "Duplicate NLP event ID"):
                _load_event_records(path)


if __name__ == "__main__":
    unittest.main()
