# IoT Demo Architecture

## V1 Sales Demo

```text
Mock Devices
   ↓
Browser-side Telemetry Simulator
   ↓
Device State / Realtime Data / Alarm Mock
   ↓
Web Dashboard
```

V1 不依赖真实 MQTT Broker 或数据库，适合使用 GitHub Pages 公开展示。

## Production Extension

```text
Industrial Devices
   ↓
IoT Gateway / Protocol Adapter
   ↓
MQTT / TCP / Modbus / CAN
   ↓
Backend Services
   ├─ Device Registry
   ├─ Connection / Session Management
   ├─ Telemetry Processing
   ├─ Rule Engine
   ├─ Alarm Service
   ├─ Task Scheduler
   └─ Open API
        ↓
PostgreSQL / Time-series Storage
        ↓
Web / Android / Mini Program / Third-party System
```
