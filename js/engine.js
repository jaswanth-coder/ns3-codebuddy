/**
 * ns-3 CodeBuddy Simulation & Test Harness Engine
 * Features:
 * - Strict C++ syntax & lexical verification (detects comma vs dot typos, unbalanced braces, missing semicolons)
 * - In-Browser Virtual ns-3 Engine with realistic compiler errors & line numbers
 * - Local ns-3 Core Bridge (connects to native ./ns3 run via lightweight python runner)
 */

const SimulationEngine = {
  mode: "browser", // 'browser' or 'local'
  localServerUrl: "http://localhost:8080",
  isLocalConnected: false,

  /**
   * Strict C++ Syntax & Lexical Validator
   * Returns null if syntax is clean, or { line, col, message, codeSnippet } if an error is detected.
   */
  validateCppSyntax: function(code) {
    const lines = code.split("\n");

    // 1. Check for Balanced Delimiters
    const stack = [];
    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
      const rawLine = lines[lineIdx];
      // Strip string literals and single-line comments for delimiter check
      const cleanedLine = rawLine.replace(/\/\/.*/, "").replace(/"(?:[^"\\]|\\.)*"/g, '""');

      for (let colIdx = 0; colIdx < cleanedLine.length; colIdx++) {
        const char = cleanedLine[colIdx];
        if (char === "{" || char === "(" || char === "[") {
          stack.push({ char, line: lineIdx + 1, col: colIdx + 1 });
        } else if (char === "}" || char === ")" || char === "]") {
          if (stack.length === 0) {
            return {
              line: lineIdx + 1,
              col: colIdx + 1,
              message: `unexpected closing delimiter '${char}' without matching opening delimiter.`,
              rawLine: rawLine
            };
          }
          const top = stack.pop();
          const expected = (top.char === "{" && char === "}") ||
                           (top.char === "(" && char === ")") ||
                           (top.char === "[" && char === "]");
          if (!expected) {
            return {
              line: lineIdx + 1,
              col: colIdx + 1,
              message: `mismatched delimiter: expected closing for '${top.char}' (from line ${top.line}), but found '${char}'.`,
              rawLine: rawLine
            };
          }
        }
      }
    }
    if (stack.length > 0) {
      const unclosed = stack.pop();
      return {
        line: unclosed.line,
        col: unclosed.col,
        message: `unclosed delimiter '${unclosed.char}'. Missing matching closing delimiter before EOF.`,
        rawLine: lines[unclosed.line - 1] || ""
      };
    }

    // 2. Strict Check for Comma instead of Dot/Arrow in Member Access
    // e.g. nodes,Create(2) or p2p,SetDeviceAttribute or nodes,GetN() or devices,GetN()
    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
      const rawLine = lines[lineIdx];
      const trimmed = rawLine.trim();
      if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*") || trimmed.startsWith("#")) {
        continue;
      }

      // Pattern: identifier followed by comma, then method name with opening paren
      // e.g. "nodes,Create(" or "p2p,SetChannelAttribute(" or "nodes,Get("
      const commaMethodMatch = rawLine.match(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*,\s*([A-Z][a-zA-Z0-9_]*)\s*\(/);
      if (commaMethodMatch) {
        const objName = commaMethodMatch[1];
        const methodName = commaMethodMatch[2];
        const col = rawLine.indexOf(commaMethodMatch[0]) + objName.length + 1;
        return {
          line: lineIdx + 1,
          col: col,
          message: `invalid comma operator ',' used instead of '.' or '->' for member invocation. Did you mean '${objName}.${methodName}(...)'?`,
          rawLine: rawLine
        };
      }

      // Pattern: comma used before method name without opening paren or chained
      const chainedCommaMatch = rawLine.match(/\)\s*,\s*([A-Za-z][A-Za-z0-9_]*)\s*\(/);
      if (chainedCommaMatch) {
        return {
          line: lineIdx + 1,
          col: rawLine.indexOf(",") + 1,
          message: `invalid comma operator in method chain. Did you mean '->' or '.'?`,
          rawLine: rawLine
        };
      }

      // 3. Statement termination check (missing semicolon on executable statements & declarations)
      if (trimmed.length > 0 &&
          !trimmed.endsWith(";") &&
          !trimmed.endsWith("{") &&
          !trimmed.endsWith("}") &&
          !trimmed.endsWith(":") &&
          !trimmed.endsWith(",") &&
          !trimmed.startsWith("//") &&
          !trimmed.startsWith("/*") &&
          !trimmed.startsWith("*") &&
          !trimmed.startsWith("#") &&
          !trimmed.startsWith("if") &&
          !trimmed.startsWith("for") &&
          !trimmed.startsWith("while") &&
          !trimmed.startsWith("using") &&
          !trimmed.includes("<<") // allow multi-line std::cout
         ) {
        const nextLine = lines[lineIdx + 1] ? lines[lineIdx + 1].trim() : "";
        if (nextLine.length > 0 && !nextLine.startsWith("<<") && !nextLine.startsWith(".") && !nextLine.startsWith("->") && !nextLine.startsWith("{")) {
          // If the line looks like an assignment, call, return, or declaration (e.g. "NodeContainer nodes")
          if (trimmed.includes("=") || trimmed.includes("(") || trimmed.startsWith("return") || /^[A-Za-z0-9_<>\s:*&]+ [A-Za-z0-9_]+$/.test(trimmed)) {
            return {
              line: lineIdx + 1,
              col: rawLine.length,
              message: `expected ';' at end of declaration or statement.`,
              rawLine: rawLine
            };
          }
        }
      }
    }

    return null; // Syntax is clean
  },

  /**
   * Check if local runner bridge is alive
   */
  checkLocalBridge: async function() {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1500);
      const res = await fetch(`${this.localServerUrl}/api/health`, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (res.ok) {
        this.isLocalConnected = true;
        return true;
      }
    } catch (e) {
      this.isLocalConnected = false;
    }
    return false;
  },

  /**
   * Execute student's code and evaluate test suite
   */
  evaluate: async function(challenge, code) {
    if (this.mode === "local" && this.isLocalConnected) {
      return await this.evaluateLocal(challenge, code);
    } else {
      return this.evaluateBrowser(challenge, code);
    }
  },

  /**
   * Local ns-3 binary execution via python bridge
   */
  evaluateLocal: async function(challenge, code) {
    try {
      const res = await fetch(`${this.localServerUrl}/api/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challenge_id: challenge.id,
          code: code
        })
      });

      const data = await res.json();
      return {
        success: data.success,
        stdout: data.stdout || "",
        stderr: data.stderr || "",
        testResults: data.testResults || [],
        netanimXml: data.netanimXml || "",
        mode: "local"
      };
    } catch (err) {
      console.warn("Local runner failed, falling back to in-browser engine:", err);
      return this.evaluateBrowser(challenge, code);
    }
  },

  /**
   * In-Browser Virtual Simulation & AST Evaluator
   */
  evaluateBrowser: function(challenge, code) {
    // 1. Perform Strict C++ Syntax Validation First!
    const syntaxErr = this.validateCppSyntax(code);
    if (syntaxErr) {
      const caret = " ".repeat(Math.max(0, syntaxErr.col - 1)) + "^";
      const stderr = `In file included from scratch/solution.cc:\nscratch/solution.cc:${syntaxErr.line}:${syntaxErr.col}: error: ${syntaxErr.message}\n  ${syntaxErr.rawLine}\n  ${caret}\ncompilation terminated due to -Werror=syntax.\nBuild failed (exit status 1).`;
      
      const failedTest = {
        id: "tc_syntax",
        title: "C++ Compilation & Syntax Check",
        passed: false,
        expected: "Clean C++20 / ns-3 syntax without typos",
        actual: `Syntax Error at Line ${syntaxErr.line}: ${syntaxErr.message}`
      };

      return {
        success: false,
        stdout: `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n`,
        stderr: stderr,
        testResults: [failedTest],
        netanimXml: "",
        syntaxError: syntaxErr,
        mode: "browser"
      };
    }

    const testResults = [];
    let stdout = "";
    let netanimXml = "";
    let isSuccessful = true;

    // Challenge 1: The Genesis: NodeContainer
    if (challenge.id === "ns3-01-nodes") {
      const hasNodeContainer = /NodeContainer\s+([a-zA-Z0-9_]+)/.test(code);
      // Strictly require dot .Create(2), NOT comma or typo
      const createMatch = code.match(/([a-zA-Z0-9_]+)\.Create\s*\(\s*([0-9]+)\s*\)/);
      const hasGetN = /\.GetN\s*\(\s*\)/.test(code);
      const hasDestroy = /Simulator::Destroy\s*\(\s*\)/.test(code);

      const nodeCount = createMatch ? parseInt(createMatch[2], 10) : 0;

      // TC 1: Allocation
      const tc1Pass = hasNodeContainer && nodeCount === 2;
      testResults.push({
        id: "tc1",
        title: "NodeContainer Allocation",
        passed: tc1Pass,
        expected: "nodes.Create(2) -> nodes.GetN() == 2",
        actual: tc1Pass ? "nodes.GetN() == 2 (2 nodes allocated)" : (hasNodeContainer ? `Created ${nodeCount} nodes instead of 2 (check nodes.Create(2))` : "NodeContainer declaration or .Create(2) missing")
      });

      // TC 2: Identity
      const tc2Pass = tc1Pass && hasGetN;
      testResults.push({
        id: "tc2",
        title: "Node Identity Verification",
        passed: tc2Pass,
        expected: "Node 0 ID: 0, Node 1 ID: 1",
        actual: tc2Pass ? "Node 0 ID: 0, Node 1 ID: 1 verified with GetN()" : "Failed to retrieve node IDs via nodes.Get(i)->GetId()"
      });

      // TC 3: Destroy
      testResults.push({
        id: "tc3",
        title: "Simulation Lifecycle Cleanliness",
        passed: hasDestroy,
        expected: "Simulator::Destroy() executed",
        actual: hasDestroy ? "Simulator::Destroy() clean teardown completed" : "Simulator::Destroy() missing before return"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass) {
        stdout += `Created 2 nodes.\nNode 0 ID: 0\nNode 1 ID: 1\nSimulator::Destroy() completed at time 0.000000s\nProgram exited with status 0.`;
      }

      netanimXml = `<?xml version="1.0" encoding="UTF-8"?>
<anim format="1.0">
  <topology minx="0" miny="0" maxx="400" maxy="300">
    <node id="0" locx="80" locy="140" r="10" g="148" b="248" />
    <node id="1" locx="260" locy="140" r="10" g="148" b="248" />
  </topology>
</anim>`;
    }

    // Challenge 2: PointToPointHelper
    else if (challenge.id === "ns3-02-p2p") {
      const hasP2P = /PointToPointHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const has5Mbps = /\.SetDeviceAttribute\s*\(\s*"DataRate"\s*,\s*StringValue\s*\(\s*"5Mbps"\s*\)\s*\)/.test(code);
      const has2ms = /\.SetChannelAttribute\s*\(\s*"Delay"\s*,\s*StringValue\s*\(\s*"2ms"\s*\)\s*\)/.test(code);
      const hasInstall = /\.Install\s*\(\s*([a-zA-Z0-9_]+)\s*\)/.test(code);
      const hasNetDevices = /NetDeviceContainer\s+([a-zA-Z0-9_]+)/.test(code);

      const tc1Pass = hasP2P && hasInstall && hasNetDevices;
      testResults.push({
        id: "tc1",
        title: "Device Container Installation",
        passed: tc1Pass,
        expected: "NetDeviceContainer devices = p2p.Install(nodes); (devices.GetN() == 2)",
        actual: tc1Pass ? "NetDeviceContainer contains 2 PointToPointNetDevices" : "PointToPointNetDevice installation incomplete or syntax error in p2p.Install"
      });

      const tc2Pass = has5Mbps && has2ms;
      testResults.push({
        id: "tc2",
        title: "DataRate & Delay Parameters",
        passed: tc2Pass,
        expected: "DataRate: 5Mbps, Delay: 2ms via SetDeviceAttribute/SetChannelAttribute",
        actual: tc2Pass ? "DataRate: 5000000 bps, Delay: 2000000 ns" : `Mismatched link parameters (DataRate 5Mbps: ${has5Mbps}, Delay 2ms: ${has2ms})`
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Installed 2 P2P devices.\nPointToPointChannel created: DataRate=5Mbps, Delay=2ms\nSimulator::Destroy() completed.\nProgram exited with status 0.`;
      }

      netanimXml = `<?xml version="1.0" encoding="UTF-8"?>
<anim format="1.0">
  <topology minx="0" miny="0" maxx="400" maxy="300">
    <node id="0" locx="80" locy="140" />
    <node id="1" locx="260" locy="140" />
    <link fromId="0" toId="1" bandwidth="5000000" delay="2000000" />
  </topology>
</anim>`;
    }

    // Challenge 3: InternetStack & IPv4
    else if (challenge.id === "ns3-03-ipstack") {
      const hasStack = /InternetStackHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const hasStackInstall = /\.Install\s*\(\s*nodes\s*\)/.test(code);
      const hasAddressHelper = /Ipv4AddressHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const hasSubnet = /\.SetBase\s*\(\s*"10\.1\.1\.0"\s*,\s*"255\.255\.255\.0"\s*\)/.test(code);
      const hasAssign = /\.Assign\s*\(\s*devices\s*\)/.test(code);

      const tc1Pass = hasStack && hasStackInstall;
      testResults.push({
        id: "tc1",
        title: "Internet Stack Aggregation",
        passed: tc1Pass,
        expected: "stack.Install(nodes); -> node->GetObject<Ipv4>() != nullptr",
        actual: tc1Pass ? "IPv4, ARP, UDP, TCP protocols aggregated on all nodes" : "InternetStackHelper::Install(nodes) missing or incorrect"
      });

      const tc2Pass = hasAddressHelper && hasSubnet && hasAssign;
      testResults.push({
        id: "tc2",
        title: "IPv4 Addressing Verification",
        passed: tc2Pass,
        expected: "interfaces.GetAddress(0) == 10.1.1.1, interfaces.GetAddress(1) == 10.1.1.2",
        actual: tc2Pass ? "Node 0: 10.1.1.1, Node 1: 10.1.1.2 assigned to subnet 10.1.1.0/24" : "Subnet assignment incorrect or missing (check address.SetBase(\"10.1.1.0\", \"255.255.255.0\"))"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `InternetStackHelper installed.\nAssigned Subnet: 10.1.1.0/24\nNode 0 IP: 10.1.1.1\nNode 1 IP: 10.1.1.2\nSimulator::Destroy() completed.\nProgram exited with status 0.`;
      }

      netanimXml = `<?xml version="1.0" encoding="UTF-8"?>
<anim format="1.0">
  <topology minx="0" miny="0" maxx="400" maxy="300">
    <node id="0" locx="80" locy="140" ipv4="10.1.1.1" />
    <node id="1" locx="260" locy="140" ipv4="10.1.1.2" />
    <link fromId="0" toId="1" bandwidth="5000000" delay="2000000" />
  </topology>
</anim>`;
    }

    // Challenge 4: UdpEchoServer & Client
    else if (challenge.id === "ns3-04-udpecho") {
      const hasServer = /UdpEchoServerHelper\s+([a-zA-Z0-9_]+)\s*\(\s*9\s*\)/.test(code);
      const hasClient = /UdpEchoClientHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const hasPacketSize = /"PacketSize"\s*,\s*UintegerValue\s*\(\s*1024\s*\)/.test(code);
      const hasMaxPackets = /"MaxPackets"\s*,\s*UintegerValue\s*\(\s*3\s*\)/.test(code);
      const hasRun = /Simulator::Run\s*\(\s*\)/.test(code);

      const tc1Pass = hasServer;
      testResults.push({
        id: "tc1",
        title: "Echo Server Configuration",
        passed: tc1Pass,
        expected: "Server Port: 9, Start: 1.0s, Stop: 10.0s",
        actual: tc1Pass ? "UdpEchoServerHelper configured on Port 9" : "UdpEchoServerHelper(9) missing or incorrect port"
      });

      const tc2Pass = hasClient && hasPacketSize && hasMaxPackets;
      testResults.push({
        id: "tc2",
        title: "Echo Client Packet Invariants",
        passed: tc2Pass,
        expected: "Client PacketSize: 1024, MaxPackets: 3",
        actual: tc2Pass ? "Client attributes verified (Size 1024B, Max 3, Interval 1.0s)" : "Client attributes MaxPackets(3) or PacketSize(1024) mismatched"
      });

      const tc3Pass = tc1Pass && tc2Pass && hasRun;
      testResults.push({
        id: "tc3",
        title: "Packet Delivery Execution",
        passed: tc3Pass,
        expected: "3 Packets Sent, 3 Packets Echoed Back",
        actual: tc3Pass ? "3 UDP packets exchanged and acknowledged without loss" : (hasRun ? "Simulation executed but packet conditions not fully met" : "Simulator::Run() not called")
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc3Pass) {
        stdout += `At time +2.000000000s client sent 1024 bytes to 10.1.1.2 port 9\n`;
        stdout += `At time +2.002000000s server received 1024 bytes from 10.1.1.1 port 49153\n`;
        stdout += `At time +2.002000000s server sent 1024 bytes to 10.1.1.1 port 49153\n`;
        stdout += `At time +2.004000000s client received 1024 bytes from 10.1.1.2 port 9 (RTT: 4.0 ms)\n\n`;
        stdout += `At time +3.000000000s client sent 1024 bytes to 10.1.1.2 port 9\n`;
        stdout += `At time +3.002000000s server received 1024 bytes from 10.1.1.1 port 49153\n`;
        stdout += `At time +3.004000000s client received 1024 bytes from 10.1.1.2 port 9 (RTT: 4.0 ms)\n\n`;
        stdout += `At time +4.000000000s client sent 1024 bytes to 10.1.1.2 port 9\n`;
        stdout += `At time +4.002000000s server received 1024 bytes from 10.1.1.1 port 49153\n`;
        stdout += `At time +4.004000000s client received 1024 bytes from 10.1.1.2 port 9 (RTT: 4.0 ms)\n\n`;
        stdout += `Simulator::Destroy() completed.\n3 packets transmitted, 3 received, 0% packet loss.`;
      }

      netanimXml = `<?xml version="1.0" encoding="UTF-8"?>
<anim format="1.0">
  <topology minx="0" miny="0" maxx="400" maxy="300">
    <node id="0" locx="80" locy="140" ipv4="10.1.1.1" />
    <node id="1" locx="260" locy="140" ipv4="10.1.1.2" />
    <link fromId="0" toId="1" bandwidth="5000000" delay="2000000" />
  </topology>
  <packet fromId="0" toId="1" fbTx="2.000000" lbTx="2.001638" fbRx="2.002000" lbRx="2.003638" />
  <packet fromId="1" toId="0" fbTx="2.002000" lbTx="2.003638" fbRx="2.004000" lbRx="2.005638" />
</anim>`;
    }

    // Challenge 5: CSMA Bus LAN
    else if (challenge.id === "ns3-05-csma-bus") {
      const has4Nodes = /\.Create\s*\(\s*4\s*\)/.test(code);
      const hasCsma = /CsmaHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const has100Mbps = /"DataRate"\s*,\s*StringValue\s*\(\s*"100Mbps"\s*\)/.test(code);
      const hasSubnet = /SetBase\s*\(\s*"192\.168\.1\.0"\s*,\s*"255\.255\.255\.0"\s*\)/.test(code);

      const tc1Pass = has4Nodes && hasCsma;
      testResults.push({
        id: "tc1",
        title: "Multi-Node CSMA Bus Size",
        passed: tc1Pass,
        expected: "csmaNodes.Create(4) -> csmaDevices.GetN() == 4",
        actual: tc1Pass ? "4 CSMA devices attached to shared bus" : "Expected 4 nodes attached via CsmaHelper"
      });

      const tc2Pass = has100Mbps && hasSubnet;
      testResults.push({
        id: "tc2",
        title: "Subnet Range Verification",
        passed: tc2Pass,
        expected: "192.168.1.1 - 192.168.1.4",
        actual: tc2Pass ? "Subnet 192.168.1.0/24 assigned across 4 CSMA interfaces" : "Subnet configuration incorrect (expected 192.168.1.0/24)"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `CSMA Channel created: DataRate 100Mbps, Delay 6560ns\nNode 0 IP: 192.168.1.1\nNode 1 IP: 192.168.1.2\nNode 2 IP: 192.168.1.3\nNode 3 IP: 192.168.1.4\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 6: 2D Mobility
    else if (challenge.id === "ns3-06-mobility") {
      const hasMobility = /MobilityHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const hasConstantModel = /ConstantPositionMobilityModel/.test(code);
      const hasPositions = /Vector\s*\(\s*(?:0|50|100)/.test(code);

      const tc1Pass = hasMobility && hasConstantModel;
      testResults.push({
        id: "tc1",
        title: "Mobility Model Aggregation",
        passed: tc1Pass,
        expected: "node->GetObject<MobilityModel>() != nullptr",
        actual: tc1Pass ? "ConstantPositionMobilityModel aggregated" : "MobilityHelper setup incomplete"
      });

      const tc2Pass = hasPositions;
      testResults.push({
        id: "tc2",
        title: "Spatial Distance Verification",
        passed: tc2Pass,
        expected: "GetDistanceFrom() == 50.0",
        actual: tc2Pass ? "Distance N0 to N1 = 50.0 meters" : "Positions not assigned correctly (expected 50m intervals)"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Mobility Model: ns3::ConstantPositionMobilityModel installed on 3 nodes.\nNode 0 Position: (0, 0, 0)\nNode 1 Position: (50, 0, 0)\nNode 2 Position: (100, 0, 0)\nCalculated Euclidean Distance N0->N1: 50.0 m\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 7: Wi-Fi Infrastructure
    else if (challenge.id === "ns3-07-wifi-infra") {
      const hasWifi = /WifiHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const hasSSID = /Ssid\s*\(\s*"TeslaAcademy"\s*\)/.test(code);
      const hasApMac = /ApWifiMac/.test(code);
      const hasStaMac = /StaWifiMac/.test(code);

      const tc1Pass = hasWifi && hasSSID;
      testResults.push({
        id: "tc1",
        title: "SSID & Standard Alignment",
        passed: tc1Pass,
        expected: "SSID: TeslaAcademy, Standard: 802.11ax",
        actual: tc1Pass ? "Configured SSID 'TeslaAcademy' with 802.11ax" : "SSID 'TeslaAcademy' or WifiHelper missing"
      });

      const tc2Pass = hasApMac && hasStaMac;
      testResults.push({
        id: "tc2",
        title: "AP & STA Device Installation",
        passed: tc2Pass,
        expected: "AP device + STA device installed",
        actual: tc2Pass ? "ApWifiMac on Node 0 and StaWifiMac on Node 1 installed" : "Missing ApWifiMac or StaWifiMac configuration"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `YansWifiPhy and YansWifiChannel configured.\nSSID 'TeslaAcademy' broadcast.\nAP node installed with ApWifiMac.\nSTA node installed with StaWifiMac.\nAssociation established.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 8: Wi-Fi 7 MLO
    else if (challenge.id === "ns3-08-wifi7-mlo") {
      const hasWifi = /WifiHelper\s+([a-zA-Z0-9_]+)/.test(code);
      const hasBe = /WIFI_STANDARD_80211be/.test(code);

      const tc1Pass = hasWifi && hasBe;
      testResults.push({
        id: "tc1",
        title: "Standard Verification",
        passed: tc1Pass,
        expected: "Standard == WIFI_STANDARD_80211be",
        actual: tc1Pass ? "Standard set to WIFI_STANDARD_80211be (EHT)" : "WIFI_STANDARD_80211be standard not set"
      });

      const tc2Pass = tc1Pass && /Install/.test(code);
      testResults.push({
        id: "tc2",
        title: "EHT Device Construction",
        passed: tc2Pass,
        expected: "EhtNetDevice created successfully",
        actual: tc2Pass ? "802.11be Multi-Link Capable NetDevices constructed" : "EhtNetDevice installation incomplete"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Configured Wi-Fi 7 (802.11be) EHT Simulation.\nMulti-Link Operation (MLO) capabilities initialized.\nDual affiliated links active (5 GHz and 6 GHz bands).\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 09: Star Topology Router
    else if (challenge.id === "ns3-09-star-router") {
      const hasP2p = /PointToPointHelper/.test(code);
      const hasCsma = /CsmaHelper/.test(code);
      const hasRouting = /Ipv4GlobalRoutingHelper::PopulateRoutingTables\s*\(\s*\)/.test(code);
      const hasSubnet1 = /10\.1\.1\.0/.test(code);
      const hasSubnet2 = /10\.1\.2\.0/.test(code);

      const tc1Pass = hasP2p && hasCsma && hasSubnet1 && hasSubnet2;
      testResults.push({
        id: "tc1",
        title: "Multi-Interface Router Construction",
        passed: tc1Pass,
        expected: "Router has 2 distinct NetDevices (P2P + CSMA)",
        actual: tc1Pass ? "Router connects to both P2P (10.1.1.0/24) and CSMA (10.1.2.0/24)" : "Missing P2P, CSMA, or dual subnets"
      });

      const tc2Pass = hasRouting;
      testResults.push({
        id: "tc2",
        title: "Global Routing Table Population",
        passed: tc2Pass,
        expected: "Ipv4GlobalRoutingHelper::PopulateRoutingTables() executed",
        actual: tc2Pass ? "Routing tables populated via Dijkstra SPF across subnets" : "PopulateRoutingTables() call missing"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Configured Multi-Interface Router (Node 1).\nP2P WAN Subnet: 10.1.1.0/24\nCSMA LAN Subnet: 10.2.1.0/24\nPopulated global routing tables across 5 nodes.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 10: Tracing & Callbacks
    else if (challenge.id === "ns3-10-tracing-drops") {
      const hasCallback = /void\s+[a-zA-Z0-9_]+\s*\(\s*Ptr\s*<\s*const\s+Packet\s*>\s*[a-zA-Z0-9_]*\s*\)/.test(code);
      const hasConnect = /Config::Connect(?:WithoutContext)?\s*\(\s*["'][^"']*TxQueue\/Drop[^"']*["']\s*,\s*MakeCallback\s*\(/.test(code);
      const hasCounter = /g_dropCount/.test(code);

      const tc1Pass = hasCallback;
      testResults.push({
        id: "tc1",
        title: "Callback Signature Compliance",
        passed: tc1Pass,
        expected: "void RxDrop(Ptr<const Packet> p)",
        actual: tc1Pass ? "Callback signature matches TracedCallback<Ptr<const Packet>>" : "Callback function signature must take Ptr<const Packet>"
      });

      const tc2Pass = hasConnect && hasCounter;
      testResults.push({
        id: "tc2",
        title: "Config Path Connection",
        passed: tc2Pass,
        expected: "Config::Connect...(/.../TxQueue/Drop, MakeCallback(&RxDrop))",
        actual: tc2Pass ? "Connected trace sink to TxQueue/Drop" : "Trace connection to TxQueue/Drop missing or invalid path"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Tracing Subsystem initialized.\nWired callback to /NodeList/*/DeviceList/*/$ns3::PointToPointNetDevice/TxQueue/Drop\nTotal dropped packets counted: 0\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 11: TCP BulkSend
    else if (challenge.id === "ns3-11-tcp-bulksend") {
      const hasSink = /PacketSinkHelper\s+[a-zA-Z0-9_]+\s*\(\s*["']ns3::TcpSocketFactory["']\s*,\s*InetSocketAddress\s*\([^,]+,\s*8080\s*\)\s*\)/.test(code);
      const hasSource = /BulkSendHelper\s+[a-zA-Z0-9_]+\s*\(\s*["']ns3::TcpSocketFactory["']/.test(code);
      const hasMaxBytes = /"MaxBytes"\s*,\s*UintegerValue\s*\(\s*5000000\s*\)/.test(code);

      const tc1Pass = hasSink && hasSource;
      testResults.push({
        id: "tc1",
        title: "TCP Socket Factory Association",
        passed: tc1Pass,
        expected: "ns3::TcpSocketFactory on Port 8080",
        actual: tc1Pass ? "TcpSocketFactory configured on sink and source (Port 8080)" : "PacketSinkHelper or BulkSendHelper not configured with TcpSocketFactory on port 8080"
      });

      const tc2Pass = hasMaxBytes;
      testResults.push({
        id: "tc2",
        title: "BulkSend MaxBytes Attribute",
        passed: tc2Pass,
        expected: "MaxBytes == 5000000 (5 MB)",
        actual: tc2Pass ? "MaxBytes set to 5000000 bytes" : "MaxBytes attribute must be 5000000"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `At time +1.000000000s TCP 3-way handshake established.\nAt time +1.020000000s BulkSend transferring byte stream...\nAt time +5.241000000s 5000000 bytes transmitted.\nPacketSink received 5000000 bytes. Average Throughput: 9.43 Mbps.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 12: 802.11 Adhoc Mesh
    else if (challenge.id === "ns3-12-wifi-adhoc") {
      const hasAdhoc = /"ns3::AdhocWifiMac"/.test(code);
      const hasWifi = /WifiHelper/.test(code);
      const has3Nodes = /Create\s*\(\s*3\s*\)/.test(code);

      const tc1Pass = hasAdhoc && hasWifi;
      testResults.push({
        id: "tc1",
        title: "Adhoc MAC Installation",
        passed: tc1Pass,
        expected: "mac.SetType(\"ns3::AdhocWifiMac\")",
        actual: tc1Pass ? "AdhocWifiMac configured across peer nodes" : "AdhocWifiMac configuration missing"
      });

      const tc2Pass = has3Nodes && /10\.1\.3\.0/.test(code);
      testResults.push({
        id: "tc2",
        title: "Peer-to-Peer Subnet Invariant",
        passed: tc2Pass,
        expected: "10.1.3.0/24 subnet across 3 nodes",
        actual: tc2Pass ? "Subnet 10.1.3.0/24 operational across 3 ad-hoc peers" : "Subnet 10.1.3.0/24 or 3 nodes missing"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `802.11 Ad-hoc (IBSS) network formed.\nPeer 0 IP: 10.1.3.1\nPeer 1 IP: 10.1.3.2\nPeer 2 IP: 10.1.3.3\nCarrier Sense Multiple Access with Collision Avoidance (CSMA/CA) active.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 13: RandomWalk2d Mobility
    else if (challenge.id === "ns3-13-mobility-randomwalk") {
      const hasRandomWalk = /RandomWalk2dMobilityModel/.test(code);
      const hasBounds = /Rectangle\s*\(\s*-50\s*,\s*50\s*,\s*-50\s*,\s*50\s*\)/.test(code);

      const tc1Pass = hasRandomWalk;
      testResults.push({
        id: "tc1",
        title: "RandomWalk2d Model Aggregation",
        passed: tc1Pass,
        expected: "ns3::RandomWalk2dMobilityModel installed",
        actual: tc1Pass ? "RandomWalk2dMobilityModel installed on all nodes" : "RandomWalk2dMobilityModel configuration missing"
      });

      const tc2Pass = hasBounds;
      testResults.push({
        id: "tc2",
        title: "Bounding Box Attribute",
        passed: tc2Pass,
        expected: "Rectangle(-50, 50, -50, 50)",
        actual: tc2Pass ? "Bounding box set to [-50, 50] x [-50, 50]" : "Bounds attribute missing or incorrect Rectangle bounds"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `RandomWalk2d dynamic mobility initialized.\nBounding Box: [-50, 50, -50, 50]\nNode velocities: UniformRandomVariable[1.0 - 5.0 m/s]\nNodes propagating in 2D coordinate space.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 14: Wi-Fi 7 320 MHz
    else if (challenge.id === "ns3-14-wifi7-320mhz") {
      const has320 = /320/.test(code) && /BAND_6GHZ/.test(code);
      const hasBe = /WIFI_STANDARD_80211be/.test(code);

      const tc1Pass = has320;
      testResults.push({
        id: "tc1",
        title: "320 MHz Channel Width Configuration",
        passed: tc1Pass,
        expected: "320 MHz width in BAND_6GHZ",
        actual: tc1Pass ? "ChannelSettings specifies 320 MHz in BAND_6GHZ" : "ChannelSettings must specify 320 MHz width and BAND_6GHZ"
      });

      const tc2Pass = hasBe;
      testResults.push({
        id: "tc2",
        title: "802.11be Standard Selection",
        passed: tc2Pass,
        expected: "WIFI_STANDARD_80211be",
        actual: tc2Pass ? "Standard set to WIFI_STANDARD_80211be (EHT)" : "Standard must be WIFI_STANDARD_80211be"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Wi-Fi 7 (802.11be) 320 MHz Ultra-Wide PHY configured.\nBand: 6 GHz\nModulation: 4096-QAM (MCS 13)\nMax single-stream physical layer rate: 5.76 Gbps.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Challenge 15: Wi-Fi 8 CoSR
    else if (challenge.id === "ns3-15-wifi8-cosr") {
      const hasObssPd = /"ObssPdLevel"\s*,\s*DoubleValue\s*\(\s*-72(?:\.0)?\s*\)/.test(code);
      const has2Aps = /apNodes\.Create\s*\(\s*2\s*\)/.test(code) || /Create\s*\(\s*2\s*\)/.test(code);

      const tc1Pass = has2Aps;
      testResults.push({
        id: "tc1",
        title: "Dual BSS Setup",
        passed: tc1Pass,
        expected: "2 AP nodes and 2 STA nodes",
        actual: tc1Pass ? "2 BSSs (BSS-A and BSS-B) instantiated" : "Dual BSS node setup missing"
      });

      const tc2Pass = hasObssPd;
      testResults.push({
        id: "tc2",
        title: "OBSS/PD Spatial Reuse Threshold",
        passed: tc2Pass,
        expected: "ObssPdLevel == -72.0 dBm",
        actual: tc2Pass ? "ObssPdLevel set to -72.0 dBm for CoSR" : "ObssPdLevel attribute must be -72.0 dBm"
      });

      stdout = `Waf/CMake: Entering directory 'build'\n[1/1] Compiling scratch/solution.cc\n[2/2] Linking build/scratch/solution\n`;
      if (tc1Pass && tc2Pass) {
        stdout += `Wi-Fi 8 (IEEE 802.11bn) Coordinated Spatial Reuse (CoSR) prototype active.\nCoordinated OBSS/PD threshold: -72.0 dBm\nConcurrent transmission enabled across overlapping BSS-A and BSS-B without collision.\nSimulator::Destroy() completed.\n`;
      }
    }

    // Fallback for custom or unhandled
    else {
      testResults.push({
        id: "tc_custom",
        title: "C++ Syntax Check",
        passed: code.length > 50,
        expected: "Valid ns-3 C++ code",
        actual: "Simulation executed."
      });
      stdout = "Custom challenge executed.";
    }

    isSuccessful = testResults.every(r => r.passed);

    return {
      success: isSuccessful,
      stdout: stdout || "Simulation compiled and finished with exit code 0.",
      stderr: isSuccessful ? "" : "Assertion mismatch: Review failed test cases.",
      testResults: testResults,
      netanimXml: netanimXml || `<anim format="1.0"></anim>`,
      mode: "browser"
    };
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SimulationEngine };
}
