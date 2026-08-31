# Demo Data Specification

All data in this repository is fictional and intended only for public sales demonstration.

## Device Model

```json
{
  "code": "DEV-001",
  "name": "Environmental Monitoring Terminal",
  "protocol": "MQTT",
  "status": "ONLINE"
}
```

## Telemetry Example

```json
{
  "deviceCode": "DEV-001",
  "timestamp": 1788134400000,
  "values": {
    "temperature": 26.5,
    "humidity": 65.2,
    "pressure": 1.25
  }
}
```

## Suggested Production MQTT Topics

```text
demo/devices/{deviceCode}/telemetry
demo/devices/{deviceCode}/status
demo/devices/{deviceCode}/event
demo/devices/{deviceCode}/command
```

## Security Rules for the Public Demo

Do not add any production information to this repository, including:

- Customer names
- Production device IDs
- Public or private IP addresses
- MQTT usernames or passwords
- Database credentials
- Real CAN IDs / DBC files belonging to a customer
- Private protocol documents
- Production API keys or tokens

Project inquiries: **mikewang0814@gmail.com**
