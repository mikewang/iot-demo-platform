# Industrial IoT Demo Platform

> 工业物联网销售演示项目 · **全部设备、数据和告警均为虚构数据**。

![Dashboard](docs/screenshots/dashboard.png)

## Overview

这个仓库用于展示工业物联网项目从设备接入到 Web 可视化的典型能力，适合作为售前 Demo、技术能力介绍和需求沟通样例。

**演示能力：**

- 设备管理与在线 / 离线状态
- MQTT / Modbus TCP / TCP / CAN 接入能力展示
- 实时 Telemetry 数据监控
- 历史趋势查询
- 告警分级与状态流转
- Web 可视化 Dashboard
- 第三方 API / APP / 小程序扩展方向

> 该 Demo 不包含任何真实客户代码、协议、数据库、账号、IP、域名或业务数据。

## Online Demo

仓库发布到 GitHub 后，可通过 **GitHub Pages** 直接部署本 Demo。

仓库设置：`Settings → Pages → Build and deployment → Deploy from a branch → main / root`。

## Screenshots

### 首页概览

![Dashboard](docs/screenshots/dashboard.png)

### 设备管理

![Devices](docs/screenshots/devices.png)

### 实时监控

![Realtime](docs/screenshots/realtime.png)

### 告警中心

![Alarms](docs/screenshots/alarms.png)

## Architecture

```mermaid
flowchart LR
    A[传感器 / PLC / CAN设备]
    B[IoT Gateway]
    C[MQTT / TCP / Modbus / CAN]
    D[IoT Platform]
    E[(Database)]
    F[Web Dashboard]
    G[Android APP / 小程序]
    H[Third-party API]

    A --> B
    B --> C
    C --> D
    D --> E
    D --> F
    D --> G
    D --> H
```

这个 V1 Demo 使用静态 Mock 数据，重点是让客户快速理解系统能力。正式项目可扩展为：

```text
真实设备
  ↓
协议适配 / IoT Gateway
  ↓
MQTT / TCP / Modbus / CAN
  ↓
Spring Boot / IoT Backend
  ↓
PostgreSQL / 时序数据库
  ↓
Web / APP / 小程序 / API
```

## Demo Pages

| 页面 | 展示能力 |
|---|---|
| 首页概览 | KPI、实时趋势、状态分布、协议能力、最新告警 |
| 设备管理 | 多类型设备、协议、在线状态、当前数据 |
| 实时监控 | 设备选择、实时数值、动态曲线 |
| 历史趋势 | 按设备 / 测点查询历史趋势 |
| 告警中心 | 告警分级、触发值、状态流转 |

## Run Locally

无需安装 Node.js 或后端依赖。

```bash
python -m http.server 8080
```

访问：

```text
http://localhost:8080
```

也可以直接使用任意静态 Web Server。

## Suggested Production Stack

正式工业物联网项目可采用：

- **Frontend:** Vue 3 / TypeScript / ECharts
- **Backend:** Spring Boot / Java 21
- **MQTT:** Mosquitto / EMQX
- **Database:** PostgreSQL / TimescaleDB
- **Gateway:** Java / Python / Embedded Linux
- **Mobile:** Android / 微信小程序
- **Deployment:** Docker / Nginx / Private Cloud

## Customization Capabilities

可根据具体项目增加：

- 自定义二进制设备协议
- MQTT Topic / Payload 设计
- Modbus TCP / RTU
- CAN Bus / DBC
- 设备指令下发
- 设备远程配置
- 离线检测与心跳机制
- 规则引擎与多级报警
- 定时任务 / 任务调度
- 自动报表
- 第三方平台数据推送
- Android APP / 微信小程序
- 私有化部署

## Data & Security Notice

本项目仅用于演示软件设计与工业 IoT 系统能力：

1. 设备编号均为虚构编号（如 `DEV-001`）。
2. Telemetry 数据由前端随机模拟。
3. 告警事件均为虚构样例。
4. 不包含任何真实客户名称、IP、域名、MQTT 凭证、数据库连接信息或真实设备协议。
5. 不从任何正式生产系统复制代码或 Git 历史。

## Repository Use

This repository is a portfolio / sales demonstration. Unless a separate license is provided, no license is granted to copy, redistribute, or use the source code in a production system.
