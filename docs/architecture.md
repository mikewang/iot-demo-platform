# IoT Demo Architecture

## V1 Sales Demo

```text
Mock Devices
   ↓
Browser-side Telemetry Simulator
   ↓
Device State / Real-time Data / Alarm Mock
   ↓
Web Dashboard
```

V1 does not depend on a real MQTT broker or database. It is intentionally designed for public demonstration through GitHub Pages.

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
Web / Android / Mobile / Third-party Systems
```

## Typical Delivery Scope

A production project can be delivered in stages:

1. Device protocol review
2. Protocol adapter / gateway integration
3. Device registry and connectivity management
4. Telemetry storage and query
5. Alarm and event workflows
6. Web dashboard / Android application
7. Third-party API integration
8. Private deployment and operational handover

Project inquiries: **mikewang0814@gmail.com**
