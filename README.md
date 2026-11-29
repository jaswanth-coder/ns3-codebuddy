# 🚀 ns-3 CodeBuddy | Interactive LeetCode-Style Network Simulator

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-blue?style=for-the-badge&logo=github)](https://jaswanth-coder.github.io/ns3-codebuddy/)
[![ns-3 Version](https://img.shields.io/badge/ns--3-v3.45-green?style=for-the-badge)](https://www.nsnam.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![Zero Setup](https://img.shields.io/badge/Setup-Zero_Install_Required-purple?style=for-the-badge)]()

> **The free, interactive, browser-based coding sandbox for learning ns-3 network simulation from scratch.**

---

## 🌟 Why ns-3 CodeBuddy?

A common question asked by engineering students and researchers on the **ns-3 Google Group**:

> *"I'm an undergraduate student with a strong interest in communication and networking. I'm looking to learn ns-3 and build a solid foundation in network simulation, especially for wireless/5G research. However, I'm having difficulty finding an affordable and structured resource to learn ns-3 from scratch. Most options are either expensive or not beginner-friendly. Could anyone suggest a good free/affordable path?"*

**ns-3 CodeBuddy** was created to bridge this exact gap:
1. **Zero High-Friction Setup**: No need to install Ubuntu, configure GCC/Clang, or fight CMake build scripts on Day 1. You can code right in your web browser!
2. **LeetCode-Style Instant Feedback**: Write ns-3 C++ code, click **Run Tests**, and get immediate invariant checks on your topology, device configurations, and packet exchanges.
3. **Friendly "Coding Buddy" AI Diagnostics**: Clear, human-readable explanations when you encounter common beginner pitfalls (e.g. PascalCase vs camelCase, missing module headers, or client-server timing hazards).
4. **Live Topology & Packet Animation**: Watch your nodes, point-to-point links, CSMA buses, and Wi-Fi Access Points render and animate in real time!

---

## 🧭 Zero-to-Hero Curriculum Path

| # | Challenge Name | Concept | Difficulty | XP |
|---|---|---|---|---|
| **01** | **The Genesis** | `NodeContainer`, Node IDs, Discrete-Event Basics | Easy | 100 XP |
| **02** | **The Digital Wire** | `PointToPointHelper`, `DataRate`, `Delay` (5Mbps, 2ms) | Easy | 150 XP |
| **03** | **Digital Identity** | `InternetStackHelper`, `Ipv4AddressHelper` (10.1.1.0/24) | Easy | 200 XP |
| **04** | **Hello World Echo** | `UdpEchoServerHelper`, `UdpEchoClientHelper`, `Simulator::Run()` | Medium | 250 XP |
| **05** | **The Shared Bus** | `CsmaHelper`, Broadcast Domains, 100Mbps Bus | Medium | 300 XP |
| **06** | **Space & Motion** | `MobilityHelper`, `ConstantPositionMobilityModel`, 2D Coordinates | Medium | 350 XP |
| **07** | **The Unwired Frontier** | 802.11 Infrastructure BSS, `ApWifiMac`, `StaWifiMac`, SSID | Hard | 400 XP |
| **08** | **Next-Gen Wireless** | Wi-Fi 7 (802.11be), Multi-Link Operation (MLO), EHT PHY | Hard | 500 XP |
| **09** | **Bridging Worlds** | Multi-Interface Star Topology Router, `Ipv4GlobalRoutingHelper` | Medium | 300 XP |
| **10** | **Packet Trapping** | Tracing & Callbacks Subsystem, `Config::Connect`, Queue Drops | Medium | 350 XP |
| **11** | **The Reliable Stream** | `BulkSendHelper`, `PacketSinkHelper`, TCP Stream Benchmark | Medium | 350 XP |
| **12** | **The Unmanaged Mesh** | 802.11 Ad-hoc (IBSS), `AdhocWifiMac`, Peer-to-Peer Wireless | Medium | 350 XP |
| **13** | **Kinetic Network** | `RandomWalk2dMobilityModel`, Velocity, Bounds Rectangle | Hard | 400 XP |
| **14** | **Spectral Dominance** | Wi-Fi 7 320 MHz Channel Bonding, 4096-QAM, 6 GHz Band | Hard | 450 XP |
| **15** | **The Wi-Fi 8 Frontier** | Coordinated Spatial Reuse (CoSR), Multi-AP 802.11bn UHR | Hard | 500 XP |

---

## 💻 Architecture: Dual-Engine Execution

```
┌─────────────────────────────────────────────────────────────┐
│                 ns-3 CodeBuddy Web Interface                │
│                 (Monaco / CodeMirror Editor)                │
└──────────────┬───────────────────────────────┬──────────────┘
               │                               │
       [Default Mode]                   [Native Mode]
               ▼                               ▼
┌─────────────────────────────┐ ┌─────────────────────────────┐
│ In-Browser Sim Engine       │ │ Local Python Companion      │
│ • Client-side AST validator │ │ (runner.py on port 8080)    │
│ • Discrete-event emu        │ │ • Compiles via ./ns3 run    │
│ • 0 installation required   │ │ • Real binary execution     │
│ • Runs anywhere on mobile/PC│ │ • Real NetAnim XML traces   │
└─────────────────────────────┘ └─────────────────────────────┘
```

### 1. In-Browser Simulation Engine (Default)
Runs 100% inside your web browser. Perfect for students on Windows, Mac, Linux, Chromebooks, or tablets without needing local ns-3 installations.

### 2. Optional Local ns-3 Companion Bridge
If you have ns-3 installed locally and want to test your code against the real ns-3 C++ engine:
```bash
# In your terminal:
python3 runner.py
```
Then toggle **Engine Mode** in the top navigation bar to connect to `http://localhost:8080`!

---

## 🛠️ Getting Started (Local Development)

To run ns-3 CodeBuddy locally:

```bash
# Clone the repository
git clone https://github.com/jaswanth-coder/ns3-codebuddy.git
cd ns3-codebuddy

# Start any local HTTP server
python3 -m http.server 8080
```
Open [http://localhost:8080](http://localhost:8080) in your web browser.

---

## 🤝 Contributing

We welcome community contributions from network simulation educators, researchers, and students!
- Add new challenges in `js/challenges.js`
- Enhance buddy diagnosis patterns in `js/buddy.js`
- Improve topology visualizer in `js/topology.js`

---

## 📄 License
This project is open-source under the [MIT License](LICENSE).
Built with ❤️ for the global ns-3 and wireless networking research community.
