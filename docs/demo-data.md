# Demo Data Specification

所有数据仅用于销售演示。

## Device model

```json
{
  "code": "DEV-001",
  "name": "环境监测终端",
  "protocol": "MQTT",
  "status": "ONLINE"
}
```

## Telemetry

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

## Suggested production MQTT topics

```text
demo/devices/{deviceCode}/telemetry
demo/devices/{deviceCode}/status
demo/devices/{deviceCode}/event
demo/devices/{deviceCode}/command
```
