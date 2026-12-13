
from datetime import datetime
import uuid
import re


def extract_event_date(text):
    date_formats = [
        "%Y-%m-%d",
        "%d-%m-%Y",
        "%d/%m/%Y",
        "%B %d, %Y",
        "%b %d, %Y"
    ]

    patterns = [
        r"\b\d{4}-\d{2}-\d{2}\b",
        r"\b\d{2}-\d{2}-\d{4}\b",
        r"\b\d{2}/\d{2}/\d{4}\b",
        r"\b[A-Z][a-z]+ \d{1,2}, \d{4}\b",
        r"\b[A-Z][a-z]{2} \d{1,2}, \d{4}\b"
    ]

    for pattern, date_format in zip(patterns, date_formats):
        match = re.search(pattern, text)

        if match:
            try:
                parsed = datetime.strptime(
                    match.group(), date_format
                )
                return parsed.strftime("%Y-%m-%d")
            except ValueError:
                continue

    return None


def create_event(article_id, article_text, entities):
    text = article_text.lower()

    # Identify disruption type
    if "strike" in text:
        event_type = "strike"
    elif "flood" in text or "flooding" in text:
        event_type = "flood"
    elif "fire" in text:
        event_type = "fire"
    elif "delay" in text:
        event_type = "shipping_delay"
    else:
        event_type = "unknown"

    # Identify affected supply-chain entity
    entity_name = None
    entity_type = None

    # Detect port names
    port = re.search(
        r"\bPort of\s+[A-Z][A-Za-z]*(?:(?:\s+(?:and|&)\s+|\s+)[A-Z][A-Za-z]*)*",
        article_text
    )

    if port:
        entity_name = port.group().strip()
        entity_type = "PORT"

    elif "manufacturing companies" in text:
        entity_name = "manufacturing companies"
        entity_type = "INDUSTRY"

    elif "factory" in text:
        entity_name = "factory"
        entity_type = "FACILITY"

    elif "railway" in text:
        entity_name = "railway"
        entity_type = "INFRASTRUCTURE"

    # Fallback to extracted non-location entities
    elif entities:
        for entity in entities:
            if entity.get("type") != "GPE":
                entity_name = entity.get("entity")
                entity_type = entity.get("type")
                break

    # Extract location
    location = None

    for entity in entities:
        if entity.get("type") == "GPE":
            location = entity.get("entity")
            break
    # If location is not extracted, use the city in the port name
    if location is None and port:
        location = port.group().replace("Port of ", "").strip()
    # Assign rule-based severity
    if any(word in text for word in ["major", "heavy", "emergency"]):
        severity = "high"
    elif event_type == "unknown":
        severity = "unknown"
    else:
        severity = "medium"

    # Calculate rule-based confidence
    confidence = 0.40

    if event_type != "unknown":
        confidence += 0.20

    if entity_name is not None:
        confidence += 0.20

    if location is not None:
        confidence += 0.20

    confidence = round(min(confidence, 1.0), 2)

    # Extract date only if explicitly available
    event_date = extract_event_date(article_text)

    event = {
        "event_id": "EVT-" + uuid.uuid5(
            uuid.NAMESPACE_URL, article_id
        ).hex[:8],
        "article_id": article_id,
        "entity_name": entity_name,
        "entity_type": entity_type,
        "matched_node_id": None,
        "event_type": event_type,
        "location": location,
        "severity": severity,
        "event_date": event_date,
        "source": "sample_test_data",
        "confidence": confidence
    }

    return event
