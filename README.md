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

## 🧭 Zero-to-Hero Curriculum Path (56 Interactive Challenges)

### 🟢 Track 1: Foundations & Core Architecture (12 Challenges — Guided Typing)
*Beginners type core ns-3 API calls line-by-line with guided typing markers (`// TYPE: ...`) to cement syntax and conventions.*

| # | Challenge Name | Concept & Focus | Difficulty | XP |
|---|---|---|---|---|
| **01** | **The Genesis** | `NodeContainer::Create(2)`, Node IDs, Simulation Basics | Easy | 100 XP |
| **02** | **Slicing & Merging** | `NodeContainer::Get()`, `Add()`, Sub-topologies | Easy | 120 XP |
| **03** | **Command-Line Arguments** | `CommandLine::AddValue()`, `Parse(argc, argv)` | Easy | 130 XP |
| **04** | **Logging & Diagnostics** | `LogComponentEnable()`, `LOG_LEVEL_INFO`, `NS_LOG_INFO` | Easy | 140 XP |
| **05** | **The Digital Wire** | `PointToPointHelper`, `DataRate`, `Delay` | Easy | 150 XP |
| **06** | **MTU Configuration** | `PointToPointNetDevice`, `SetMtu(1400)` custom MTU | Easy | 160 XP |
| **07** | **Digital Identity** | `InternetStackHelper`, `Ipv4AddressHelper` | Easy | 180 XP |
| **08** | **Hello World Echo** | `UdpEchoServerHelper(9)`, `UdpEchoClientHelper`, `Simulator::Run()` | Medium | 250 XP |
| **09** | **Discrete-Event Scheduling** | `Simulator::Schedule()`, `Seconds()`, `Simulator::Now()` | Easy | 110 XP |
| **10** | **Memory Safety: Ptr & Factory** | `Ptr<Node>`, `CreateObject<Node>()`, `NodeContainer::Add()` | Easy | 120 XP |
| **11** | **Controlling Time: Stop()** | `Simulator::Stop(Seconds(10.0))`, Stop → Run → Destroy | Easy | 130 XP |
| **12** | **First NetAnim Trace** | `AnimationInterface`, `SetConstantPosition`, `UpdateNodeColor` | Easy | 150 XP |

---

### 🟡 Track 2: LAN, Topologies & Routing (10 Challenges)
*Explore shared media CSMA, classic ns-3 topologies (`second.cc`, dumbbell), static vs dynamic routing, switches, and error models.*

| # | Challenge Name | Concept & Focus | Difficulty | XP |
|---|---|---|---|---|
| **13** | **The Shared Bus** | `CsmaHelper`, Broadcast Domains, 100Mbps Bus | Medium | 300 XP |
| **14** | **V4Ping Connectivity** | `V4PingHelper`, ICMP Echo Request/Reply diagnostics | Medium | 240 XP |
| **15** | **Bridging Worlds** | Multi-Interface Star Topology Router, Global Routing | Medium | 300 XP |
| **16** | **Static Route Crafting** | `Ipv4StaticRoutingHelper`, Manual Next-Hop Route Injection | Medium | 280 XP |
| **17** | **Dynamic RIP Routing** | `RipHelper`, Distance-Vector routing protocol exchange | Medium | 300 XP |
| **18** | **Ethernet Switching** | `BridgeHelper`, L2 MAC-learning bridge switch | Medium | 320 XP |
| **19** | **Multi-Hop Chain** | 3-Node Linear Chain, Dual Subnets (`10.1.1.0` & `10.1.2.0`) | Easy | 210 XP |
| **20** | **Classic Hybrid (`second.cc`)** | Shared Gateway Node bridging P2P WAN + CSMA Ethernet LAN | Medium | 250 XP |
| **21** | **Dumbbell Bottleneck** | `PointToPointDumbbellHelper`, 2Mbps Bottleneck vs 10Mbps Leaves | Medium | 280 XP |
| **22** | **Imperfect Links** | `RateErrorModel`, 1% `ReceiveErrorModel` packet loss injection | Medium | 270 XP |

---

### 🔵 Track 3: Transport Layer & Metric Tracing (6 Challenges)
*Deep dive into TCP streams, congestion control shootouts, synthetic traffic generators, packet drop tracing, and FlowMonitor.*

| # | Challenge Name | Concept & Focus | Difficulty | XP |
|---|---|---|---|---|
| **23** | **The Reliable Stream** | `BulkSendHelper`, `PacketSinkHelper`, TCP Stream Benchmark | Medium | 350 XP |
| **24** | **Congestion Shootout** | `TcpCubic` vs `TcpBbr` SocketType configuration | Medium | 340 XP |
| **25** | **Poisson Traffic Surge** | `OnOffHelper`, Synthetic burst traffic generator | Medium | 350 XP |
| **26** | **Packet Drop Trapping** | `Config::Connect` tracing callbacks, Drop Counters | Medium | 350 XP |
| **27** | **FlowMonitor Analytics** | `FlowMonitorHelper`, Flow probe statistics, XML serialization | Medium | 380 XP |
| **28** | **PCAP Packet Dissection** | `EnablePcapAll()`, Wireshark-compatible packet captures | Easy | 350 XP |

---

### 🟣 Track 4: Wireless LAN & Progressive Wi-Fi (10 Challenges)
*Build Wi-Fi expertise step-by-step: 2D mobility → Ad-hoc → 802.11n → `third.cc` hybrid → RTS/CTS → Wi-Fi 6 (802.11ax) → Multi-AP BSS Coloring.*

| # | Challenge Name | Concept & Focus | Difficulty | XP |
|---|---|---|---|---|
| **29** | **Space & Positioning** | `MobilityHelper`, `ListPositionAllocator`, 2D Coordinates | Medium | 350 XP |
| **30** | **Kinetic Random Walk** | `RandomWalk2dMobilityModel`, Speed, Bounds Rectangle | Hard | 400 XP |
| **31** | **The Unmanaged Mesh** | 802.11 Ad-hoc (IBSS), `AdhocWifiMac`, Peer-to-Peer Wireless | Medium | 350 XP |
| **32** | **The Unwired Frontier** | 802.11 Infrastructure BSS, `ApWifiMac`, `StaWifiMac`, `Ssid` | Hard | 400 XP |
| **33** | **Path Loss Attenuation** | `LogDistancePropagationLossModel` RF physics | Hard | 420 XP |
| **34** | **Wi-Fi Basics: 802.11n (HT)** | Step-by-step `WIFI_STANDARD_80211n`, Channel, PHY, MAC | Medium | 310 XP |
| **35** | **Classic Hybrid (`third.cc`)** | Tri-Technology Wi-Fi + P2P + CSMA 3-subnet network | Medium | 360 XP |
| **36** | **Hidden Terminal & RTS/CTS** | `WifiRemoteStationManager::RtsCtsThreshold` protection | Medium | 370 XP |
| **37** | **Wi-Fi 6 (802.11ax HE)** | `WIFI_STANDARD_80211ax`, `HeMcs7`, 80 MHz @ 5 GHz | Hard | 410 XP |
| **38** | **Multi-AP & BSS Coloring** | Dual-AP OBSS deployment with `HeConfiguration::BssColor` | Hard | 430 XP |

---

### 🔥 Track 5: Next-Generation Wi-Fi 7 & 8 Research (4 Challenges)
*Tackle cutting-edge 802.11be (EHT) and 802.11bn (UHR) innovations: Multi-Link Operation, 320 MHz bonding, Minstrel-HT, and CoSR.*

| # | Challenge Name | Concept & Focus | Difficulty | XP |
|---|---|---|---|---|
| **39** | **Next-Gen Wireless** | Wi-Fi 7 (802.11be), Multi-Link Operation (MLO), EHT PHY | Hard | 500 XP |
| **40** | **Spectral Dominance** | Wi-Fi 7 320 MHz Channel Bonding, 4096-QAM, 6 GHz Band | Hard | 450 XP |
| **41** | **Adaptive Rate Control** | `MinstrelHtWifiManager` dynamic MCS adaptation | Hard | 420 XP |
| **42** | **The Wi-Fi 8 Frontier** | Coordinated Spatial Reuse (CoSR), Multi-AP 802.11bn UHR | Hard | 500 XP |

---

### 📡 Track 6: Official ns-3.45 Wi-Fi Labs (14 Challenges — from `examples/wireless/*.cc`)
*Adapted directly from the official ns-3.45 developer wireless examples.*

| # | Challenge Name | Official Source File | Difficulty | XP |
|---|---|---|---|---|
| **43** | **Ad-hoc Grid & OLSR Mesh Routing** | `wifi-simple-adhoc-grid.cc` | Medium | 320 XP |
| **44** | **TCP over Wi-Fi Throughput Benchmark** | `wifi-tcp.cc` | Medium | 330 XP |
| **45** | **L2 Wi-Fi-to-Ethernet Bridging** | `wifi-wired-bridging.cc` | Medium | 340 XP |
| **46** | **Wi-Fi MAC/PHY Timing (Slot/SIFS/PIFS)** | `wifi-timing-attributes.cc` | Medium | 350 XP |
| **47** | **802.11e QoS & EDCA TXOP Limits** | `wifi-80211e-txop.cc` | Medium | 360 XP |
| **48** | **Multi-TOS / DSCP Traffic Prioritization** | `wifi-multi-tos.cc` | Medium | 360 XP |
| **49** | **High-Efficiency MAC: Block Ack (ADDBA)** | `wifi-blockack.cc` | Medium | 360 XP |
| **50** | **Frame Aggregation (A-MPDU & A-MSDU)** | `wifi-aggregation.cc` | Hard | 390 XP |
| **51** | **802.11n MIMO: 2×2 Spatial Streams** | `wifi-80211n-mimo.cc` | Hard | 400 XP |
| **52** | **Wi-Fi 5 (802.11ac VHT): 160 MHz & MCS9** | `wifi-vht-network.cc` | Hard | 400 XP |
| **53** | **SpectrumWifiPhy & MultiModelChannel** | `wifi-spectrum-per-example.cc` | Hard | 420 XP |
| **54** | **IoT Power Saving: Wi-Fi Energy & Sleep** | `wifi-sleep.cc` | Hard | 420 XP |
| **55** | **Transmit Power Control (PARF / APARF)** | `wifi-power-adaptation-distance.cc` | Hard | 420 XP |
| **56** | **802.11ax OBSS/PD Spatial Reuse** | `wifi-spatial-reuse.cc` | Hard | 460 XP |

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
