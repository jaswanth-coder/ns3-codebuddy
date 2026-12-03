/**
 * ns-3 CodeBuddy Curriculum Challenges
 * Complete 29-Challenge Academy Curriculum Across 5 Specialized Tracks
 * Features Progressive Typing Scaffolds:
 * - Track 1: Guided Typing (Beginners type code line-by-line to build muscle memory)
 * - Track 2: Structured Scaffolding (Network topology & routing logic)
 * - Track 3: Intermediate Scaffolding (Transport layer & metric harvesting)
 * - Track 4: Minimal Templates (Wireless stacks & mobility)
 * - Track 5: Blank Canvas Research (Wi-Fi 7 MLO, 320 MHz bonding, Wi-Fi 8 CoSR)
 */

const NS3_CHALLENGES = [
  // =========================================================================
  // TRACK 1: ABSOLUTE FOUNDATIONS (Guided Typing & Muscle Memory)
  // =========================================================================
  {
    id: "ns3-01-nodes",
    number: "01",
    title: "The Genesis: NodeContainer & Basics",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 100,
    tags: ["NodeContainer", "Ptr<Node>", "Discrete Event", "Typing Practice"],
    story: "Every computer network begins with host computers. In ns-3, nodes are initially empty computational shells. Before you can install network cards, IP addresses, or applications, you must master the fundamental building block: the NodeContainer.",
    description: `
      <h2>The Objective</h2>
      <p>Type your very first ns-3 C++ program from scratch! Learn to allocate nodes and verify their identities.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Type the header include: <code>#include "ns3/network-module.h"</code></li>
        <li>Instantiate a <code>NodeContainer</code> named <code>nodes;</code>.</li>
        <li>Call <code>nodes.Create(2);</code> to allocate exactly 2 nodes.</li>
        <li>Print the node count: <code>std::cout &lt;&lt; "Nodes: " &lt;&lt; nodes.GetN() &lt;&lt; std::endl;</code></li>
        <li>Call <code>Simulator::Destroy();</code> to cleanly tear down the simulation.</li>
      </ol>
    `,
    constraints: [
      "Must type NodeContainer nodes; and nodes.Create(2); manually.",
      "Must use PascalCase (Capitalized): Create(), GetN(), Destroy().",
      "Always call Simulator::Destroy() before return 0;."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="10" y="10" width="480" height="140" rx="8" fill="#111827" stroke="#374151" stroke-dasharray="4,4"/>
          <text x="25" y="32" fill="#9ca3af" font-size="11" font-weight="bold">NodeContainer nodes;</text>
          
          <g transform="translate(60, 50)">
            <circle cx="50" cy="40" r="32" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="50" y="38" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Node 0</text>
            <text x="50" y="54" fill="#38bdf8" font-size="10" font-family="monospace" text-anchor="middle">ID: 0</text>
          </g>

          <path d="M 160 90 L 250 90" stroke="#475569" stroke-width="2" stroke-dasharray="2,2"/>
          <text x="205" y="82" fill="#64748b" font-size="10" text-anchor="middle">Unconnected</text>

          <g transform="translate(270, 50)">
            <circle cx="50" cy="40" r="32" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="50" y="38" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Node 1</text>
            <text x="50" y="54" fill="#38bdf8" font-size="10" font-family="monospace" text-anchor="middle">ID: 1</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In ns-3, a <code>Node</code> represents a blank host computer or router. The <code>NodeContainer</code> is an ns-3 helper class acting as a typed vector of smart pointers (<code>Ptr&lt;Node&gt;</code>).</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "NodeContainer Allocation",
        tag: "INVARIANT",
        description: "Checks that exactly 2 nodes are allocated in the container.",
        expected: "nodes.Create(2) -> nodes.GetN() == 2"
      },
      {
        id: "tc2",
        title: "Node Identity Verification",
        tag: "LOGIC",
        description: "Verifies that Node 0 and Node 1 have IDs 0 and 1 respectively.",
        expected: "Node 0 ID: 0, Node 1 ID: 1"
      },
      {
        id: "tc3",
        title: "Simulation Lifecycle Cleanliness",
        tag: "LIFECYCLE",
        description: "Checks for proper Simulator::Destroy() call.",
        expected: "Simulator::Destroy() executed"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: What is a NodeContainer?",
        content: "Think of a NodeContainer as a rack inside a data center. Calling nodes.Create(2) rolls two brand-new physical server boxes into the rack."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/core-module.h\"</code> and <code>#include \"ns3/network-module.h\"</code>. Use <code>using namespace ns3;</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>NodeContainer nodes;
nodes.Create(2);
std::cout &lt;&lt; "Created " &lt;&lt; nodes.GetN() &lt;&lt; " nodes." &lt;&lt; std::endl;
Simulator::Destroy();</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    std::cout &lt;&lt; "Created " &lt;&lt; nodes.GetN() &lt;&lt; " nodes." &lt;&lt; std::endl;
    std::cout &lt;&lt; "Node 0 ID: " &lt;&lt; nodes.Get(0)->GetId() &lt;&lt; std::endl;
    std::cout &lt;&lt; "Node 1 ID: " &lt;&lt; nodes.Get(1)->GetId() &lt;&lt; std::endl;

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
// TYPE: Include the network module header below:

using namespace ns3;

int main (int argc, char *argv[])
{
  CommandLine cmd (__FILE__);
  cmd.Parse (argc, argv);
  
  // TYPE: 1. Declare a NodeContainer named 'nodes'
  
  // TYPE: 2. Call nodes.Create(2) to instantiate 2 nodes
  
  // TYPE: 3. Print node count with nodes.GetN()
  
  // TYPE: 4. Clean up with Simulator::Destroy()
  
  return 0;
}
`,
    topology: {
      type: "p2p-disconnected",
      nodes: [
        { id: 0, label: "Node 0", x: 80, y: 140, type: "host" },
        { id: 1, label: "Node 1", x: 260, y: 140, type: "host" }
      ],
      links: []
    }
  },

  // Challenge 02: Node Slicing & Containers
  {
    id: "ns3-02-node-slicing",
    number: "02",
    title: "Container Slicing & Merging",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 120,
    tags: ["NodeContainer::Add", "Ptr<Node>", "Slicing", "Topologies"],
    story: "In complex topologies (such as a router connecting two distinct local networks), a single node belongs to multiple groups. Instead of recreating nodes, you slice and assemble sub-containers using NodeContainer::Add().",
    description: `
      <h2>The Objective</h2>
      <p>Allocate a master pool of 4 nodes, then partition them into two separate subnet groups sharing Node 1 as a bridge router.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Create a master <code>NodeContainer allNodes;</code> and allocate <strong>4 nodes</strong>.</li>
        <li>Create a <code>NodeContainer net1;</code> and add Node 0 and Node 1 using <code>net1.Add(allNodes.Get(0)); net1.Add(allNodes.Get(1));</code>.</li>
        <li>Create a <code>NodeContainer net2;</code> and add Node 1, Node 2, and Node 3.</li>
        <li>Verify that <code>net1.GetN() == 2</code> and <code>net2.GetN() == 3</code>.</li>
      </ol>
    `,
    constraints: [
      "Master container allNodes must have exactly 4 nodes.",
      "Node 1 must be shared between net1 and net2.",
      "Must use container.Add() method."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <ellipse cx="140" cy="80" rx="90" ry="50" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" stroke-dasharray="3,3"/>
          <text x="90" y="45" fill="#38bdf8" font-size="10">net1 (2 nodes)</text>
          
          <ellipse cx="320" cy="80" rx="120" ry="50" fill="rgba(245, 158, 11, 0.08)" stroke="#f59e0b" stroke-dasharray="3,3"/>
          <text x="360" y="45" fill="#f59e0b" font-size="10">net2 (3 nodes)</text>

          <circle cx="90" cy="80" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="90" y="84" fill="#fff" font-size="9" text-anchor="middle">N0</text>

          <circle cx="200" cy="80" r="20" fill="#1e293b" stroke="#10b981" stroke-width="3"/>
          <text x="200" y="84" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">N1</text>

          <circle cx="280" cy="80" r="16" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <text x="280" y="84" fill="#fff" font-size="9" text-anchor="middle">N2</text>

          <circle cx="360" cy="80" r="16" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <text x="360" y="84" fill="#fff" font-size="9" text-anchor="middle">N3</text>
        </svg>
      `,
      explanation: `
        <p>In ns-3, nodes are C++ objects managed by <code>Ptr&lt;Node&gt;</code> reference counting. Adding a node to multiple containers does not duplicate the machine—it simply shares pointers to the exact same computational host.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Master Node Allocation",
        tag: "POOL",
        description: "Checks that allNodes has 4 nodes.",
        expected: "allNodes.GetN() == 4"
      },
      {
        id: "tc2",
        title: "Sub-Container Sizes",
        tag: "SLICING",
        description: "Validates net1 has 2 nodes and net2 has 3 nodes.",
        expected: "net1.GetN() == 2 && net2.GetN() == 3"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Pointer Sharing",
        content: "Node 1 is the shared gateway. It sits in both net1 and net2."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>container.Add(otherContainer.Get(index));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>NodeContainer allNodes;
allNodes.Create(4);

NodeContainer net1;
net1.Add(allNodes.Get(0));
net1.Add(allNodes.Get(1));

NodeContainer net2;
net2.Add(allNodes.Get(1));
net2.Add(allNodes.Get(2));
net2.Add(allNodes.Get(3));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer allNodes;
    allNodes.Create(4);

    NodeContainer net1;
    net1.Add(allNodes.Get(0));
    net1.Add(allNodes.Get(1));

    NodeContainer net2;
    net2.Add(allNodes.Get(1));
    net2.Add(allNodes.Get(2));
    net2.Add(allNodes.Get(3));

    std::cout &lt;&lt; "net1 size: " &lt;&lt; net1.GetN() &lt;&lt; ", net2 size: " &lt;&lt; net2.GetN() &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // TYPE: 1. Create allNodes and call Create(4)
  
  // TYPE: 2. Create net1 and Add Node 0 and Node 1
  
  // TYPE: 3. Create net2 and Add Node 1, Node 2, and Node 3
  
  // TYPE: 4. Clean up with Simulator::Destroy()
  
  return 0;
}
`,
    topology: {
      type: "slicing",
      nodes: [
        { id: 0, label: "Host 0", x: 60, y: 140, type: "host" },
        { id: 1, label: "Bridge (N1)", x: 160, y: 140, type: "server" },
        { id: 2, label: "Host 2", x: 260, y: 110, type: "host" },
        { id: 3, label: "Host 3", x: 260, y: 170, type: "host" }
      ],
      links: []
    }
  },

  // Challenge 03: Command Line Parameters
  {
    id: "ns3-03-cmd-line",
    number: "03",
    title: "Command-Line Parameter Parsing",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 150,
    tags: ["CommandLine", "cmd.AddValue", "CLI Arguments", "Simulation Config"],
    story: "Hardcoding numbers into C++ simulation scripts forces you to recompile every time you want to test 5 nodes instead of 2. Professional ns-3 researchers use CommandLine to pass arguments directly from bash.",
    description: `
      <h2>The Objective</h2>
      <p>Configure command-line parameter parsing so the number of simulated packets and packet size can be set dynamically via bash flags.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Declare variables: <code>uint32_t nPackets = 10;</code> and <code>uint32_t packetSize = 1024;</code>.</li>
        <li>Instantiate <code>CommandLine cmd(__FILE__);</code>.</li>
        <li>Type: <code>cmd.AddValue("nPackets", "Number of packets to transmit", nPackets);</code></li>
        <li>Type: <code>cmd.AddValue("packetSize", "Size of packet payload in bytes", packetSize);</code></li>
        <li>Parse arguments with <code>cmd.Parse(argc, argv);</code>.</li>
      </ol>
    `,
    constraints: [
      "Must register 'nPackets' and 'packetSize' with cmd.AddValue().",
      "Must call cmd.Parse(argc, argv)."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- Terminal Command -->
          <rect x="40" y="30" width="420" height="36" rx="6" fill="#0f172a" stroke="#334155"/>
          <text x="55" y="52" fill="#10b981" font-family="monospace" font-size="11">./ns3 run "scratch/sim --nPackets=50 --packetSize=512"</text>

          <!-- CommandLine Parser Box -->
          <rect x="150" y="90" width="200" height="45" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="112" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">CommandLine::Parse()</text>
          <text x="250" y="126" fill="#94a3b8" font-size="9" text-anchor="middle">Overrides default C++ variables</text>
        </svg>
      `,
      explanation: `
        <p><code>CommandLine::AddValue()</code> binds a local C++ variable to an external CLI argument. When <code>cmd.Parse()</code> runs, ns-3 automatically parses flags like <code>--nPackets=100</code> or <code>--PrintHelp</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "CommandLine Value Binding",
        tag: "CLI",
        description: "Checks that nPackets and packetSize are registered with cmd.AddValue.",
        expected: "cmd.AddValue(\"nPackets\", ...) && cmd.AddValue(\"packetSize\", ...)"
      },
      {
        id: "tc2",
        title: "Argument Parsing Invocation",
        tag: "PARSE",
        description: "Validates cmd.Parse(argc, argv) is called.",
        expected: "cmd.Parse(argc, argv)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: No Recompilation",
        content: "With CommandLine, you can test varying packet sizes directly from your shell without rebuilding C++ binaries."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>cmd.AddValue(\"paramName\", \"Help text\", variableRef);</code> followed by <code>cmd.Parse(argc, argv);</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>uint32_t nPackets = 10;
uint32_t packetSize = 1024;

CommandLine cmd(__FILE__);
cmd.AddValue("nPackets", "Number of packets", nPackets);
cmd.AddValue("packetSize", "Packet size", packetSize);
cmd.Parse(argc, argv);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    uint32_t nPackets = 10;
    uint32_t packetSize = 1024;

    CommandLine cmd(__FILE__);
    cmd.AddValue("nPackets", "Number of packets", nPackets);
    cmd.AddValue("packetSize", "Size of each packet in bytes", packetSize);
    cmd.Parse(argc, argv);

    std::cout &lt;&lt; "Simulating " &lt;&lt; nPackets &lt;&lt; " packets of size " &lt;&lt; packetSize &lt;&lt; " bytes." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  uint32_t nPackets = 10;
  uint32_t packetSize = 1024;
  
  CommandLine cmd (__FILE__);
  
  // TYPE: 1. Register nPackets using cmd.AddValue()
  
  // TYPE: 2. Register packetSize using cmd.AddValue()
  
  // TYPE: 3. Call cmd.Parse(argc, argv)
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "cli-config",
      nodes: [
        { id: 0, label: "CLI Node", x: 180, y: 140, type: "host" }
      ],
      links: []
    }
  },

  // Challenge 04: Logging & Debugging
  {
    id: "ns3-04-logging",
    number: "04",
    title: "Logging & Component Debugging",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 150,
    tags: ["NS_LOG", "LogComponentEnable", "LOG_LEVEL_INFO", "Debugging"],
    story: "In large network simulations with thousands of events, using raw std::cout causes chaos. ns-3 features a structured multi-level Logging Subsystem that lets you toggle debug traces per component at runtime.",
    description: `
      <h2>The Objective</h2>
      <p>Define a custom log component and activate verbose informational traces on client and server applications.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Define a log component macro at file scope: <code>NS_LOG_COMPONENT_DEFINE("TeslaLogLab");</code>.</li>
        <li>Inside <code>main()</code>, enable INFO logging for the echo client:
          <code>LogComponentEnable("UdpEchoClientApplication", LOG_LEVEL_INFO);</code>
        </li>
        <li>Enable INFO logging for the echo server:
          <code>LogComponentEnable("UdpEchoServerApplication", LOG_LEVEL_INFO);</code>
        </li>
        <li>Print a custom log: <code>NS_LOG_INFO("Logging initialized.");</code>.</li>
      </ol>
    `,
    constraints: [
      "Must define NS_LOG_COMPONENT_DEFINE at global scope.",
      "Must call LogComponentEnable with LOG_LEVEL_INFO."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- Log Levels Hierarchy -->
          <rect x="40" y="30" width="120" height="28" fill="#1e293b" stroke="#38bdf8" rx="4"/>
          <text x="100" y="48" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">LOG_LEVEL_ERROR</text>

          <rect x="40" y="65" width="120" height="28" fill="#1e293b" stroke="#f59e0b" rx="4"/>
          <text x="100" y="83" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">LOG_LEVEL_WARN</text>

          <rect x="40" y="100" width="120" height="28" fill="#1e293b" stroke="#10b981" rx="4"/>
          <text x="100" y="118" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">LOG_LEVEL_INFO</text>

          <!-- Component Filter -->
          <path d="M 180 80 L 260 80" stroke="#94a3b8" stroke-width="2" marker-end="url(#arrow)"/>
          
          <rect x="270" y="50" width="190" height="60" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="365" y="74" fill="#10b981" font-size="11" font-weight="bold" text-anchor="middle">LogComponentEnable()</text>
          <text x="365" y="92" fill="#94a3b8" font-size="9" text-anchor="middle">Filters messages by subsystem</text>
        </svg>
      `,
      explanation: `
        <p>ns-3 supports 7 progressive log levels: <code>ERROR</code>, <code>WARN</code>, <code>DEBUG</code>, <code>INFO</code>, <code>FUNCTION</code>, <code>LOGIC</code>, and <code>ALL</code>. <code>LOG_LEVEL_INFO</code> outputs packet send, receive, and acknowledgment events.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Log Component Definition",
        tag: "LOGGING",
        description: "Checks that NS_LOG_COMPONENT_DEFINE is declared.",
        expected: "NS_LOG_COMPONENT_DEFINE declared"
      },
      {
        id: "tc2",
        title: "LogComponentEnable Invocation",
        tag: "FILTER",
        description: "Validates LogComponentEnable called with LOG_LEVEL_INFO.",
        expected: "LogComponentEnable(\"UdpEchoClientApplication\", LOG_LEVEL_INFO)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Scoped Logging",
        content: "Never use printf or std::cout for protocol messages; use NS_LOG_INFO so users can silence them if needed."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Macro: <code>NS_LOG_COMPONENT_DEFINE(\"...\");</code> outside main(). Function: <code>LogComponentEnable(\"...\", LOG_LEVEL_INFO);</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>NS_LOG_COMPONENT_DEFINE("MyLab");

int main(int argc, char *argv[]) {
    LogComponentEnable("UdpEchoClientApplication", LOG_LEVEL_INFO);
    LogComponentEnable("UdpEchoServerApplication", LOG_LEVEL_INFO);
    NS_LOG_INFO("Initialized.");
    return 0;
}</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"

using namespace ns3;

NS_LOG_COMPONENT_DEFINE("TeslaLogLab");

int main(int argc, char *argv[]) {
    LogComponentEnable("UdpEchoClientApplication", LOG_LEVEL_INFO);
    LogComponentEnable("UdpEchoServerApplication", LOG_LEVEL_INFO);

    NS_LOG_INFO("Logging initialized successfully.");
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"

using namespace ns3;

// TYPE: 1. Define log component macro NS_LOG_COMPONENT_DEFINE("TeslaLogLab") here

int main (int argc, char *argv[])
{
  // TYPE: 2. Call LogComponentEnable for "UdpEchoClientApplication" with LOG_LEVEL_INFO
  
  // TYPE: 3. Call LogComponentEnable for "UdpEchoServerApplication" with LOG_LEVEL_INFO
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "logging",
      nodes: [
        { id: 0, label: "Logger", x: 180, y: 140, type: "host" }
      ],
      links: []
    }
  },

  // Challenge 05: The Digital Wire: PointToPointHelper
  {
    id: "ns3-05-p2p",
    number: "05",
    title: "The Digital Wire: PointToPointHelper",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 150,
    tags: ["PointToPointHelper", "NetDeviceContainer", "DataRate", "Delay"],
    story: "Two isolated computers cannot communicate without a physical transmission medium. In this challenge, you will string a point-to-point fiber optic cable between Node 0 and Node 1, configuring exact link transmission bandwidth and propagation delay.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a point-to-point channel between two nodes using <code>PointToPointHelper</code> and install the corresponding network interface devices.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create a <code>NodeContainer</code> with <strong>2 nodes</strong>.</li>
        <li>Instantiate a <code>PointToPointHelper</code> named <code>p2p</code>.</li>
        <li>Set the device attribute <code>"DataRate"</code> to <code>StringValue("5Mbps")</code>.</li>
        <li>Set the channel attribute <code>"Delay"</code> to <code>StringValue("2ms")</code>.</li>
        <li>Install the p2p helper onto your nodes into a <code>NetDeviceContainer devices</code>.</li>
        <li>Verify that <code>devices.GetN() == 2</code>.</li>
      </ol>
    `,
    constraints: [
      "DataRate must be exactly '5Mbps'.",
      "Delay must be exactly '2ms'.",
      "NetDeviceContainer must capture the 2 installed PointToPointNetDevice objects."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <g transform="translate(40, 50)">
            <circle cx="40" cy="40" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="40" y="44" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Node 0</text>
            <rect x="68" y="32" width="16" height="16" fill="#10b981" rx="3"/>
            <text x="76" y="44" fill="#fff" font-size="9" text-anchor="middle">NIC</text>
          </g>

          <line x1="124" y1="90" x2="296" y2="90" stroke="#10b981" stroke-width="4"/>
          <rect x="170" y="65" width="80" height="20" fill="#0f172a" stroke="#334155" rx="4"/>
          <text x="210" y="79" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">5Mbps, 2ms</text>

          <g transform="translate(280, 50)">
            <rect x="16" y="32" width="16" height="16" fill="#10b981" rx="3"/>
            <text x="24" y="44" fill="#fff" font-size="9" text-anchor="middle">NIC</text>
            <circle cx="60" cy="40" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="60" y="44" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Node 1</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In ns-3, communication requires two paired abstractions: a <strong>NetDevice</strong> (the network interface card) and a <strong>Channel</strong> (the physical wire/medium).</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Device Container Installation",
        tag: "TOPOLOGY",
        description: "Asserts devices.GetN() equals 2.",
        expected: "devices.GetN() == 2"
      },
      {
        id: "tc2",
        title: "DataRate & Delay Parameters",
        tag: "PHYSICAL",
        description: "Validates DataRate is 5Mbps and Delay is 2ms.",
        expected: "DataRate: 5Mbps, Delay: 2ms"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Helper Pattern",
        content: "PointToPointHelper configures the template attributes, and .Install() manufactures the devices."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/point-to-point-module.h\"</code>. Use <code>p2p.SetDeviceAttribute(\"DataRate\", StringValue(\"5Mbps\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>PointToPointHelper p2p;
p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
p2p.SetChannelAttribute("Delay", StringValue("2ms"));
NetDeviceContainer devices = p2p.Install(nodes);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));

    NetDeviceContainer devices = p2p.Install(nodes);

    std::cout &lt;&lt; "Installed " &lt;&lt; devices.GetN() &lt;&lt; " P2P devices." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  // TYPE: 1. Instantiate PointToPointHelper p2p
  
  // TYPE: 2. Set "DataRate" to StringValue("5Mbps")
  
  // TYPE: 3. Set "Delay" to StringValue("2ms")
  
  // TYPE: 4. Install onto nodes into NetDeviceContainer devices
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "Node 0", x: 80, y: 140, type: "host" },
        { id: 1, label: "Node 1", x: 260, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "5Mbps, 2ms", color: "#10b981" }
      ]
    }
  },

  // Challenge 06: NetDevice & MTU Inspection
  {
    id: "ns3-06-netdevice-info",
    number: "06",
    title: "NetDevice & MTU Inspection",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 180,
    tags: ["NetDevice", "MTU", "MacAddress", "Hardware Properties"],
    story: "Network cards enforce hardware-level constraints such as the Maximum Transmission Unit (MTU)—the largest packet payload the hardware can carry without fragmentation. In this challenge, you will inspect NetDevice hardware attributes.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a PointToPoint link, set a custom MTU of <strong>1400 bytes</strong>, and query the device properties.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Create 2 nodes and instantiate <code>PointToPointHelper p2p;</code>.</li>
        <li>Set device attribute <code>"Mtu"</code> to <code>UintegerValue(1400)</code>.</li>
        <li>Install devices: <code>NetDeviceContainer devices = p2p.Install(nodes);</code>.</li>
        <li>Query the device MTU with <code>devices.Get(0)->GetMtu()</code>.</li>
        <li>Verify that <code>devices.Get(0)->GetMtu() == 1400</code>.</li>
      </ol>
    `,
    constraints: [
      "Must configure Mtu to 1400 bytes.",
      "Must call devices.Get(0)->GetMtu()."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- NIC representation -->
          <rect x="120" y="40" width="260" height="80" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="65" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">PointToPointNetDevice</text>
          <text x="250" y="85" fill="#10b981" font-family="monospace" font-size="10" text-anchor="middle">MTU: 1400 Bytes</text>
          <text x="250" y="102" fill="#94a3b8" font-family="monospace" font-size="9" text-anchor="middle">MAC: 00:00:00:00:00:01</text>
        </svg>
      `,
      explanation: `
        <p>The standard Ethernet MTU is 1500 bytes. When tunneling (such as GRE or IPsec), MTU is reduced to avoid packet fragmentation. In ns-3, <code>NetDevice::GetMtu()</code> returns the maximum transmission payload.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Custom MTU Configuration",
        tag: "HARDWARE",
        description: "Validates that NetDevice MTU is set to 1400 bytes.",
        expected: "devices.Get(0)->GetMtu() == 1400"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: MTU",
        content: "MTU stands for Maximum Transmission Unit. It limits frame size at Layer 2."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>p2p.SetDeviceAttribute(\"Mtu\", UintegerValue(1400));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>PointToPointHelper p2p;
p2p.SetDeviceAttribute("Mtu", UintegerValue(1400));
NetDeviceContainer devices = p2p.Install(nodes);
uint16_t mtu = devices.Get(0)->GetMtu();</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("Mtu", UintegerValue(1400));
    NetDeviceContainer devices = p2p.Install(nodes);

    std::cout &lt;&lt; "Device 0 MTU: " &lt;&lt; devices.Get(0)->GetMtu() &lt;&lt; " bytes." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  // TYPE: 1. Set "Mtu" attribute to UintegerValue(1400)
  
  // TYPE: 2. Install p2p onto nodes into NetDeviceContainer devices
  
  // TYPE: 3. Verify devices.Get(0)->GetMtu()
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "NIC MTU 1400", x: 80, y: 140, type: "host" },
        { id: 1, label: "Node 1", x: 260, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "MTU: 1400B", color: "#38bdf8" }
      ]
    }
  },

  // Challenge 07: Digital Identity: InternetStack & IPv4
  {
    id: "ns3-07-ipstack",
    number: "07",
    title: "Digital Identity: InternetStack & IPv4",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 200,
    tags: ["InternetStackHelper", "Ipv4AddressHelper", "Subnet", "Routing"],
    story: "Having a physical wire is not enough: nodes need network-layer protocol stacks (IP, ARP, ICMP, UDP, TCP) and unique IP addresses to route packets.",
    description: `
      <h2>The Objective</h2>
      <p>Install the TCP/IP network stack on your nodes and assign an IPv4 subnet using <code>Ipv4AddressHelper</code>.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Create 2 nodes and connect them with a PointToPoint link (5Mbps, 2ms).</li>
        <li>Instantiate <code>InternetStackHelper stack;</code> and install it across <code>nodes</code>.</li>
        <li>Instantiate <code>Ipv4AddressHelper address;</code>.</li>
        <li>Set the subnet base to <code>"10.1.1.0"</code> with netmask <code>"255.255.255.0"</code>.</li>
        <li>Assign addresses to <code>devices</code> into an <code>Ipv4InterfaceContainer interfaces;</code>.</li>
        <li>Print the assigned IP address of interface 0 and interface 1.</li>
      </ol>
    `,
    constraints: [
      "Subnet base must be '10.1.1.0'.",
      "Subnet mask must be '255.255.255.0'.",
      "Node 0 must receive 10.1.1.1 and Node 1 must receive 10.1.1.2."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <g transform="translate(40, 40)">
            <circle cx="40" cy="40" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="40" y="38" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Node 0</text>
            <text x="40" y="52" fill="#38bdf8" font-size="9" font-family="monospace" text-anchor="middle">10.1.1.1</text>
          </g>

          <line x1="108" y1="80" x2="280" y2="80" stroke="#10b981" stroke-width="3"/>
          <text x="194" y="72" fill="#a855f7" font-size="10" font-weight="bold" text-anchor="middle">Subnet: 10.1.1.0/24</text>

          <g transform="translate(280, 40)">
            <circle cx="40" cy="40" r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="40" y="38" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Node 1</text>
            <text x="40" y="52" fill="#38bdf8" font-size="9" font-family="monospace" text-anchor="middle">10.1.1.2</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In ns-3, calling <code>stack.Install(nodes)</code> aggregates an <code>Ipv4</code>, <code>ArpL3Protocol</code>, <code>Udp</code>, and <code>TcpL4Protocol</code> object onto each node via the ns-3 Object Aggregation system.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Internet Stack Aggregation",
        tag: "NETWORK",
        description: "Asserts Ipv4 L3 protocol is aggregated onto both nodes.",
        expected: "stack.Install(nodes); -> node->GetObject<Ipv4>() != nullptr"
      },
      {
        id: "tc2",
        title: "IPv4 Addressing Verification",
        tag: "IP",
        description: "Validates Node 0 is 10.1.1.1 and Node 1 is 10.1.1.2.",
        expected: "interfaces.GetAddress(0) == 10.1.1.1, interfaces.GetAddress(1) == 10.1.1.2"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Object Aggregation",
        content: "Nodes in ns-3 don't inherit from IP host classes. Instead, protocol objects are dynamically aggregated into the node at runtime."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/internet-module.h\"</code>. Call <code>address.SetBase(\"10.1.1.0\", \"255.255.255.0\");</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>InternetStackHelper stack;
stack.Install(nodes);

Ipv4AddressHelper address;
address.SetBase("10.1.1.0", "255.255.255.0");
Ipv4InterfaceContainer interfaces = address.Assign(devices);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer devices = p2p.Install(nodes);

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    Ipv4InterfaceContainer interfaces = address.Assign(devices);

    std::cout &lt;&lt; "Node 0 IP: " &lt;&lt; interfaces.GetAddress(0) &lt;&lt; std::endl;
    std::cout &lt;&lt; "Node 1 IP: " &lt;&lt; interfaces.GetAddress(1) &lt;&lt; std::endl;

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  p2p.SetDeviceAttribute ("DataRate", StringValue ("5Mbps"));
  p2p.SetChannelAttribute ("Delay", StringValue ("2ms"));
  NetDeviceContainer devices = p2p.Install (nodes);
  
  // TYPE: 1. Install InternetStackHelper onto nodes
  
  // TYPE: 2. Configure Ipv4AddressHelper with base "10.1.1.0" and mask "255.255.255.0"
  
  // TYPE: 3. Assign IP addresses to devices into Ipv4InterfaceContainer interfaces
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p-ip",
      nodes: [
        { id: 0, label: "Node 0", ip: "10.1.1.1", x: 80, y: 140, type: "host" },
        { id: 1, label: "Node 1", ip: "10.1.1.2", x: 260, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "10.1.1.0/24 (5Mbps, 2ms)", color: "#10b981" }
      ]
    }
  },

  // Challenge 08: Hello World Echo: UdpEcho Applications
  {
    id: "ns3-08-udpecho",
    number: "08",
    title: "Hello World Echo: UdpEcho Applications",
    track: "Track 1: Foundations",
    difficulty: "medium",
    points: 250,
    tags: ["Applications", "UdpEchoServer", "UdpEchoClient", "Simulator::Run"],
    story: "Topologies and IP addresses are just infrastructure. Network traffic is generated by applications! In this milestone challenge, you will launch an echo server on Node 1, fire UDP packets from Node 0, and observe discrete-event packet delivery in action.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a complete client-server packet exchange using <code>UdpEchoServerHelper</code> and <code>UdpEchoClientHelper</code>, and execute the discrete-event simulator.</p>
      
      <h2>Tasks to Type:</h2>
      <ol>
        <li>Install a <code>UdpEchoServerHelper</code> on port <strong>9</strong> on Node 1 (start 1.0s, stop 10.0s).</li>
        <li>Install a <code>UdpEchoClientHelper</code> on Node 0 targeting Node 1's IP (<code>10.1.1.2</code>) and port 9.</li>
        <li>Configure client attributes:
          <ul>
            <li><code>"MaxPackets"</code> = <code>UintegerValue(3)</code></li>
            <li><code>"Interval"</code> = <code>TimeValue(Seconds(1.0))</code></li>
            <li><code>"PacketSize"</code> = <code>UintegerValue(1024)</code></li>
          </ul>
        </li>
        <li>Start client application at <code>Seconds(2.0)</code> and stop at <code>Seconds(10.0)</code>.</li>
        <li>Execute <code>Simulator::Run()</code> and clean up with <code>Simulator::Destroy()</code>.</li>
      </ol>
    `,
    constraints: [
      "Server must listen on Port 9.",
      "Client MaxPackets must be 3, Interval 1.0s, PacketSize 1024 bytes.",
      "Client start time must be 2.0s (after server starts at 1.0s)."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <g transform="translate(40, 30)">
            <circle cx="40" cy="50" r="30" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="40" y="46" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Client (N0)</text>
            <text x="40" y="60" fill="#38bdf8" font-size="9" text-anchor="middle">10.1.1.1</text>
            <rect x="15" y="-10" width="50" height="18" fill="#0284c7" rx="3"/>
            <text x="40" y="2" fill="#fff" font-size="8" text-anchor="middle">UdpClient</text>
          </g>

          <line x1="120" y1="80" x2="280" y2="80" stroke="#10b981" stroke-width="3"/>
          <g transform="translate(180, 58)">
            <polygon points="0,0 16,6 0,12" fill="#f43f5e"/>
            <text x="8" y="-4" fill="#f43f5e" font-size="9" font-weight="bold" text-anchor="middle">UDP 1024B</text>
          </g>

          <g transform="translate(280, 30)">
            <circle cx="40" cy="50" r="30" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="40" y="46" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Server (N1)</text>
            <text x="40" y="60" fill="#38bdf8" font-size="9" text-anchor="middle">10.1.1.2:9</text>
            <rect x="15" y="-10" width="50" height="18" fill="#10b981" rx="3"/>
            <text x="40" y="2" fill="#fff" font-size="8" text-anchor="middle">UdpServer</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In ns-3, applications derive from the <code>Application</code> base class. They schedule start and stop events in the simulator's event calendar using <code>Simulator::Schedule()</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Echo Server Configuration",
        tag: "APP",
        description: "Checks server listening on port 9, starts at 1.0s, stops at 10.0s.",
        expected: "Server Port: 9, Start: 1.0s, Stop: 10.0s"
      },
      {
        id: "tc2",
        title: "Echo Client Packet Invariants",
        tag: "TRAFFIC",
        description: "Validates MaxPackets == 3, Interval == 1.0s, PacketSize == 1024.",
        expected: "Client PacketSize: 1024, MaxPackets: 3"
      },
      {
        id: "tc3",
        title: "Packet Delivery Execution",
        tag: "RUN",
        description: "Simulates 3 sent packets and 3 received echo responses.",
        expected: "3 Packets Sent, 3 Packets Echoed Back"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Simulator Scheduling",
        content: "Without Simulator::Run(), no packets will ever move! ns-3 is an event-driven simulator."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/applications-module.h\"</code>. Use <code>UdpEchoServerHelper echoServer(9);</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>UdpEchoServerHelper echoServer(9);
ApplicationContainer serverApps = echoServer.Install(nodes.Get(1));
serverApps.Start(Seconds(1.0));
serverApps.Stop(Seconds(10.0));

UdpEchoClientHelper echoClient(interfaces.GetAddress(1), 9);
echoClient.SetAttribute("MaxPackets", UintegerValue(3));
echoClient.SetAttribute("Interval", TimeValue(Seconds(1.0)));
echoClient.SetAttribute("PacketSize", UintegerValue(1024));
ApplicationContainer clientApps = echoClient.Install(nodes.Get(0));
clientApps.Start(Seconds(2.0));
clientApps.Stop(Seconds(10.0));

Simulator::Run();
Simulator::Destroy();</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer devices = p2p.Install(nodes);

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    Ipv4InterfaceContainer interfaces = address.Assign(devices);

    UdpEchoServerHelper echoServer(9);
    ApplicationContainer serverApps = echoServer.Install(nodes.Get(1));
    serverApps.Start(Seconds(1.0));
    serverApps.Stop(Seconds(10.0));

    UdpEchoClientHelper echoClient(interfaces.GetAddress(1), 9);
    echoClient.SetAttribute("MaxPackets", UintegerValue(3));
    echoClient.SetAttribute("Interval", TimeValue(Seconds(1.0)));
    echoClient.SetAttribute("PacketSize", UintegerValue(1024));

    ApplicationContainer clientApps = echoClient.Install(nodes.Get(0));
    clientApps.Start(Seconds(2.0));
    clientApps.Stop(Seconds(10.0));

    Simulator::Run();
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  p2p.SetDeviceAttribute ("DataRate", StringValue ("5Mbps"));
  p2p.SetChannelAttribute ("Delay", StringValue ("2ms"));
  NetDeviceContainer devices = p2p.Install (nodes);
  
  InternetStackHelper stack;
  stack.Install (nodes);
  
  Ipv4AddressHelper address;
  address.SetBase ("10.1.1.0", "255.255.255.0");
  Ipv4InterfaceContainer interfaces = address.Assign (devices);
  
  // TYPE: 1. Setup UdpEchoServer on port 9 on Node 1 (start 1.0s, stop 10.0s)
  
  // TYPE: 2. Configure UdpEchoClient targeting Node 1's IP with:
  //         MaxPackets = 3, Interval = 1.0s, PacketSize = 1024 bytes
  
  // TYPE: 3. Install client on Node 0 (start 2.0s, stop 10.0s)
  
  // TYPE: 4. Execute Simulator::Run() and Simulator::Destroy()
  
  return 0;
}
`,
    topology: {
      type: "p2p-app",
      nodes: [
        { id: 0, label: "Client (N0)", ip: "10.1.1.1", x: 80, y: 140, type: "client" },
        { id: 1, label: "Server (N1)", ip: "10.1.1.2", x: 260, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "UDP Echo (Port 9)", color: "#10b981", active: true }
      ]
    }
  },
  {
    id: "ns3-30-event-schedule",
    number: "09",
    title: "Discrete-Event Scheduling: Simulator::Schedule",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 110,
    tags: ["Simulator::Schedule", "Discrete-Event", "Seconds", "Callbacks"],
    story: "ns-3 is a discrete-event simulator: time does not tick millisecond by millisecond—it jumps directly from one scheduled event to the next. Learning Simulator::Schedule() lets you trigger any C++ function at an exact future timestamp.",
    description: `
      <h2>The Objective</h2>
      <p>Schedule two custom C++ event callbacks using <code>Simulator::Schedule()</code> so they execute at <strong>1.0s</strong> and <strong>2.5s</strong> in virtual simulation time.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Define a helper function <code>void PrintEvent (std::string msg)</code> that logs the message and current time using <code>Simulator::Now().GetSeconds()</code>.</li>
        <li>Schedule <code>PrintEvent</code> at <code>Seconds (1.0)</code> and <code>Seconds (2.5)</code> using <code>Simulator::Schedule()</code>.</li>
        <li>Run the event loop with <code>Simulator::Run()</code> and tear down cleanly with <code>Simulator::Destroy()</code>.</li>
      </ul>
    `,
    constraints: [
      "Must invoke Simulator::Schedule() at least twice",
      "Must use Seconds() time units",
      "Must call Simulator::Run() and Simulator::Destroy()"
    ],
    concept: {
      diagram: `
[t = 0.0s] Simulator::Run() starts
    │
    ├──► Jumps directly to [t = 1.0s] -> PrintEvent("Link Up")
    │
    └──► Jumps directly to [t = 2.5s] -> PrintEvent("Packet Sent")
    │
[Queue Empty] Simulator::Destroy() cleans up`,
      explanation: "Because ns-3 skips idle time between events, simulating 10 minutes of quiet network takes less than 1 millisecond of real CPU time!"
    },
    testCases: [
      { title: "Event Scheduling Calls", tag: "Core", description: "Verifies Simulator::Schedule() is invoked with Seconds() timestamps." },
      { title: "Simulation Clock Inspection", tag: "Time", description: "Verifies Simulator::Now() is queried inside the callback." },
      { title: "Event Loop Execution", tag: "Lifecycle", description: "Verifies Simulator::Run() and Simulator::Destroy()." }
    ],
    hints: [
      { tier: 1, title: "Syntax for Simulator::Schedule", content: "Pass the delay, function pointer, and arguments: <code>Simulator::Schedule (Seconds (1.0), &PrintEvent, \"Link Up\");</code>" },
      { tier: 2, title: "Reading Current Virtual Time", content: "Inside your callback, call <code>Simulator::Now ().GetSeconds ()</code> to read the exact simulation timestamp." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include <iostream>

using namespace ns3;

void PrintEvent (std::string msg)
{
  // TYPE: Print current time using Simulator::Now().GetSeconds() and msg
  std::cout << "[" << Simulator::Now ().GetSeconds () << "s] " << msg << std::endl;
}

int main (int argc, char *argv[])
{
  // TYPE: 1. Schedule PrintEvent at Seconds(1.0) with message "Link Up"

  // TYPE: 2. Schedule PrintEvent at Seconds(2.5) with message "Packet Sent"

  // TYPE: 3. Execute Simulator::Run() and Simulator::Destroy()

  return 0;
}
`,
    topology: {
      type: "nodes-only",
      nodes: [
        { id: 0, label: "Event @ 1.0s", x: 95, y: 140, type: "host" },
        { id: 1, label: "Event @ 2.5s", x: 245, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "Event Queue", color: "#38bdf8" }
      ]
    }
  },
  {
    id: "ns3-31-smart-pointers",
    number: "10",
    title: "Memory Safety: Ptr<T> & CreateObject<T>",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 120,
    tags: ["Ptr", "CreateObject", "Smart Pointers", "Memory"],
    story: "In ns-3 C++, you almost never use raw 'new' or 'delete'. Instead, ns-3 uses reference-counted smart pointers (Ptr<T>) and an Object Factory (CreateObject<T>()) to prevent memory leaks across thousands of simulated nodes and packets.",
    description: `
      <h2>The Objective</h2>
      <p>Manually instantiate two ns-3 <code>Node</code> objects using <code>CreateObject&lt;Node&gt;()</code>, store them in <code>Ptr&lt;Node&gt;</code> smart pointers, and add them into a <code>NodeContainer</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create <code>Ptr&lt;Node&gt; n0 = CreateObject&lt;Node&gt; ();</code> and <code>Ptr&lt;Node&gt; n1 = CreateObject&lt;Node&gt; ();</code>.</li>
        <li>Declare a <code>NodeContainer</code> and attach both smart pointers using <code>.Add (n0)</code> and <code>.Add (n1)</code>.</li>
        <li>Verify clean teardown with <code>Simulator::Destroy()</code>.</li>
      </ul>
    `,
    constraints: [
      "Must use Ptr<Node> smart pointer type",
      "Must use CreateObject<Node>() factory",
      "Must add both Ptr<Node> objects to a NodeContainer"
    ],
    concept: {
      diagram: `
CreateObject<Node>() ──► Allocates Node on Heap (RefCount = 1)
         │
         ▼
   Ptr<Node> n0 ───────► Passed into NodeContainer::Add(n0) (RefCount = 2)
         │
   Scope ends ─────────► RefCount drops to 0 -> Auto-freed safely!`,
      explanation: "Ptr<T> works like std::shared_ptr tailored for ns-3's ns3::Object base class, enabling runtime aggregation (GetObject<Ipv4>()) and automatic cleanup."
    },
    testCases: [
      { title: "Ptr<Node> Smart Pointer Declaration", tag: "Memory", description: "Verifies Ptr<Node> is declared." },
      { title: "CreateObject<Node>() Factory Call", tag: "Object", description: "Verifies CreateObject<Node>() is invoked." },
      { title: "Container Registration", tag: "Topology", description: "Verifies nodes are added to NodeContainer via Add()." }
    ],
    hints: [
      { tier: 1, title: "Instantiating with CreateObject", content: "Write: <code>Ptr&lt;Node&gt; n0 = CreateObject&lt;Node&gt; ();</code>" },
      { tier: 2, title: "Adding to NodeContainer", content: "Create <code>NodeContainer nodes;</code> then call <code>nodes.Add (n0); nodes.Add (n1);</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // TYPE: 1. Create Ptr<Node> n0 using CreateObject<Node>()

  // TYPE: 2. Create Ptr<Node> n1 using CreateObject<Node>()

  // TYPE: 3. Create a NodeContainer and Add(n0) and Add(n1)

  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "nodes-only",
      nodes: [
        { id: 0, label: "Ptr<Node> n0", x: 100, y: 140, type: "host" },
        { id: 1, label: "Ptr<Node> n1", x: 240, y: 140, type: "host" }
      ],
      links: []
    }
  },
  {
    id: "ns3-32-sim-stop",
    number: "11",
    title: "Controlling Time: Simulator::Stop()",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 130,
    tags: ["Simulator::Stop", "Time", "Seconds", "Lifecycle"],
    story: "Many networking protocols (like routing beacons, ARP caches, or Wi-Fi AP beacons) generate periodic events forever. Without an explicit stop time, Simulator::Run() would run indefinitely!",
    description: `
      <h2>The Objective</h2>
      <p>Configure a bounded simulation horizon of <strong>10.0 seconds</strong> using <code>Simulator::Stop()</code> before calling <code>Simulator::Run()</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create a <code>NodeContainer</code> with 2 nodes.</li>
        <li>Set a hard stop time of <code>Seconds (10.0)</code> using <code>Simulator::Stop (Seconds (10.0));</code>.</li>
        <li>Execute <code>Simulator::Run ()</code> and <code>Simulator::Destroy ()</code> in the proper order (Stop → Run → Destroy).</li>
      </ul>
    `,
    constraints: [
      "Simulator::Stop(Seconds(10.0)) must be called BEFORE Simulator::Run()",
      "Must call Simulator::Run() and Simulator::Destroy()"
    ],
    concept: {
      diagram: `
Simulator::Stop (Seconds (10.0));   // 1. Register stop event at t=10s
Simulator::Run ();                  // 2. Process events until t=10s
Simulator::Destroy ();              // 3. Free all simulation memory`,
      explanation: "Always place Simulator::Stop() BEFORE Simulator::Run(). Calling Stop() after Run() has no effect because Run() blocks until the simulation finishes."
    },
    testCases: [
      { title: "Bounded Stop Time", tag: "Time", description: "Verifies Simulator::Stop(Seconds(10.0)) is configured." },
      { title: "Correct Lifecycle Ordering", tag: "Lifecycle", description: "Verifies Stop() appears before Run() and Destroy()." }
    ],
    hints: [
      { tier: 1, title: "Where to call Simulator::Stop", content: "Call <code>Simulator::Stop (Seconds (10.0));</code> right before <code>Simulator::Run ();</code>." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);

  // TYPE: 1. Set simulation stop time to Seconds(10.0) using Simulator::Stop()

  // TYPE: 2. Call Simulator::Run()

  // TYPE: 3. Call Simulator::Destroy()

  return 0;
}
`,
    topology: {
      type: "nodes-only",
      nodes: [
        { id: 0, label: "Start: 0.0s", x: 85, y: 140, type: "client" },
        { id: 1, label: "Stop: 10.0s", x: 255, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "Bounded 10s Clock", color: "#f59e0b" }
      ]
    }
  },
  {
    id: "ns3-33-netanim-basics",
    number: "12",
    title: "Visual Debugging: First NetAnim Trace",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 150,
    tags: ["NetAnim", "AnimationInterface", "Visualization", "XML"],
    story: "Seeing packets move visually makes debugging topologies 10x faster. ns-3's AnimationInterface exports an XML trace file that you can open in NetAnim to watch nodes, colors, and live packet flows.",
    description: `
      <h2>The Objective</h2>
      <p>Attach <code>AnimationInterface</code> to a 2-node Point-to-Point topology, position both nodes at fixed 2D coordinates, assign custom RGB colors, and enable packet metadata.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Include <code>"ns3/netanim-module.h"</code>.</li>
        <li>Instantiate <code>AnimationInterface anim ("first-anim.xml");</code>.</li>
        <li>Position Node 0 at <code>(10.0, 20.0)</code> and Node 1 at <code>(50.0, 20.0)</code> via <code>anim.SetConstantPosition()</code>.</li>
        <li>Set a node color using <code>anim.UpdateNodeColor()</code> and enable <code>anim.EnablePacketMetadata (true)</code>.</li>
      </ul>
    `,
    constraints: [
      "Must include ns3/netanim-module.h",
      "Must instantiate AnimationInterface with an .xml filename",
      "Must call SetConstantPosition() and EnablePacketMetadata(true)"
    ],
    concept: {
      diagram: `
AnimationInterface anim ("first-anim.xml");
  ├── anim.SetConstantPosition (nodes.Get(0), 10.0, 20.0);
  ├── anim.SetConstantPosition (nodes.Get(1), 50.0, 20.0);
  ├── anim.UpdateNodeColor (nodes.Get(0), 0, 128, 255);
  └── anim.EnablePacketMetadata (true);`,
      explanation: "AnimationInterface must be created AFTER installing network devices and IP stacks, and BEFORE calling Simulator::Run()."
    },
    testCases: [
      { title: "NetAnim Module & XML Output", tag: "NetAnim", description: "Verifies netanim-module.h and AnimationInterface XML trace." },
      { title: "Node Coordinates & Metadata", tag: "Visual", description: "Verifies SetConstantPosition() and EnablePacketMetadata(true)." }
    ],
    hints: [
      { tier: 1, title: "Creating AnimationInterface", content: "<code>AnimationInterface anim (\"first-anim.xml\");</code>" },
      { tier: 2, title: "Positioning & Coloring", content: "<code>anim.SetConstantPosition (nodes.Get (0), 10.0, 20.0);</code> and <code>anim.UpdateNodeColor (nodes.Get (0), 0, 200, 255);</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
// TYPE: Include ns3/netanim-module.h below:

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);

  PointToPointHelper p2p;
  p2p.SetDeviceAttribute ("DataRate", StringValue ("5Mbps"));
  p2p.SetChannelAttribute ("Delay", StringValue ("2ms"));
  p2p.Install (nodes);

  // TYPE: 1. Create AnimationInterface anim ("first-anim.xml")

  // TYPE: 2. Call anim.SetConstantPosition() for nodes.Get(0) and nodes.Get(1)

  // TYPE: 3. Call anim.UpdateNodeColor() and anim.EnablePacketMetadata(true)

  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "N0 (10, 20)", x: 80, y: 140, type: "client" },
        { id: 1, label: "N1 (50, 20)", x: 260, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "NetAnim XML", color: "#a855f7", active: true }
      ]
    }
  },

  // =========================================================================
  // TRACK 2: LOCAL AREA NETWORKS & BRIDGING
  // =========================================================================
  {
    id: "ns3-09-csma-bus",
    number: "09",
    title: "The Shared Bus: CSMA Local Area Network",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 300,
    tags: ["CsmaHelper", "Broadcast", "Shared Bus", "LAN"],
    story: "In enterprise and campus networks, multiple computers share a common local broadcast bus rather than having dedicated point-to-point wires between every pair. In ns-3, this is modeled by CSMA (Carrier Sense Multiple Access).",
    description: `
      <h2>The Objective</h2>
      <p>Construct a 4-node CSMA Local Area Network using <code>CsmaHelper</code> and assign a Class C private IP subnet.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create a <code>NodeContainer</code> containing <strong>4 nodes</strong>.</li>
        <li>Instantiate a <code>CsmaHelper csma;</code>.</li>
        <li>Configure CSMA channel attributes:
          <ul>
            <li><code>"DataRate"</code> = <code>StringValue("100Mbps")</code></li>
            <li><code>"Delay"</code> = <code>TimeValue(NanoSeconds(6560))</code></li>
          </ul>
        </li>
        <li>Install CSMA devices onto all 4 nodes into <code>NetDeviceContainer csmaDevices;</code>.</li>
        <li>Install the Internet stack on all nodes.</li>
        <li>Assign IPv4 addresses using base <code>"192.168.1.0"</code>, netmask <code>"255.255.255.0"</code>.</li>
      </ol>
    `,
    constraints: [
      "Must create exactly 4 nodes.",
      "CSMA DataRate must be '100Mbps' and Delay must be 6560ns.",
      "IP subnet must be '192.168.1.0/24'."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <line x1="40" y1="90" x2="440" y2="90" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
          <text x="240" y="115" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">CSMA Shared Bus (100 Mbps, 6560 ns)</text>

          <circle cx="80" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="44" fill="#fff" font-size="10" text-anchor="middle">N0</text>

          <circle cx="180" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="180" y="44" fill="#fff" font-size="10" text-anchor="middle">N1</text>

          <circle cx="280" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="280" y="44" fill="#fff" font-size="10" text-anchor="middle">N2</text>

          <circle cx="380" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="380" y="44" fill="#fff" font-size="10" text-anchor="middle">N3</text>
        </svg>
      `,
      explanation: `
        <p>A <code>CsmaChannel</code> supports multi-drop attachments. All nodes attached to the channel hear every transmission unless filtered by destination MAC address.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Multi-Node CSMA Bus Size",
        tag: "TOPOLOGY",
        description: "Asserts 4 nodes are attached to the CSMA bus.",
        expected: "csmaNodes.Create(4) -> csmaDevices.GetN() == 4"
      },
      {
        id: "tc2",
        title: "Subnet Range Verification",
        tag: "IP",
        description: "Checks 192.168.1.1 through 192.168.1.4 are assigned.",
        expected: "192.168.1.1 - 192.168.1.4"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: CSMA vs P2P",
        content: "A CsmaHelper is configured similarly to PointToPointHelper, but allows any number of nodes to attach to the same channel."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/csma-module.h\"</code>. Use <code>csma.SetChannelAttribute(\"DataRate\", StringValue(\"100Mbps\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>CsmaHelper csma;
csma.SetChannelAttribute("DataRate", StringValue("100Mbps"));
csma.SetChannelAttribute("Delay", TimeValue(NanoSeconds(6560)));
NetDeviceContainer csmaDevices = csma.Install(nodes);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer csmaNodes;
    csmaNodes.Create(4);

    CsmaHelper csma;
    csma.SetChannelAttribute("DataRate", StringValue("100Mbps"));
    csma.SetChannelAttribute("Delay", TimeValue(NanoSeconds(6560)));
    NetDeviceContainer csmaDevices = csma.Install(csmaNodes);

    InternetStackHelper stack;
    stack.Install(csmaNodes);

    Ipv4AddressHelper address;
    address.SetBase("192.168.1.0", "255.255.255.0");
    address.Assign(csmaDevices);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // 1. Create a NodeContainer with 4 nodes
  
  // 2. Configure CsmaHelper with "DataRate" 100Mbps and "Delay" 6560ns
  
  // 3. Install onto nodes, add InternetStack, and assign 192.168.1.0/24
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "csma",
      nodes: [
        { id: 0, label: "Node 0", ip: "192.168.1.1", x: 60, y: 120, type: "host" },
        { id: 1, label: "Node 1", ip: "192.168.1.2", x: 130, y: 120, type: "host" },
        { id: 2, label: "Node 2", ip: "192.168.1.3", x: 200, y: 120, type: "host" },
        { id: 3, label: "Node 3", ip: "192.168.1.4", x: 270, y: 120, type: "host" }
      ],
      links: [
        { from: 0, to: 3, type: "csma", label: "CSMA Bus (100Mbps)", color: "#f59e0b" }
      ]
    }
  },

  // Challenge 10: CSMA Broadcast Ping
  {
    id: "ns3-10-v4ping",
    number: "10",
    title: "CSMA Broadcast Ping with V4Ping",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 320,
    tags: ["V4PingHelper", "ICMP", "Ping", "Broadcast"],
    story: "In network troubleshooting, the ping utility (ICMP Echo Request/Reply) is the universal tool to verify end-to-end IP reachability. In this challenge, you will configure V4PingHelper across a CSMA LAN to test latency.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a 4-node CSMA network and use <code>V4PingHelper</code> on Node 0 targeting Node 3 (<code>192.168.1.4</code>).</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Configure a 4-node CSMA LAN with subnet <code>192.168.1.0/24</code>.</li>
        <li>Instantiate a <code>V4PingHelper ping(interfaces.GetAddress(3));</code> on Node 0.</li>
        <li>Set attribute <code>"Verbose"</code> to <code>BooleanValue(true)</code>.</li>
        <li>Start ping at <code>Seconds(1.0)</code> and stop at <code>Seconds(5.0)</code>.</li>
      </ol>
    `,
    constraints: [
      "Target IP must be Node 3's IP (192.168.1.4).",
      "V4PingHelper must be installed on Node 0."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- Ping Arrow from N0 to N3 -->
          <circle cx="80" cy="60" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="64" fill="#fff" font-size="10" text-anchor="middle">Ping (N0)</text>

          <path d="M 110 60 L 370 60" stroke="#10b981" stroke-width="3" stroke-dasharray="4,4"/>
          <text x="240" y="50" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">ICMP Echo Request -> 192.168.1.4</text>

          <circle cx="400" cy="60" r="20" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="400" y="64" fill="#fff" font-size="10" text-anchor="middle">Target (N3)</text>
        </svg>
      `,
      explanation: `
        <p><code>V4PingHelper</code> schedules periodic ICMP Echo Request packets. When the remote stack receives it, it replies with an ICMP Echo Reply, computing Round Trip Time (RTT).</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "V4Ping Target Address",
        tag: "ICMP",
        description: "Checks that V4PingHelper targets 192.168.1.4.",
        expected: "V4PingHelper targets interfaces.GetAddress(3)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: ICMP Echo",
        content: "Ping measures RTT latency between two IP interfaces."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/internet-apps-module.h\"</code>. Use <code>V4PingHelper ping(interfaces.GetAddress(3));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>#include "ns3/internet-apps-module.h"

V4PingHelper ping(interfaces.GetAddress(3));
ping.SetAttribute("Verbose", BooleanValue(true));
ApplicationContainer pingApps = ping.Install(csmaNodes.Get(0));
pingApps.Start(Seconds(1.0));
pingApps.Stop(Seconds(5.0));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"
#include "ns3/internet-apps-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer csmaNodes;
    csmaNodes.Create(4);

    CsmaHelper csma;
    csma.SetChannelAttribute("DataRate", StringValue("100Mbps"));
    csma.SetChannelAttribute("Delay", TimeValue(NanoSeconds(6560)));
    NetDeviceContainer csmaDevices = csma.Install(csmaNodes);

    InternetStackHelper stack;
    stack.Install(csmaNodes);

    Ipv4AddressHelper address;
    address.SetBase("192.168.1.0", "255.255.255.0");
    Ipv4InterfaceContainer interfaces = address.Assign(csmaDevices);

    V4PingHelper ping(interfaces.GetAddress(3));
    ping.SetAttribute("Verbose", BooleanValue(true));
    ApplicationContainer pingApps = ping.Install(csmaNodes.Get(0));
    pingApps.Start(Seconds(1.0));
    pingApps.Stop(Seconds(5.0));

    Simulator::Run();
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"
#include "ns3/internet-apps-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer csmaNodes;
  csmaNodes.Create (4);
  
  CsmaHelper csma;
  NetDeviceContainer csmaDevices = csma.Install (csmaNodes);
  
  InternetStackHelper stack;
  stack.Install (csmaNodes);
  
  Ipv4AddressHelper address;
  address.SetBase ("192.168.1.0", "255.255.255.0");
  Ipv4InterfaceContainer interfaces = address.Assign (csmaDevices);
  
  // 1. Configure V4PingHelper targeting Node 3 (interfaces.GetAddress(3))
  // 2. Install on Node 0 (start 1.0s, stop 5.0s)
  // 3. Simulator::Run() and Simulator::Destroy()
  
  return 0;
}
`,
    topology: {
      type: "csma",
      nodes: [
        { id: 0, label: "Ping (N0)", ip: "192.168.1.1", x: 60, y: 120, type: "client" },
        { id: 1, label: "Node 1", ip: "192.168.1.2", x: 130, y: 120, type: "host" },
        { id: 2, label: "Node 2", ip: "192.168.1.3", x: 200, y: 120, type: "host" },
        { id: 3, label: "Target (N3)", ip: "192.168.1.4", x: 270, y: 120, type: "server" }
      ],
      links: [
        { from: 0, to: 3, type: "csma", label: "ICMP Ping", color: "#10b981" }
      ]
    }
  },

  // Challenge 11: Bridging Worlds: Star Topology Router
  {
    id: "ns3-11-star-router",
    number: "11",
    title: "Bridging Worlds: Star Topology Router",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 350,
    tags: ["Ipv4GlobalRoutingHelper", "Multi-Interface", "P2P + CSMA", "Gateway Router"],
    story: "In real networks, local broadcast domains (LANs) connect to the global Internet through a router. A router possesses multiple network interfaces, each belonging to a distinct IP subnet. In this challenge, you will turn Node 1 into a gateway router bridging a P2P WAN link to a CSMA LAN.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a multi-interface gateway topology connecting a remote server (Node 0) via PointToPoint (<code>10.1.1.0/24</code>) to a router (Node 1), which also bridges to a 3-node CSMA LAN (<code>10.1.2.0/24</code>).</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create <code>p2pNodes</code> with 2 nodes (Server Node 0 and Router Node 1).</li>
        <li>Create <code>csmaNodes</code> consisting of Router Node 1 and 3 LAN hosts (total 4 nodes in csmaNodes).</li>
        <li>Install P2P link (5Mbps, 2ms) and assign subnet <code>10.1.1.0/24</code>.</li>
        <li>Install CSMA channel (100Mbps, 6560ns) and assign subnet <code>10.1.2.0/24</code>.</li>
        <li>Call <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables();</code> so packets find paths between the two subnets.</li>
      </ol>
    `,
    constraints: [
      "Router (Node 1) must be shared between p2pNodes and csmaNodes.",
      "Subnet 10.1.1.0/24 on P2P and 10.1.2.0/24 on CSMA.",
      "Must invoke Ipv4GlobalRoutingHelper::PopulateRoutingTables()."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="50" cy="80" r="20" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="50" y="84" fill="#fff" font-size="10" text-anchor="middle">Server</text>
          
          <line x1="70" y1="80" x2="170" y2="80" stroke="#10b981" stroke-width="3"/>
          <text x="120" y="70" fill="#10b981" font-size="9" text-anchor="middle">10.1.1.0/24</text>

          <circle cx="190" cy="80" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
          <text x="190" y="84" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">Router</text>

          <line x1="250" y1="80" x2="450" y2="80" stroke="#f59e0b" stroke-width="5"/>
          <text x="350" y="66" fill="#f59e0b" font-size="9" text-anchor="middle">CSMA LAN: 10.1.2.0/24</text>

          <circle cx="290" cy="120" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="360" cy="120" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="430" cy="120" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
        </svg>
      `,
      explanation: `
        <p>In ns-3, a multi-homed node belongs to multiple <code>NetDeviceContainer</code>s. Dijkstra-based global routing tables must be computed via <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables()</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Multi-Interface Router Construction",
        tag: "TOPOLOGY",
        description: "Checks that Router Node 1 has interfaces on both P2P and CSMA networks.",
        expected: "Router has 2 distinct NetDevices"
      },
      {
        id: "tc2",
        title: "Global Routing Table Population",
        tag: "ROUTING",
        description: "Validates Ipv4GlobalRoutingHelper::PopulateRoutingTables() is called.",
        expected: "PopulateRoutingTables() executed"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Node Sharing",
        content: "To make Node 1 the router, pass p2pNodes.Get(1) as the first node in csmaNodes!"
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/csma-module.h\"</code> and call <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables();</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>Ipv4GlobalRoutingHelper::PopulateRoutingTables();</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer p2pNodes;
    p2pNodes.Create(2);

    NodeContainer csmaNodes;
    csmaNodes.Add(p2pNodes.Get(1));
    csmaNodes.Create(3);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer p2pDevices = p2p.Install(p2pNodes);

    CsmaHelper csma;
    csma.SetChannelAttribute("DataRate", StringValue("100Mbps"));
    csma.SetChannelAttribute("Delay", TimeValue(NanoSeconds(6560)));
    NetDeviceContainer csmaDevices = csma.Install(csmaNodes);

    InternetStackHelper stack;
    stack.Install(p2pNodes.Get(0));
    stack.Install(csmaNodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    address.Assign(p2pDevices);

    address.SetBase("10.1.2.0", "255.255.255.0");
    address.Assign(csmaDevices);

    Ipv4GlobalRoutingHelper::PopulateRoutingTables();

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // 1. Create p2pNodes (2 nodes)
  // 2. Create csmaNodes adding p2pNodes.Get(1) and 3 new nodes
  // 3. Install P2P link (10.1.1.0/24) and CSMA bus (10.1.2.0/24)
  // 4. Populate global routing tables
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "star-router",
      nodes: [
        { id: 0, label: "Server", ip: "10.1.1.1", x: 60, y: 140, type: "server" },
        { id: 1, label: "Router", ip: "10.1.1.2 / 10.1.2.1", x: 160, y: 140, type: "host" },
        { id: 2, label: "LAN 1", ip: "10.1.2.2", x: 260, y: 100, type: "client" },
        { id: 3, label: "LAN 2", ip: "10.1.2.3", x: 260, y: 140, type: "client" },
        { id: 4, label: "LAN 3", ip: "10.1.2.4", x: 260, y: 180, type: "client" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "P2P 10.1.1.0/24", color: "#10b981" },
        { from: 1, to: 2, type: "csma", label: "CSMA 10.1.2.0/24", color: "#f59e0b" }
      ]
    }
  },

  // Challenge 12: Explicit Static Routing
  {
    id: "ns3-12-static-routing",
    number: "12",
    title: "Explicit Static Routing Injections",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 380,
    tags: ["Ipv4StaticRouting", "Static Route", "Next Hop", "FIB"],
    story: "In production core networks and mission-critical systems, automated global routing is often disabled in favor of deterministic static routes. You will manually program an explicit static route entry into Node 0's Forwarding Information Base (FIB).",
    description: `
      <h2>The Objective</h2>
      <p>Configure a 3-node linear topology (Node 0 - Node 1 - Node 2) and manually inject a static route on Node 0 pointing to Node 2's subnet via Node 1.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 3 nodes (Node 0, Node 1, Node 2) with two P2P links (<code>10.1.1.0/24</code> and <code>10.1.2.0/24</code>).</li>
        <li>Retrieve the static routing protocol object for Node 0:
          <code>Ptr&lt;Ipv4StaticRouting&gt; staticRouting = Ipv4StaticRoutingHelper::GetStaticRouting(nodes.Get(0)->GetObject&lt;Ipv4&gt;());</code>
        </li>
        <li>Inject a network route targeting <code>10.1.2.0/24</code> via gateway <code>10.1.1.2</code> on interface 1:
          <code>staticRouting->AddNetworkRouteTo(Ipv4Address("10.1.2.0"), Ipv4Mask("255.255.255.0"), Ipv4Address("10.1.1.2"), 1);</code>
        </li>
      </ol>
    `,
    constraints: [
      "Must not call PopulateRoutingTables().",
      "Must use Ipv4StaticRouting::AddNetworkRouteTo()."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="80" cy="80" r="20" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="84" fill="#fff" font-size="10" text-anchor="middle">N0</text>

          <line x1="100" y1="80" x2="230" y2="80" stroke="#10b981" stroke-width="3"/>
          <text x="165" y="70" fill="#10b981" font-size="9" text-anchor="middle">10.1.1.0/24</text>

          <circle cx="250" cy="80" r="20" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="250" y="84" fill="#fff" font-size="10" text-anchor="middle">N1</text>

          <line x1="270" y1="80" x2="400" y2="80" stroke="#f59e0b" stroke-width="3"/>
          <text x="335" y="70" fill="#f59e0b" font-size="9" text-anchor="middle">10.1.2.0/24</text>

          <circle cx="420" cy="80" r="20" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <text x="420" y="84" fill="#fff" font-size="10" text-anchor="middle">N2</text>
        </svg>
      `,
      explanation: `
        <p>In ns-3, each node's IP stack maintains a list of routing protocols. <code>Ipv4StaticRouting</code> allows deterministic next-hop table insertions: <code>AddNetworkRouteTo(dest, mask, nextHop, interface)</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Static Route Injection",
        tag: "STATIC_ROUTE",
        description: "Checks that AddNetworkRouteTo is called for 10.1.2.0 via 10.1.1.2.",
        expected: "AddNetworkRouteTo(10.1.2.0, 255.255.255.0, 10.1.1.2, 1)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Next-Hop Routing",
        content: "To reach Node 2, Node 0 sends packets to Node 1's IP address (the next hop gateway)."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/internet-module.h\"</code>. Use <code>Ipv4StaticRoutingHelper::GetStaticRouting()</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>Ipv4StaticRoutingHelper ipv4RoutingHelper;
Ptr&lt;Ipv4StaticRouting&gt; staticRouting = ipv4RoutingHelper.GetStaticRouting(nodes.Get(0)->GetObject&lt;Ipv4&gt;());
staticRouting->AddNetworkRouteTo(Ipv4Address("10.1.2.0"), Ipv4Mask("255.255.255.0"), Ipv4Address("10.1.1.2"), 1);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(3);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));

    NetDeviceContainer d01 = p2p.Install(nodes.Get(0), nodes.Get(1));
    NetDeviceContainer d12 = p2p.Install(nodes.Get(1), nodes.Get(2));

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    address.Assign(d01);

    address.SetBase("10.1.2.0", "255.255.255.0");
    address.Assign(d12);

    Ipv4StaticRoutingHelper routingHelper;
    Ptr<Ipv4StaticRouting> staticRouting = routingHelper.GetStaticRouting(nodes.Get(0)->GetObject<Ipv4>());
    staticRouting->AddNetworkRouteTo(Ipv4Address("10.1.2.0"), Ipv4Mask("255.255.255.0"), Ipv4Address("10.1.1.2"), 1);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (3);
  
  // 1. Install 2 P2P links: Node 0-1 (10.1.1.0/24) and Node 1-2 (10.1.2.0/24)
  // 2. Install InternetStack
  // 3. Inject static route on Node 0 to 10.1.2.0 via 10.1.1.2
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "N0 (Static)", ip: "10.1.1.1", x: 60, y: 140, type: "host" },
        { id: 1, label: "N1 (Gateway)", ip: "10.1.1.2", x: 170, y: 140, type: "server" },
        { id: 2, label: "N2 (Dest)", ip: "10.1.2.2", x: 280, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "10.1.1.0/24", color: "#10b981" },
        { from: 1, to: 2, type: "p2p", label: "10.1.2.0/24", color: "#f59e0b" }
      ]
    }
  },

  // Challenge 13: Dynamic Routing with RIP
  {
    id: "ns3-13-rip-routing",
    number: "13",
    title: "Dynamic Routing with RIP",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 400,
    tags: ["RipHelper", "RIPv2", "Dynamic Routing", "Distance Vector"],
    story: "In dynamic meshes with redundant links, static routes fail when a link breaks. Dynamic routing protocols like RIP (Routing Information Protocol) discover neighbors, compute hop counts, and converge automatically.",
    description: `
      <h2>The Objective</h2>
      <p>Install the dynamic RIP routing protocol on a multi-router network using <code>RipHelper</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create a <code>RipHelper rip;</code>.</li>
        <li>Instantiate an <code>Ipv4ListRoutingHelper listRouting;</code> and add RIP:
          <code>listRouting.Add(rip, 10);</code>
        </li>
        <li>Configure <code>InternetStackHelper stack; stack.SetRoutingHelper(listRouting);</code> and install onto routers.</li>
      </ol>
    `,
    constraints: [
      "Must instantiate RipHelper.",
      "Must bind to InternetStackHelper via Ipv4ListRoutingHelper."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="120" y="40" width="260" height="70" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="68" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">RipHelper (Distance Vector)</text>
          <text x="250" y="90" fill="#10b981" font-size="10" text-anchor="middle">Dynamic Periodic Updates (UDP Port 520)</text>
        </svg>
      `,
      explanation: `
        <p>RIP uses UDP port 520 to exchange distance-vector updates every 30 seconds. In ns-3, <code>RipHelper</code> installs the RIP daemon on all participating routers.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "RIP Protocol Installation",
        tag: "RIP",
        description: "Checks that RipHelper is registered with the Internet stack.",
        expected: "RipHelper added to Ipv4ListRoutingHelper"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Dynamic Routing",
        content: "RIP routers talk to each other to figure out the shortest path automatically."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/rip-helper.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>RipHelper rip;
Ipv4ListRoutingHelper list;
list.Add(rip, 10);
InternetStackHelper stack;
stack.SetRoutingHelper(list);
stack.Install(routers);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/rip-helper.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer routers;
    routers.Create(3);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer d01 = p2p.Install(routers.Get(0), routers.Get(1));
    NetDeviceContainer d12 = p2p.Install(routers.Get(1), routers.Get(2));

    RipHelper rip;
    Ipv4ListRoutingHelper listRouting;
    listRouting.Add(rip, 10);

    InternetStackHelper stack;
    stack.SetRoutingHelper(listRouting);
    stack.Install(routers);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/rip-helper.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer routers;
  routers.Create (3);
  
  // 1. Configure RipHelper and add to Ipv4ListRoutingHelper
  // 2. SetRoutingHelper on InternetStackHelper and install
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "RIP R0", ip: "10.1.1.1", x: 60, y: 140, type: "server" },
        { id: 1, label: "RIP R1", ip: "10.1.1.2", x: 170, y: 140, type: "server" },
        { id: 2, label: "RIP R2", ip: "10.1.2.2", x: 280, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "RIP Mesh", color: "#38bdf8" }
      ]
    }
  },

  // Challenge 14: Ethernet Bridge / Switch
  {
    id: "ns3-14-bridge-switch",
    number: "14",
    title: "The Ethernet Bridge / Switch",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 400,
    tags: ["BridgeHelper", "BridgeNetDevice", "Layer 2", "Switching"],
    story: "In physical networking, multiple ports on an Ethernet switch forward frames at Layer 2 using a MAC learning table without changing IP subnets. In ns-3, this is modeled with BridgeHelper.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a central switch node using <code>BridgeHelper</code> connecting multiple point-to-point links into one single logical IP broadcast domain.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 1 Switch node and 2 Host nodes.</li>
        <li>Connect Host 0 to Switch, and Host 1 to Switch via P2P.</li>
        <li>Instantiate <code>BridgeHelper bridge;</code>.</li>
        <li>Install the bridge on the Switch node, capturing both ports:
          <code>bridge.Install(switchNode, switchPorts);</code>
        </li>
        <li>Assign a single IP subnet <code>192.168.1.0/24</code> across the two hosts.</li>
      </ol>
    `,
    constraints: [
      "Must instantiate BridgeHelper.",
      "Switch node must have BridgeNetDevice aggregating ports.",
      "Both hosts share a single IP subnet (192.168.1.0/24)."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="80" cy="80" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="84" fill="#fff" font-size="9" text-anchor="middle">Host 0</text>

          <rect x="200" y="50" width="100" height="60" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="250" y="76" fill="#10b981" font-size="11" font-weight="bold" text-anchor="middle">L2 Bridge</text>
          <text x="250" y="94" fill="#94a3b8" font-size="9" text-anchor="middle">(Switch)</text>

          <circle cx="420" cy="80" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="420" y="84" fill="#fff" font-size="9" text-anchor="middle">Host 1</text>

          <line x1="98" y1="80" x2="200" y2="80" stroke="#38bdf8" stroke-width="2"/>
          <line x1="300" y1="80" x2="402" y2="80" stroke="#38bdf8" stroke-width="2"/>
        </svg>
      `,
      explanation: `
        <p>A <code>BridgeNetDevice</code> maintains an internal MAC forwarding table. It receives a frame on one port and forwards it out the other port without decrementing IP TTL or routing.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Bridge Device Construction",
        tag: "BRIDGE",
        description: "Checks that BridgeHelper installs BridgeNetDevice.",
        expected: "bridge.Install(switchNode, switchPorts)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: L2 vs L3",
        content: "A bridge connects devices at Layer 2 (MAC) so both hosts are on the exact same IP subnet!"
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/bridge-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>BridgeHelper bridge;
bridge.Install(switchNode.Get(0), switchPorts);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/bridge-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer hosts;
    hosts.Create(2);
    NodeContainer switchNode;
    switchNode.Create(1);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("100Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("1ms"));

    NetDeviceContainer d0s = p2p.Install(hosts.Get(0), switchNode.Get(0));
    NetDeviceContainer d1s = p2p.Install(hosts.Get(1), switchNode.Get(0));

    NetDeviceContainer switchPorts;
    switchPorts.Add(d0s.Get(1));
    switchPorts.Add(d1s.Get(1));

    BridgeHelper bridge;
    bridge.Install(switchNode.Get(0), switchPorts);

    InternetStackHelper stack;
    stack.Install(hosts);

    NetDeviceContainer hostDevices;
    hostDevices.Add(d0s.Get(0));
    hostDevices.Add(d1s.Get(0));

    Ipv4AddressHelper address;
    address.SetBase("192.168.1.0", "255.255.255.0");
    address.Assign(hostDevices);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/bridge-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer hosts, switchNode;
  hosts.Create (2);
  switchNode.Create (1);
  
  // 1. Install P2P links from each host to switch
  // 2. Aggregate switch ports with BridgeHelper
  // 3. Assign 192.168.1.0/24 to hosts
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "star-router",
      nodes: [
        { id: 0, label: "Host 0", ip: "192.168.1.1", x: 60, y: 140, type: "client" },
        { id: 1, label: "Switch", x: 170, y: 140, type: "server" },
        { id: 2, label: "Host 1", ip: "192.168.1.2", x: 280, y: 140, type: "client" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "Port 1", color: "#10b981" },
        { from: 1, to: 2, type: "p2p", label: "Port 2", color: "#10b981" }
      ]
    }
  },
  {
    id: "ns3-34-multihop-chain",
    number: "19",
    title: "Multi-Hop Chain: Dual-Subnet Forwarding",
    track: "Track 2: LAN & Routing",
    difficulty: "easy",
    points: 210,
    tags: ["Multi-Hop", "Subnets", "Router", "Ipv4GlobalRoutingHelper"],
    story: "Before building complex enterprise networks, every network engineer masters the 3-node multi-hop chain: Host A -> Router -> Host B across two separate IPv4 subnets.",
    description: `
      <h2>The Objective</h2>
      <p>Wire a 3-node linear chain (<code>N0 -- N1 -- N2</code>) using two Point-to-Point links, assign two distinct IPv4 subnets (<code>10.1.1.0/24</code> and <code>10.1.2.0/24</code>), and populate global routing tables so packets hop across <code>N1</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create 3 nodes (<code>nodes.Create(3)</code>) and install <code>InternetStackHelper</code>.</li>
        <li>Install P2P link 1 between <code>(0, 1)</code> and P2P link 2 between <code>(1, 2)</code>.</li>
        <li>Assign <code>10.1.1.0/24</code> to link 1 and <code>10.1.2.0/24</code> to link 2.</li>
        <li>Call <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables()</code>.</li>
      </ul>
    `,
    constraints: [
      "Must create 3 nodes and 2 separate P2P links",
      "Must assign both 10.1.1.0 and 10.1.2.0 subnets",
      "Must populate global routing tables"
    ],
    concept: {
      diagram: `
[Host A (N0)] ── 10.1.1.0/24 ── [Router (N1)] ── 10.1.2.0/24 ── [Host B (N2)]
  10.1.1.1                     10.1.1.2 | 10.1.2.1                10.1.2.2`,
      explanation: "Node 1 acts as an IPv4 router automatically because it has two network interfaces on different subnets and global routing tables tell N0 to send 10.1.2.x traffic to N1."
    },
    testCases: [
      { title: "3-Node Multi-Hop Wiring", tag: "Topology", description: "Verifies 3 nodes connected across two P2P links." },
      { title: "Dual Subnet Addressing", tag: "IPv4", description: "Verifies 10.1.1.0 and 10.1.2.0 subnets are assigned." },
      { title: "Global Routing Population", tag: "Routing", description: "Verifies PopulateRoutingTables() is called." }
    ],
    hints: [
      { tier: 1, title: "Slicing Node Pairs", content: "Create <code>NodeContainer n0n1 (nodes.Get (0), nodes.Get (1));</code> and <code>NodeContainer n1n2 (nodes.Get (1), nodes.Get (2));</code>" },
      { tier: 2, title: "Assigning Two Subnets", content: "Call <code>address.SetBase (\"10.1.1.0\", \"255.255.255.0\");</code> for link 1, then <code>address.SetBase (\"10.1.2.0\", \"255.255.255.0\");</code> for link 2." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/internet-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (3);

  InternetStackHelper stack;
  stack.Install (nodes);

  PointToPointHelper p2p;
  p2p.SetDeviceAttribute ("DataRate", StringValue ("5Mbps"));
  p2p.SetChannelAttribute ("Delay", StringValue ("2ms"));

  // TODO: 1. Create NodeContainer pairs (0,1) and (1,2) and install p2p on both

  // TODO: 2. Assign 10.1.1.0/24 to link 1 and 10.1.2.0/24 to link 2 using Ipv4AddressHelper

  // TODO: 3. Populate routing tables with Ipv4GlobalRoutingHelper::PopulateRoutingTables()

  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "star-router",
      nodes: [
        { id: 0, label: "Host A (N0)", ip: "10.1.1.1", x: 55, y: 140, type: "client" },
        { id: 1, label: "Router (N1)", ip: "10.1.1.2 / 10.1.2.1", x: 170, y: 140, type: "server" },
        { id: 2, label: "Host B (N2)", ip: "10.1.2.2", x: 285, y: 140, type: "client" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "10.1.1.0/24", color: "#38bdf8" },
        { from: 1, to: 2, type: "p2p", label: "10.1.2.0/24", color: "#10b981" }
      ]
    }
  },
  {
    id: "ns3-35-hybrid-p2p-csma",
    number: "20",
    title: "Classic Hybrid Network (second.cc): P2P + CSMA",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 250,
    tags: ["second.cc", "Hybrid", "PointToPoint", "CSMA", "Routing"],
    story: "This is the iconic 'second.cc' topology from the official ns-3 tutorial! A remote host connects over a WAN Point-to-Point link to a gateway router that bridges into a local 4-node CSMA Ethernet bus.",
    description: `
      <h2>The Objective</h2>
      <p>Combine a <strong>Point-to-Point WAN link</strong> (2 nodes) with a <strong>CSMA Ethernet LAN</strong> (sharing the gateway node plus 3 extra LAN nodes) and route traffic across both networks.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create <code>p2pNodes.Create(2)</code> and <code>csmaNodes</code> containing <code>p2pNodes.Get(1)</code> + 3 new nodes (<code>csmaNodes.Create(3)</code>).</li>
        <li>Install <code>PointToPointHelper</code> on <code>p2pNodes</code> and <code>CsmaHelper</code> on <code>csmaNodes</code>.</li>
        <li>Assign <code>10.1.1.0/24</code> to the P2P link and <code>10.1.2.0/24</code> to the CSMA LAN.</li>
        <li>Call <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables()</code>.</li>
      </ul>
    `,
    constraints: [
      "Must share p2pNodes.Get(1) inside csmaNodes",
      "Must install both PointToPointHelper and CsmaHelper",
      "Must assign two distinct subnets and populate global routing"
    ],
    concept: {
      diagram: `
[N0] ═══ P2P (10.1.1.0/24) ═══ [N1 (Gateway)]
                                      │
           ┌──────────────────────────┴──────────────────────────┐
         [N2]                       [N3]                       [N4]
                          CSMA Ethernet LAN (10.1.2.0/24)`,
      explanation: "Node 1 sits in BOTH NodeContainers, automatically receiving one PointToPointNetDevice and one CsmaNetDevice—becoming a realistic WAN-to-LAN gateway router."
    },
    testCases: [
      { title: "Shared Gateway Node", tag: "Topology", description: "Verifies p2pNodes.Get(1) is added to csmaNodes." },
      { title: "Dual L2 Technologies", tag: "Hybrid", description: "Verifies PointToPointHelper and CsmaHelper installation." },
      { title: "Inter-Network Routing", tag: "Routing", description: "Verifies 10.1.1.0, 10.1.2.0, and PopulateRoutingTables()." }
    ],
    hints: [
      { tier: 1, title: "Sharing the Gateway", content: "<code>NodeContainer csmaNodes; csmaNodes.Add (p2pNodes.Get (1)); csmaNodes.Create (3);</code>" },
      { tier: 2, title: "Avoid Double InternetStack", content: "Install InternetStack on <code>p2pNodes.Get(0)</code> and <code>csmaNodes</code> (so N1 only gets one stack!)." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/csma-module.h"
#include "ns3/internet-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer p2pNodes;
  p2pNodes.Create (2);

  // TODO: 1. Create csmaNodes, add p2pNodes.Get(1), and create 3 additional CSMA nodes

  // TODO: 2. Configure and install PointToPointHelper (5Mbps, 2ms) & CsmaHelper (100Mbps, 6560ns)

  // TODO: 3. Install InternetStackHelper (without duplicating on N1)

  // TODO: 4. Assign 10.1.1.0/24 to P2P and 10.1.2.0/24 to CSMA, then PopulateRoutingTables()

  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "star-router",
      nodes: [
        { id: 0, label: "Remote N0", ip: "10.1.1.1", x: 55, y: 140, type: "client" },
        { id: 1, label: "Gateway N1", ip: "10.1.1.2", x: 155, y: 140, type: "server" },
        { id: 2, label: "LAN N2", ip: "10.1.2.2", x: 270, y: 70, type: "host" },
        { id: 3, label: "LAN N3", ip: "10.1.2.3", x: 270, y: 140, type: "host" },
        { id: 4, label: "LAN N4", ip: "10.1.2.4", x: 270, y: 210, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "P2P", color: "#38bdf8" },
        { from: 1, to: 2, type: "csma", label: "CSMA", color: "#10b981" },
        { from: 1, to: 3, type: "csma", label: "CSMA", color: "#10b981" },
        { from: 1, to: 4, type: "csma", label: "CSMA", color: "#10b981" }
      ]
    }
  },
  {
    id: "ns3-36-dumbbell-bottleneck",
    number: "21",
    title: "The Dumbbell Bottleneck Topology",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 280,
    tags: ["Dumbbell", "Bottleneck", "PointToPointDumbbellHelper", "Congestion"],
    story: "Almost every networking research paper on TCP fairness, queueing, or QoS uses the Dumbbell topology: multiple senders on the left competing over one narrow bottleneck router link to multiple receivers on the right.",
    description: `
      <h2>The Objective</h2>
      <p>Construct a classic <strong>Dumbbell Topology</strong> with <strong>2 left leaf nodes</strong>, <strong>2 right leaf nodes</strong>, and a constrained <strong>2Mbps central bottleneck link</strong> using <code>PointToPointDumbbellHelper</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Include <code>"ns3/point-to-point-layout-module.h"</code>.</li>
        <li>Configure <code>bottleneckP2p</code> (<code>2Mbps</code>, <code>10ms</code>) and <code>leafP2p</code> (<code>10Mbps</code>, <code>2ms</code>).</li>
        <li>Instantiate <code>PointToPointDumbbellHelper d (2, leafP2p, 2, leafP2p, bottleneckP2p);</code>.</li>
        <li>Install <code>InternetStackHelper</code> via <code>d.InstallStack (stack)</code>, assign IPv4 bases via <code>d.AssignIpv4Addresses(...)</code>, and populate global routing tables.</li>
      </ul>
    `,
    constraints: [
      "Must use PointToPointDumbbellHelper",
      "Bottleneck DataRate must be slower than leaf DataRate (2Mbps vs 10Mbps)",
      "Must call InstallStack(), AssignIpv4Addresses(), and PopulateRoutingTables()"
    ],
    concept: {
      diagram: `
[Left 0] ── 10Mbps ──┐                        ┌── 10Mbps ── [Right 0]
                     ├── [R1] ══ 2Mbps ══ [R2] ──┤
[Left 1] ── 10Mbps ──┘       (Bottleneck)      └── 10Mbps ── [Right 1]`,
      explanation: "PointToPointDumbbellHelper automates creating leaf links, central routers, and non-overlapping subnets in just 4 lines of C++."
    },
    testCases: [
      { title: "Dumbbell Helper Instantiation", tag: "Layout", description: "Verifies PointToPointDumbbellHelper with 2 left & 2 right leaves." },
      { title: "Bottleneck Rate & Addressing", tag: "Congestion", description: "Verifies 2Mbps bottleneck, InstallStack(), and AssignIpv4Addresses()." },
      { title: "Global Routing", tag: "Routing", description: "Verifies PopulateRoutingTables()." }
    ],
    hints: [
      { tier: 1, title: "Assigning Dumbbell Subnets", content: "<code>d.AssignIpv4Addresses (Ipv4AddressHelper (\"10.1.1.0\", \"255.255.255.0\"), Ipv4AddressHelper (\"10.2.1.0\", \"255.255.255.0\"), Ipv4AddressHelper (\"10.3.1.0\", \"255.255.255.0\"));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/internet-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/point-to-point-layout-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  PointToPointHelper bottleneckP2p;
  bottleneckP2p.SetDeviceAttribute ("DataRate", StringValue ("2Mbps"));
  bottleneckP2p.SetChannelAttribute ("Delay", StringValue ("10ms"));

  PointToPointHelper leafP2p;
  leafP2p.SetDeviceAttribute ("DataRate", StringValue ("10Mbps"));
  leafP2p.SetChannelAttribute ("Delay", StringValue ("2ms"));

  // TODO: 1. Create PointToPointDumbbellHelper d (2, leafP2p, 2, leafP2p, bottleneckP2p)

  // TODO: 2. Install InternetStackHelper via d.InstallStack(stack)

  // TODO: 3. Call d.AssignIpv4Addresses(...) and Ipv4GlobalRoutingHelper::PopulateRoutingTables()

  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "star-router",
      nodes: [
        { id: 0, label: "Left 0", x: 50, y: 80, type: "client" },
        { id: 1, label: "Left 1", x: 50, y: 200, type: "client" },
        { id: 2, label: "Router L", x: 130, y: 140, type: "server" },
        { id: 3, label: "Router R", x: 215, y: 140, type: "server" },
        { id: 4, label: "Right 0", x: 295, y: 80, type: "host" },
        { id: 5, label: "Right 1", x: 295, y: 200, type: "host" }
      ],
      links: [
        { from: 0, to: 2, type: "p2p", label: "10M", color: "#10b981" },
        { from: 1, to: 2, type: "p2p", label: "10M", color: "#10b981" },
        { from: 2, to: 3, type: "p2p", label: "2Mbps Bottleneck", color: "#ef4444", active: true },
        { from: 3, to: 4, type: "p2p", label: "10M", color: "#10b981" },
        { from: 3, to: 5, type: "p2p", label: "10M", color: "#10b981" }
      ]
    }
  },
  {
    id: "ns3-37-error-model",
    number: "22",
    title: "Imperfect Links: RateErrorModel Packet Loss",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 270,
    tags: ["RateErrorModel", "Packet Loss", "ReceiveErrorModel", "Channel"],
    story: "Real links aren't flawless—electromagnetic interference, noisy cables, and congested switches corrupt packets. In ns-3, attaching a RateErrorModel to a NetDevice lets you stress-test protocols under controlled packet loss.",
    description: `
      <h2>The Objective</h2>
      <p>Attach a <code>RateErrorModel</code> with a <strong>1% packet error rate (0.01)</strong> to the receiving <code>NetDevice</code> of a Point-to-Point link.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create a <code>Ptr&lt;RateErrorModel&gt; em = CreateObject&lt;RateErrorModel&gt; ();</code>.</li>
        <li>Set <code>ErrorRate</code> attribute to <code>DoubleValue (0.01)</code> using <code>em-&gt;SetAttribute(...)</code>.</li>
        <li>Attach it to <code>devices.Get(1)</code> via <code>SetAttribute ("ReceiveErrorModel", PointerValue (em))</code>.</li>
      </ul>
    `,
    constraints: [
      "Must instantiate RateErrorModel via CreateObject<RateErrorModel>()",
      "Must set ErrorRate to 0.01",
      "Must attach ReceiveErrorModel to devices.Get(1)"
    ],
    concept: {
      diagram: `
[N0] ──── 5Mbps P2P ────► [ReceiveErrorModel: 1% Loss] ──► [N1]
                                 │
                          1 in 100 packets
                           dropped cleanly`,
      explanation: "RateErrorModel intercepts incoming frames at the NetDevice layer before they reach IPv4, triggering realistic UDP losses or TCP Fast Retransmits."
    },
    testCases: [
      { title: "RateErrorModel Creation", tag: "ErrorModel", description: "Verifies CreateObject<RateErrorModel>() and ErrorRate=0.01." },
      { title: "Device Attachment", tag: "NetDevice", description: "Verifies ReceiveErrorModel attached via PointerValue." }
    ],
    hints: [
      { tier: 1, title: "Setting ErrorRate", content: "<code>em-&gt;SetAttribute (\"ErrorRate\", DoubleValue (0.01));</code>" },
      { tier: 2, title: "Attaching to NetDevice", content: "<code>devices.Get (1)-&gt;SetAttribute (\"ReceiveErrorModel\", PointerValue (em));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);

  PointToPointHelper p2p;
  p2p.SetDeviceAttribute ("DataRate", StringValue ("5Mbps"));
  p2p.SetChannelAttribute ("Delay", StringValue ("2ms"));
  NetDeviceContainer devices = p2p.Install (nodes);

  // TODO: 1. Create Ptr<RateErrorModel> em = CreateObject<RateErrorModel>()

  // TODO: 2. Set em->SetAttribute("ErrorRate", DoubleValue(0.01))

  // TODO: 3. Attach ReceiveErrorModel to devices.Get(1) using PointerValue(em)

  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "Sender N0", x: 75, y: 140, type: "client" },
        { id: 1, label: "Lossy Rx N1", x: 265, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "1% Packet Loss", color: "#ef4444", active: true }
      ]
    }
  },

  // =========================================================================
  // TRACK 3: TRANSPORT LAYER, TRAFFIC GENERATORS & METRICS
  // =========================================================================
  {
    id: "ns3-15-tcp-bulksend",
    number: "15",
    title: "The Reliable Stream: BulkSend TCP Benchmark",
    track: "Track 3: Transport Layer & Metrics",
    difficulty: "medium",
    points: 350,
    tags: ["BulkSendHelper", "PacketSinkHelper", "TCP", "Throughput"],
    story: "Unlike UDP which fires individual datagrams without flow control, TCP manages continuous byte streams, sliding windows, congestion control, and retransmissions. To measure maximum TCP bottleneck throughput in ns-3, we use BulkSendHelper and PacketSinkHelper.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a TCP bulk transfer benchmark across a point-to-point link on port <strong>8080</strong>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Configure a 2-node P2P topology (10Mbps, 10ms) with IP subnet <code>10.1.1.0/24</code>.</li>
        <li>Install a <code>PacketSinkHelper</code> on Node 1 listening for TCP connections on port <strong>8080</strong>.</li>
        <li>Install a <code>BulkSendHelper</code> on Node 0 targeting Node 1 on port 8080.</li>
        <li>Set BulkSend attribute <code>"MaxBytes"</code> to <code>UintegerValue(5000000)</code> (5 MB).</li>
        <li>Start sink at 0.0s, start source at 1.0s, stop at 10.0s.</li>
      </ol>
    `,
    constraints: [
      "Must use ns3::TcpSocketFactory (TCP stream).",
      "Port must be 8080.",
      "MaxBytes must be set to 5000000."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <g transform="translate(40, 40)">
            <circle cx="35" cy="40" r="26" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="35" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">BulkSend</text>
            <text x="35" y="52" fill="#38bdf8" font-size="8" text-anchor="middle">TCP Client</text>
          </g>

          <rect x="110" y="68" width="180" height="24" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
          <text x="200" y="84" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">TCP Stream (MaxBytes=5MB)</text>

          <g transform="translate(300, 40)">
            <circle cx="35" cy="40" r="26" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
            <text x="35" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">PacketSink</text>
            <text x="35" y="52" fill="#10b981" font-size="8" text-anchor="middle">Port 8080</text>
          </g>
        </svg>
      `,
      explanation: `
        <p><code>BulkSendHelper</code> attempts to saturate the link with TCP data as fast as the congestion window and receive buffer permit.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "TCP Socket Factory Association",
        tag: "TRANSPORT",
        description: "Validates ns3::TcpSocketFactory used on port 8080.",
        expected: "TcpSocketFactory on Port 8080"
      },
      {
        id: "tc2",
        title: "BulkSend MaxBytes Attribute",
        tag: "TRAFFIC",
        description: "Checks MaxBytes attribute set to 5000000 bytes.",
        expected: "MaxBytes == 5000000"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: TCP Stream",
        content: "BulkSend sends a continuous byte stream until MaxBytes is reached."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/applications-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>PacketSinkHelper sink("ns3::TcpSocketFactory", InetSocketAddress(Ipv4Address::GetAny(), 8080));
BulkSendHelper source("ns3::TcpSocketFactory", InetSocketAddress(interfaces.GetAddress(1), 8080));
source.SetAttribute("MaxBytes", UintegerValue(5000000));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("10Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("10ms"));
    NetDeviceContainer devices = p2p.Install(nodes);

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    Ipv4InterfaceContainer interfaces = address.Assign(devices);

    PacketSinkHelper sink("ns3::TcpSocketFactory", InetSocketAddress(Ipv4Address::GetAny(), 8080));
    ApplicationContainer sinkApps = sink.Install(nodes.Get(1));
    sinkApps.Start(Seconds(0.0));
    sinkApps.Stop(Seconds(10.0));

    BulkSendHelper source("ns3::TcpSocketFactory", InetSocketAddress(interfaces.GetAddress(1), 8080));
    source.SetAttribute("MaxBytes", UintegerValue(5000000));
    ApplicationContainer sourceApps = source.Install(nodes.Get(0));
    sourceApps.Start(Seconds(1.0));
    sourceApps.Stop(Seconds(10.0));

    Simulator::Run();
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  NetDeviceContainer devices = p2p.Install (nodes);
  
  InternetStackHelper stack;
  stack.Install (nodes);
  
  Ipv4AddressHelper address;
  address.SetBase ("10.1.1.0", "255.255.255.0");
  Ipv4InterfaceContainer interfaces = address.Assign (devices);
  
  // 1. Install PacketSinkHelper on Node 1 (TcpSocketFactory, port 8080)
  // 2. Configure BulkSendHelper on Node 0 with MaxBytes = 5000000
  // 3. Run and Destroy
  
  return 0;
}
`,
    topology: {
      type: "p2p-app",
      nodes: [
        { id: 0, label: "BulkSend (N0)", ip: "10.1.1.1", x: 80, y: 140, type: "client" },
        { id: 1, label: "Sink:8080 (N1)", ip: "10.1.1.2", x: 260, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "TCP 10Mbps (Port 8080)", color: "#10b981", active: true }
      ]
    }
  },

  // Challenge 16: TCP Congestion Control Shootout
  {
    id: "ns3-16-tcp-variants",
    number: "16",
    title: "TCP Congestion Control Shootout (Cubic vs BBR)",
    track: "Track 3: Transport Layer & Metrics",
    difficulty: "medium",
    points: 380,
    tags: ["TcpCubic", "TcpBbr", "CongestionControl", "Config::SetDefault"],
    story: "Modern operating systems use sophisticated congestion control algorithms: Linux defaults to TCP Cubic, while Google developed TCP BBR to maximize throughput over lossy cellular networks. You will select TCP Cubic globally.",
    description: `
      <h2>The Objective</h2>
      <p>Configure the global default TCP congestion control algorithm to <code>TcpCubic</code> using the ns-3 Config subsystem.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Configure the default socket type before creating nodes:
          <code>Config::SetDefault("ns3::TcpL4Protocol::SocketType", StringValue("ns3::TcpCubic"));</code>
        </li>
        <li>Instantiate a 2-node TCP transmission simulation.</li>
        <li>Verify that the configured congestion control algorithm is <code>ns3::TcpCubic</code>.</li>
      </ol>
    `,
    constraints: [
      "Must configure SocketType to ns3::TcpCubic.",
      "Must call Config::SetDefault before nodes or stack are created."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="120" y="45" width="260" height="70" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="70" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">Config::SetDefault()</text>
          <text x="250" y="90" fill="#10b981" font-size="10" text-anchor="middle">ns3::TcpL4Protocol::SocketType = ns3::TcpCubic</text>
        </svg>
      `,
      explanation: `
        <p>In ns-3, <code>Config::SetDefault()</code> sets class-wide default attributes. Setting <code>SocketType</code> to <code>ns3::TcpCubic</code> replaces classic NewReno with Cubic's cubic growth curve.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "TCP Cubic Global Default",
        tag: "CONFIG",
        description: "Checks that SocketType is set to ns3::TcpCubic.",
        expected: "SocketType == ns3::TcpCubic"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Global Defaults",
        content: "Config::SetDefault must be called at the very beginning of main() before sockets are allocated."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>Config::SetDefault(\"ns3::TcpL4Protocol::SocketType\", StringValue(\"ns3::TcpCubic\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>Config::SetDefault("ns3::TcpL4Protocol::SocketType", StringValue("ns3::TcpCubic"));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    Config::SetDefault("ns3::TcpL4Protocol::SocketType", StringValue("ns3::TcpCubic"));

    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    NetDeviceContainer devices = p2p.Install(nodes);

    InternetStackHelper stack;
    stack.Install(nodes);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // 1. Set global SocketType default to "ns3::TcpCubic"
  // 2. Create nodes and install stack
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "Cubic Sender", x: 80, y: 140, type: "client" },
        { id: 1, label: "Receiver", x: 260, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "TCP Cubic", color: "#38bdf8" }
      ]
    }
  },

  // Challenge 17: OnOff Traffic Generator
  {
    id: "ns3-17-onoff-traffic",
    number: "17",
    title: "Bursty Traffic Modeling with OnOffHelper",
    track: "Track 3: Transport Layer & Metrics",
    difficulty: "medium",
    points: 380,
    tags: ["OnOffHelper", "Poisson Traffic", "DataRate", "Exponential Random"],
    story: "Human network usage isn't a steady stream—users click links, download pages, and pause to read. In ns-3, realistic bursty voice and web traffic is modeled using OnOffHelper with alternating On and Off time states.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an OnOff application generating bursty UDP traffic at <strong>2 Mbps</strong> with exponential On and Off time durations.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create a 2-node P2P topology (5Mbps, 2ms) with subnet <code>10.1.1.0/24</code>.</li>
        <li>Instantiate <code>OnOffHelper onoff ("ns3::UdpSocketFactory", InetSocketAddress (interfaces.GetAddress (1), 9000));</code>.</li>
        <li>Configure OnOff attributes:
          <ul>
            <li><code>"DataRate"</code> = <code>StringValue("2Mbps")</code></li>
            <li><code>"PacketSize"</code> = <code>UintegerValue(512)</code></li>
            <li><code>"OnTime"</code> = <code>StringValue("ns3::ConstantRandomVariable[Constant=1.0]")</code></li>
            <li><code>"OffTime"</code> = <code>StringValue("ns3::ConstantRandomVariable[Constant=0.5]")</code></li>
          </ul>
        </li>
        <li>Install on Node 0 (start 1.0s, stop 10.0s). Install PacketSink on Node 1 (port 9000).</li>
      </ol>
    `,
    constraints: [
      "Must use OnOffHelper with ns3::UdpSocketFactory.",
      "DataRate must be 2Mbps, PacketSize 512 bytes.",
      "Port must be 9000."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- OnOff Square Wave -->
          <rect x="40" y="70" width="80" height="40" fill="#10b981" rx="2"/>
          <text x="80" y="94" fill="#fff" font-size="9" font-weight="bold" text-anchor="middle">ON (1.0s)</text>

          <line x1="120" y1="110" x2="180" y2="110" stroke="#ef4444" stroke-width="3" stroke-dasharray="3,3"/>
          <text x="150" y="125" fill="#ef4444" font-size="9" text-anchor="middle">OFF (0.5s)</text>

          <rect x="180" y="70" width="80" height="40" fill="#10b981" rx="2"/>
          <text x="220" y="94" fill="#fff" font-size="9" font-weight="bold" text-anchor="middle">ON (1.0s)</text>

          <line x1="260" y1="110" x2="320" y2="110" stroke="#ef4444" stroke-width="3" stroke-dasharray="3,3"/>
          <text x="290" y="125" fill="#ef4444" font-size="9" text-anchor="middle">OFF (0.5s)</text>
        </svg>
      `,
      explanation: `
        <p>During the ON state, the application transmits packets at the specified <code>DataRate</code>. During the OFF state, no packets are generated.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "OnOff Configuration Invariants",
        tag: "ONOFF",
        description: "Checks DataRate (2Mbps) and PacketSize (512B) on port 9000.",
        expected: "DataRate: 2Mbps, PacketSize: 512, Port: 9000"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Burstiness",
        content: "OnOffHelper alternates between transmitting and sleeping."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/applications-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>OnOffHelper onoff("ns3::UdpSocketFactory", InetSocketAddress(interfaces.GetAddress(1), 9000));
onoff.SetAttribute("DataRate", StringValue("2Mbps"));
onoff.SetAttribute("PacketSize", UintegerValue(512));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer devices = p2p.Install(nodes);

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    Ipv4InterfaceContainer interfaces = address.Assign(devices);

    PacketSinkHelper sink("ns3::UdpSocketFactory", InetSocketAddress(Ipv4Address::GetAny(), 9000));
    ApplicationContainer sinkApps = sink.Install(nodes.Get(1));
    sinkApps.Start(Seconds(0.0));
    sinkApps.Stop(Seconds(10.0));

    OnOffHelper onoff("ns3::UdpSocketFactory", InetSocketAddress(interfaces.GetAddress(1), 9000));
    onoff.SetAttribute("DataRate", StringValue("2Mbps"));
    onoff.SetAttribute("PacketSize", UintegerValue(512));
    onoff.SetAttribute("OnTime", StringValue("ns3::ConstantRandomVariable[Constant=1.0]"));
    onoff.SetAttribute("OffTime", StringValue("ns3::ConstantRandomVariable[Constant=0.5]"));

    ApplicationContainer clientApps = onoff.Install(nodes.Get(0));
    clientApps.Start(Seconds(1.0));
    clientApps.Stop(Seconds(10.0));

    Simulator::Run();
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  NetDeviceContainer devices = p2p.Install (nodes);
  
  InternetStackHelper stack;
  stack.Install (nodes);
  
  Ipv4AddressHelper address;
  address.SetBase ("10.1.1.0", "255.255.255.0");
  Ipv4InterfaceContainer interfaces = address.Assign (devices);
  
  // 1. Install PacketSink on Node 1 (port 9000)
  // 2. Configure OnOffHelper on Node 0 with 2Mbps, 512B payload
  // 3. Simulator::Run() and Simulator::Destroy()
  
  return 0;
}
`,
    topology: {
      type: "p2p-app",
      nodes: [
        { id: 0, label: "OnOff (N0)", ip: "10.1.1.1", x: 80, y: 140, type: "client" },
        { id: 1, label: "Sink (N1)", ip: "10.1.1.2", x: 260, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "Bursty OnOff", color: "#f59e0b", active: true }
      ]
    }
  },

  // Challenge 18: Packet Trapping & Drop Callbacks
  {
    id: "ns3-18-tracing-drops",
    number: "18",
    title: "Packet Trapping: Tracing & Callbacks",
    track: "Track 3: Transport Layer & Metrics",
    difficulty: "medium",
    points: 350,
    tags: ["Config::Connect", "TracedCallback", "DropCallback", "Queue Drop"],
    story: "In research simulations, you don't read console prints—you harvest quantitative metrics! ns-3 uses a decoupled Tracing Subsystem where trace sources fire callbacks whenever internal events occur (e.g., packet enqueued, transmitted, or dropped).",
    description: `
      <h2>The Objective</h2>
      <p>Wire an ns-3 callback sink to monitor transmission queue packet drops using the <code>Config::ConnectWithoutContext</code> subsystem.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Define a global counter <code>uint32_t g_dropCount = 0;</code>.</li>
        <li>Write a callback function matching the trace source signature: <code>void RxDrop (Ptr&lt;const Packet&gt; p)</code>.</li>
        <li>Inside the callback, increment <code>g_dropCount</code>.</li>
        <li>Connect the callback sink to <code>"/NodeList/*/DeviceList/*/$ns3::PointToPointNetDevice/TxQueue/Drop"</code> using <code>MakeCallback(&RxDrop)</code>.</li>
      </ol>
    `,
    constraints: [
      "Callback signature must take Ptr<const Packet>.",
      "Must connect to TxQueue/Drop trace source via Config::Connect or Config::ConnectWithoutContext."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="50" y="45" width="160" height="70" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="130" y="70" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">TxQueue (Buffer)</text>
          <text x="130" y="90" fill="#94a3b8" font-size="9" text-anchor="middle">[Packet Overflow]</text>

          <path d="M 210 80 L 290 80" stroke="#ef4444" stroke-width="3" stroke-dasharray="4,4"/>
          <text x="250" y="70" fill="#ef4444" font-size="9" font-weight="bold" text-anchor="middle">Drop Event</text>

          <rect x="290" y="45" width="160" height="70" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="370" y="70" fill="#10b981" font-size="11" font-weight="bold" text-anchor="middle">void RxDrop()</text>
          <text x="370" y="90" fill="#38bdf8" font-size="9" text-anchor="middle">g_dropCount++</text>
        </svg>
      `,
      explanation: `
        <p>The ns-3 Config Subsystem decouples simulation models from instrumentation. A NetDevice exposes a <code>TracedCallback&lt;Ptr&lt;const Packet&gt;&gt;</code>, and your user script connects to it via a Config path.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Callback Signature Compliance",
        tag: "CALLBACK",
        description: "Checks that RxDrop callback signature accepts Ptr<const Packet>.",
        expected: "RxDrop(Ptr<const Packet>)"
      },
      {
        id: "tc2",
        title: "Config Path Connection",
        tag: "CONFIG",
        description: "Validates connection to TxQueue/Drop trace path.",
        expected: "Connected to TxQueue/Drop"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: TracedCallback",
        content: "Trace sources act like publishers in a Pub-Sub architecture."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>Config::ConnectWithoutContext(\"/.../TxQueue/Drop\", MakeCallback(&RxDrop));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>uint32_t g_dropCount = 0;
void RxDrop(Ptr&lt;const Packet&gt; p) { g_dropCount++; }
Config::ConnectWithoutContext("/NodeList/*/DeviceList/*/$ns3::PointToPointNetDevice/TxQueue/Drop", MakeCallback(&RxDrop));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

uint32_t g_dropCount = 0;

void RxDrop(Ptr&lt;const Packet&gt; p) {
    g_dropCount++;
}

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    NetDeviceContainer devices = p2p.Install(nodes);

    Config::ConnectWithoutContext("/NodeList/*/DeviceList/*/$ns3::PointToPointNetDevice/TxQueue/Drop", MakeCallback(&RxDrop));

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

uint32_t g_dropCount = 0;

// 1. Write RxDrop callback accepting Ptr<const Packet>

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  NetDeviceContainer devices = p2p.Install (nodes);
  
  // 2. Connect RxDrop to TxQueue/Drop
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "Node 0 (Queue)", x: 80, y: 140, type: "host" },
        { id: 1, label: "Node 1", x: 260, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "TxQueue Traced", color: "#ef4444" }
      ]
    }
  },

  // Challenge 19: Metric Mastery with FlowMonitor
  {
    id: "ns3-19-flow-monitor",
    number: "19",
    title: "Metric Mastery with FlowMonitor",
    track: "Track 3: Transport Layer & Metrics",
    difficulty: "medium",
    points: 400,
    tags: ["FlowMonitor", "FlowMonitorHelper", "Throughput", "PacketLoss"],
    story: "In networking papers, parsing millions of lines of ASCII trace files is tedious and prone to bugs. FlowMonitor is the gold standard in ns-3: it automatically tracks every flow (5-tuple) from source to destination, reporting throughput, loss, delay, and jitter in clean XML.",
    description: `
      <h2>The Objective</h2>
      <p>Attach <code>FlowMonitorHelper</code> to an ongoing simulation and serialize per-flow metrics to <code>"flowmon.xml"</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create an echo simulation between 2 nodes.</li>
        <li>Instantiate a <code>FlowMonitorHelper flowmon;</code>.</li>
        <li>Install on all nodes before running: <code>Ptr&lt;FlowMonitor&gt; monitor = flowmon.InstallAll();</code>.</li>
        <li>Run the simulation.</li>
        <li>Serialize flow statistics to XML after execution:
          <code>monitor->SerializeToXmlFile("flowmon.xml", true, true);</code>
        </li>
      </ol>
    `,
    constraints: [
      "Must instantiate FlowMonitorHelper.",
      "Must call flowmon.InstallAll().",
      "Must call monitor->SerializeToXmlFile()."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="100" y="30" width="300" height="90" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="58" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">FlowMonitor Subsystem</text>
          
          <rect x="120" y="70" width="120" height="35" fill="#0f172a" stroke="#10b981" rx="4"/>
          <text x="180" y="88" fill="#10b981" font-size="9" text-anchor="middle">Tx / Rx Packets</text>
          <text x="180" y="99" fill="#94a3b8" font-size="8" text-anchor="middle">Lost Packets</text>

          <rect x="260" y="70" width="120" height="35" fill="#0f172a" stroke="#f59e0b" rx="4"/>
          <text x="320" y="88" fill="#f59e0b" font-size="9" text-anchor="middle">Delay Sum</text>
          <text x="320" y="99" fill="#94a3b8" font-size="8" text-anchor="middle">Jitter Sum</text>
        </svg>
      `,
      explanation: `
        <p>FlowMonitor snoops packet tags at IP layer transmit and receive events. It calculates end-to-end delay without introducing any artificial simulation overhead.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "FlowMonitor Installation",
        tag: "FLOWMON",
        description: "Checks that FlowMonitorHelper::InstallAll() is called.",
        expected: "flowmon.InstallAll()"
      },
      {
        id: "tc2",
        title: "XML Serialization",
        tag: "OUTPUT",
        description: "Checks SerializeToXmlFile is invoked.",
        expected: "monitor->SerializeToXmlFile(\"flowmon.xml\", ...)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Automated Statistics",
        content: "FlowMonitor groups packets into flows by (SrcIP, DstIP, Protocol, SrcPort, DstPort)."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/flow-monitor-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>FlowMonitorHelper flowmon;
Ptr&lt;FlowMonitor&gt; monitor = flowmon.InstallAll();
Simulator::Run();
monitor->SerializeToXmlFile("flowmon.xml", true, true);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"
#include "ns3/flow-monitor-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    NetDeviceContainer devices = p2p.Install(nodes);

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.1.0", "255.255.255.0");
    Ipv4InterfaceContainer interfaces = address.Assign(devices);

    UdpEchoServerHelper server(9);
    ApplicationContainer serverApps = server.Install(nodes.Get(1));
    serverApps.Start(Seconds(1.0));
    serverApps.Stop(Seconds(10.0));

    UdpEchoClientHelper client(interfaces.GetAddress(1), 9);
    client.SetAttribute("MaxPackets", UintegerValue(5));
    client.SetAttribute("Interval", TimeValue(Seconds(1.0)));
    client.SetAttribute("PacketSize", UintegerValue(1024));
    ApplicationContainer clientApps = client.Install(nodes.Get(0));
    clientApps.Start(Seconds(2.0));
    clientApps.Stop(Seconds(10.0));

    FlowMonitorHelper flowmon;
    Ptr<FlowMonitor> monitor = flowmon.InstallAll();

    Simulator::Run();
    monitor->SerializeToXmlFile("flowmon.xml", true, true);
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"
#include "ns3/flow-monitor-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  NetDeviceContainer devices = p2p.Install (nodes);
  
  InternetStackHelper stack;
  stack.Install (nodes);
  
  Ipv4AddressHelper address;
  address.SetBase ("10.1.1.0", "255.255.255.0");
  Ipv4InterfaceContainer interfaces = address.Assign (devices);
  
  // 1. Install FlowMonitorHelper on all nodes
  // 2. Run simulation
  // 3. Serialize to XML file "flowmon.xml"
  
  return 0;
}
`,
    topology: {
      type: "p2p-app",
      nodes: [
        { id: 0, label: "Client", ip: "10.1.1.1", x: 80, y: 140, type: "client" },
        { id: 1, label: "Server", ip: "10.1.1.2", x: 260, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "FlowMon Monitored", color: "#38bdf8", active: true }
      ]
    }
  },

  // Challenge 20: PCAP Packet Capture
  {
    id: "ns3-20-pcap-capture",
    number: "20",
    title: "PCAP Packet Capture for Wireshark",
    track: "Track 3: Transport Layer & Metrics",
    difficulty: "easy",
    points: 250,
    tags: ["PCAP", "Wireshark", "Packet Capture", "EnablePcapAll"],
    story: "Whenever a protocol behaves unexpectedly, engineers open Wireshark. In ns-3, every helper (PointToPoint, CSMA, Wi-Fi) includes a 1-line method to export real standard pcap packet traces identical to physical network taps.",
    description: `
      <h2>The Objective</h2>
      <p>Enable PCAP tracing on all point-to-point devices so packet captures can be analyzed in Wireshark.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Configure a point-to-point link.</li>
        <li>Enable PCAP capture on all devices using:
          <code>p2p.EnablePcapAll("p2p-lab");</code>
        </li>
        <li>Run the simulation.</li>
      </ol>
    `,
    constraints: [
      "Must call p2p.EnablePcapAll() with prefix 'p2p-lab'."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="80" y="45" width="140" height="65" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="150" y="70" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">PointToPoint Device</text>
          <text x="150" y="88" fill="#94a3b8" font-size="9" text-anchor="middle">Packet Transmitted</text>

          <path d="M 220 80 L 290 80" stroke="#10b981" stroke-width="3" marker-end="url(#arrow)"/>

          <rect x="300" y="45" width="150" height="65" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="375" y="70" fill="#10b981" font-size="11" font-weight="bold" text-anchor="middle">p2p-lab-0-0.pcap</text>
          <text x="375" y="88" fill="#38bdf8" font-size="9" text-anchor="middle">Wireshark Compatible</text>
        </svg>
      `,
      explanation: `
        <p><code>EnablePcapAll(prefix)</code> generates <code>prefix-nodeId-deviceIndex.pcap</code> for every interface in the simulation.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "EnablePcapAll Invocation",
        tag: "PCAP",
        description: "Checks that p2p.EnablePcapAll(\"p2p-lab\") is called.",
        expected: "p2p.EnablePcapAll(\"p2p-lab\")"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: PCAP Files",
        content: "PCAP files can be opened directly inside Wireshark on Windows, Mac, or Linux."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Call <code>p2p.EnablePcapAll(\"p2p-lab\");</code> before Simulator::Run()."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>PointToPointHelper p2p;
p2p.EnablePcapAll("p2p-lab");</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer devices = p2p.Install(nodes);

    p2p.EnablePcapAll("p2p-lab");

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  NetDeviceContainer devices = p2p.Install (nodes);
  
  // 1. Enable PCAP tracing on all devices with prefix "p2p-lab"
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "PCAP Tap N0", x: 80, y: 140, type: "host" },
        { id: 1, label: "PCAP Tap N1", x: 260, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "p2p", label: "PCAP Enabled", color: "#10b981" }
      ]
    }
  },

  // =========================================================================
  // TRACK 4: WIRELESS, MOBILITY & RF PROPAGATION
  // =========================================================================
  {
    id: "ns3-21-mobility",
    number: "21",
    title: "Space & Motion: 2D Node Positioning",
    track: "Track 4: Wireless & Mobility",
    difficulty: "medium",
    points: 350,
    tags: ["MobilityHelper", "ConstantPositionMobilityModel", "Vector3D", "Spatial Coordinates"],
    story: "In wireless systems, distance dictates signal propagation loss, interference, and throughput. Before you can simulate Wi-Fi, 5G, or satellite links, nodes must be positioned in a 2D or 3D coordinate space.",
    description: `
      <h2>The Objective</h2>
      <p>Position 3 nodes in a 2D Euclidean coordinate plane using <code>MobilityHelper</code> and verify their spatial coordinates using <code>MobilityModel</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 3 nodes in a <code>NodeContainer nodes;</code>.</li>
        <li>Instantiate a <code>MobilityHelper mobility;</code>.</li>
        <li>Set the mobility model to <code>"ns3::ConstantPositionMobilityModel"</code>.</li>
        <li>Install the mobility helper on <code>nodes</code>.</li>
        <li>Manually assign positions using <code>Ptr&lt;MobilityModel&gt;</code>:
          <ul>
            <li>Node 0 at <code>Vector(0.0, 0.0, 0.0)</code></li>
            <li>Node 1 at <code>Vector(50.0, 0.0, 0.0)</code></li>
            <li>Node 2 at <code>Vector(100.0, 0.0, 0.0)</code></li>
          </ul>
        </li>
        <li>Calculate and verify the distance between Node 0 and Node 1 (must equal 50.0 meters).</li>
      </ol>
    `,
    constraints: [
      "Must use ConstantPositionMobilityModel.",
      "Nodes must be spaced 50 meters apart along the X-axis."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <line x1="30" y1="120" x2="450" y2="120" stroke="#475569" stroke-width="2"/>
          <circle cx="60" cy="90" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="60" y="94" fill="#fff" font-size="10" text-anchor="middle">N0</text>
          <text x="60" y="135" fill="#38bdf8" font-size="9" text-anchor="middle">(0, 0)</text>

          <circle cx="220" cy="90" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="220" y="94" fill="#fff" font-size="10" text-anchor="middle">N1</text>
          <text x="220" y="135" fill="#38bdf8" font-size="9" text-anchor="middle">(50, 0)</text>

          <circle cx="380" cy="90" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="380" y="94" fill="#fff" font-size="10" text-anchor="middle">N2</text>
          <text x="380" y="135" fill="#38bdf8" font-size="9" text-anchor="middle">(100, 0)</text>
        </svg>
      `,
      explanation: `
        <p>In ns-3, nodes don't inherently have coordinates. The <code>MobilityModel</code> is an aggregated object that provides <code>GetPosition()</code> and <code>SetPosition(Vector(x, y, z))</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Mobility Model Aggregation",
        tag: "MOBILITY",
        description: "Checks that ConstantPositionMobilityModel is installed.",
        expected: "node->GetObject<MobilityModel>() != nullptr"
      },
      {
        id: "tc2",
        title: "Spatial Distance Verification",
        tag: "GEOMETRY",
        description: "Validates distance(N0, N1) == 50.0 meters.",
        expected: "GetDistanceFrom() == 50.0"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Vector3D",
        content: "Positions in ns-3 use Vector(x, y, z). Keep z = 0.0 for 2D."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/mobility-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>MobilityHelper mobility;
mobility.SetMobilityModel("ns3::ConstantPositionMobilityModel");
mobility.Install(nodes);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(3);

    MobilityHelper mobility;
    mobility.SetMobilityModel("ns3::ConstantPositionMobilityModel");
    mobility.Install(nodes);

    nodes.Get(0)->GetObject<MobilityModel>()->SetPosition(Vector(0.0, 0.0, 0.0));
    nodes.Get(1)->GetObject<MobilityModel>()->SetPosition(Vector(50.0, 0.0, 0.0));
    nodes.Get(2)->GetObject<MobilityModel>()->SetPosition(Vector(100.0, 0.0, 0.0));

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (3);
  
  // 1. Configure ConstantPositionMobilityModel and install
  // 2. Set coordinates (0,0), (50,0), (100,0)
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "spatial-grid",
      nodes: [
        { id: 0, label: "Node 0 (0m)", x: 60, y: 140, type: "host" },
        { id: 1, label: "Node 1 (50m)", x: 170, y: 140, type: "host" },
        { id: 2, label: "Node 2 (100m)", x: 280, y: 140, type: "host" }
      ],
      links: []
    }
  },

  // Challenge 22: Kinetic Network: RandomWalk2d Mobility
  {
    id: "ns3-22-mobility-randomwalk",
    number: "22",
    title: "Kinetic Network: RandomWalk2d Mobility",
    track: "Track 4: Wireless & Mobility",
    difficulty: "hard",
    points: 400,
    tags: ["RandomWalk2dMobilityModel", "Bounds", "RectangleValue", "Velocity"],
    story: "Smartphones, vehicles, and drones move continuously through space, changing signal strength and causing handovers. In this challenge, you will give nodes kinetic motion with RandomWalk2d.",
    description: `
      <h2>The Objective</h2>
      <p>Configure dynamic node movement using <code>RandomWalk2dMobilityModel</code> bounded within a 100m x 100m rectangular geographic area.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 4 nodes in a <code>NodeContainer</code>.</li>
        <li>Instantiate a <code>MobilityHelper mobility;</code>.</li>
        <li>Set the mobility model to <code>"ns3::RandomWalk2dMobilityModel"</code> with attributes:
          <ul>
            <li><code>"Bounds"</code> = <code>RectangleValue(Rectangle(-50, 50, -50, 50))</code></li>
            <li><code>"Speed"</code> = <code>StringValue("ns3::UniformRandomVariable[Min=1.0|Max=5.0]")</code></li>
          </ul>
        </li>
        <li>Install the mobility model on all nodes.</li>
      </ol>
    `,
    constraints: [
      "Must use ns3::RandomWalk2dMobilityModel.",
      "Bounds must be set to Rectangle(-50, 50, -50, 50)."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="100" y="20" width="300" height="110" fill="#0b1120" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>
          <circle cx="160" cy="80" r="14" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <line x1="160" y1="80" x2="220" y2="50" stroke="#10b981" stroke-width="2"/>
        </svg>
      `,
      explanation: `
        <p><code>RandomWalk2dMobilityModel</code> changes direction and speed at random intervals, bouncing off boundary walls.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "RandomWalk2d Model Aggregation",
        tag: "MOBILITY",
        description: "Checks that RandomWalk2dMobilityModel is installed on all nodes.",
        expected: "RandomWalk2dMobilityModel aggregated"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Kinetic Movement",
        content: "Without Bounds, nodes would walk away into infinity."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/mobility-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>mobility.SetMobilityModel("ns3::RandomWalk2dMobilityModel",
                          "Bounds", RectangleValue(Rectangle(-50, 50, -50, 50)));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(4);

    MobilityHelper mobility;
    mobility.SetMobilityModel("ns3::RandomWalk2dMobilityModel",
                              "Bounds", RectangleValue(Rectangle(-50, 50, -50, 50)),
                              "Speed", StringValue("ns3::UniformRandomVariable[Min=1.0|Max=5.0]"));
    mobility.Install(nodes);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (4);
  
  // 1. Configure RandomWalk2dMobilityModel with Bounds [-50, 50, -50, 50]
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "mobility-walk",
      nodes: [
        { id: 0, label: "Walk N0", x: 120, y: 120, type: "host" },
        { id: 1, label: "Walk N1", x: 180, y: 100, type: "host" },
        { id: 2, label: "Walk N2", x: 240, y: 140, type: "host" },
        { id: 3, label: "Walk N3", x: 300, y: 110, type: "host" }
      ],
      links: []
    }
  },

  // Challenge 23: The Unmanaged Mesh: 802.11 Ad-hoc (IBSS)
  {
    id: "ns3-23-wifi-adhoc",
    number: "23",
    title: "The Unmanaged Mesh: 802.11 Ad-hoc (IBSS)",
    track: "Track 4: Wireless & Mobility",
    difficulty: "medium",
    points: 350,
    tags: ["AdhocWifiMac", "IBSS", "Wireless Mesh", "YansWifiPhy"],
    story: "In emergency response, battlefield networks, or vehicular networks, there are no fixed cellular towers or Wi-Fi Access Points. Nodes communicate in Independent Basic Service Sets (IBSS / Ad-hoc mode) where every peer transmits directly to any other node within radio range.",
    description: `
      <h2>The Objective</h2>
      <p>Build a 3-node decentralized wireless mesh using <code>AdhocWifiMac</code> and <code>YansWifiChannel</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 3 wireless nodes in a <code>NodeContainer</code>.</li>
        <li>Instantiate a <code>YansWifiChannelHelper::Default()</code> and attach it to <code>YansWifiPhyHelper::Default()</code>.</li>
        <li>Configure <code>WifiHelper</code> with <code>WIFI_STANDARD_80211a</code>.</li>
        <li>Configure <code>WifiMacHelper mac; mac.SetType("ns3::AdhocWifiMac");</code>.</li>
        <li>Install devices onto all 3 nodes and assign subnet <code>"10.1.3.0/24"</code>.</li>
      </ol>
    `,
    constraints: [
      "Must configure mac.SetType(\"ns3::AdhocWifiMac\").",
      "No ApWifiMac or StaWifiMac can be used."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="80" cy="80" r="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="84" fill="#fff" font-size="10" text-anchor="middle">Peer 0</text>

          <line x1="102" y1="80" x2="228" y2="80" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>
          <line x1="95" y1="98" x2="160" y2="135" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>

          <circle cx="250" cy="80" r="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="84" fill="#fff" font-size="10" text-anchor="middle">Peer 1</text>

          <circle cx="165" cy="140" r="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="165" y="144" fill="#fff" font-size="10" text-anchor="middle">Peer 2</text>
        </svg>
      `,
      explanation: `
        <p>In Ad-hoc mode, there is no centralized beacon coordination. Stations perform DCF carrier sensing directly.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Adhoc MAC Installation",
        tag: "MAC",
        description: "Checks that all devices use AdhocWifiMac.",
        expected: "All devices are AdhocWifiMac"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Peer to Peer",
        content: "Ad-hoc mode requires no Access Point."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>mac.SetType(\"ns3::AdhocWifiMac\");</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>WifiMacHelper mac;
mac.SetType("ns3::AdhocWifiMac");
NetDeviceContainer devices = wifi.Install(phy, mac, nodes);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(3);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211a);

    WifiMacHelper mac;
    mac.SetType("ns3::AdhocWifiMac");
    NetDeviceContainer devices = wifi.Install(phy, mac, nodes);

    MobilityHelper mobility;
    mobility.SetMobilityModel("ns3::ConstantPositionMobilityModel");
    mobility.Install(nodes);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (3);
  
  // 1. Configure YansWifiChannel, YansWifiPhy
  // 2. Configure 802.11a with AdhocWifiMac
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "adhoc-mesh",
      nodes: [
        { id: 0, label: "Peer 0", ip: "10.1.3.1", x: 80, y: 120, type: "host" },
        { id: 1, label: "Peer 1", ip: "10.1.3.2", x: 180, y: 120, type: "host" },
        { id: 2, label: "Peer 2", ip: "10.1.3.3", x: 280, y: 120, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "IBSS Ad-hoc", color: "#38bdf8" }
      ]
    }
  },

  // Challenge 24: The Unwired Frontier: 802.11 Infrastructure BSS
  {
    id: "ns3-24-wifi-infra",
    number: "24",
    title: "The Unwired Frontier: 802.11 Infrastructure BSS",
    track: "Track 4: Wireless & Mobility",
    difficulty: "hard",
    points: 400,
    tags: ["WifiHelper", "YansWifiChannel", "ApWifiMac", "StaWifiMac", "SSID"],
    story: "In enterprise and home Wi-Fi, clients associate with a central Access Point. In this challenge, you will configure an 802.11ax BSS with 1 AP and 1 STA broadcasting SSID 'TeslaAcademy'.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an IEEE 802.11 Infrastructure BSS with 1 AP and 1 STA sharing SSID <code>"TeslaAcademy"</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 1 AP node and 1 STA node.</li>
        <li>Instantiate <code>YansWifiChannelHelper::Default()</code> and attach to <code>YansWifiPhyHelper::Default()</code>.</li>
        <li>Configure <code>WifiHelper</code> with <code>WIFI_STANDARD_80211ax</code>.</li>
        <li>Configure STA MAC as <code>"ns3::StaWifiMac"</code> and AP MAC as <code>"ns3::ApWifiMac"</code> with SSID <code>"TeslaAcademy"</code>.</li>
      </ol>
    `,
    constraints: [
      "SSID must be 'TeslaAcademy'.",
      "AP MAC must be ApWifiMac, STA MAC must be StaWifiMac."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="160" cy="80" r="70" fill="rgba(168, 85, 247, 0.08)" stroke="#a855f7" stroke-dasharray="4,4"/>
          <text x="160" y="25" fill="#a855f7" font-size="10" font-weight="bold" text-anchor="middle">BSS: TeslaAcademy (802.11ax)</text>

          <circle cx="130" cy="80" r="24" fill="#1e293b" stroke="#a855f7" stroke-width="2"/>
          <text x="130" y="84" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">AP</text>

          <circle cx="260" cy="80" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="260" y="84" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">STA</text>
        </svg>
      `,
      explanation: `
        <p>The AP transmits Beacons. The Station scans for Beacons matching its SSID and executes 802.11 association.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "SSID & Standard Alignment",
        tag: "WIFI",
        description: "Checks SSID matches 'TeslaAcademy' and standard is 802.11ax.",
        expected: "SSID: TeslaAcademy, Standard: 802.11ax"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: BSS Association",
        content: "Both AP and STA must match SSID strings."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/wifi-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>Ssid ssid = Ssid("TeslaAcademy");
mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid));
mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer ap, sta;
    ap.Create(1);
    sta.Create(1);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211ax);

    Ssid ssid = Ssid("TeslaAcademy");
    WifiMacHelper mac;
    mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid));
    wifi.Install(phy, mac, sta);

    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));
    wifi.Install(phy, mac, ap);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer ap, sta;
  ap.Create (1);
  sta.Create (1);
  
  // 1. Setup YansWifiChannel & YansWifiPhy
  // 2. Configure 802.11ax with Ssid("TeslaAcademy")
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-bss",
      nodes: [
        { id: 0, label: "AP (TeslaAcademy)", ip: "192.168.0.1", x: 100, y: 140, type: "ap" },
        { id: 1, label: "STA 0", ip: "192.168.0.2", x: 240, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "802.11ax BSS", color: "#a855f7" }
      ]
    }
  },

  // Challenge 25: Wireless Path Loss Modeling
  {
    id: "ns3-25-pathloss",
    number: "25",
    title: "Wireless Physics: LogDistance Path Loss",
    track: "Track 4: Wireless & Mobility",
    difficulty: "hard",
    points: 400,
    tags: ["LogDistancePropagationLossModel", "PathLoss", "RSSI", "Channel Physics"],
    story: "In free space, RF signal decays according to Friis (inverse square). In dense urban or indoor office environments, walls and obstacles cause signals to drop exponentially with distance. In ns-3, this is configured via PropagationLossModel.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a <code>YansWifiChannelHelper</code> with an explicit <code>LogDistancePropagationLossModel</code> and path loss exponent of <strong>3.0</strong>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create a <code>YansWifiChannelHelper channel;</code>.</li>
        <li>Set the propagation delay to <code>"ns3::ConstantSpeedPropagationDelayModel"</code>.</li>
        <li>Add propagation loss model:
          <code>channel.AddPropagationLoss("ns3::LogDistancePropagationLossModel", "Exponent", DoubleValue(3.0));</code>
        </li>
      </ol>
    `,
    constraints: [
      "Must configure LogDistancePropagationLossModel.",
      "Exponent must be set to 3.0."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="100" y="45" width="300" height="70" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="70" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">LogDistancePropagationLossModel</text>
          <text x="250" y="90" fill="#10b981" font-size="10" text-anchor="middle">PL(d) = PL(d0) + 10 * n * log10(d / d0) | Exponent = 3.0</text>
        </svg>
      `,
      explanation: `
        <p>The path loss exponent $n$ represents the environment: $n=2$ is free space vacuum, $n=3$ to $4$ is indoor office / urban clutter.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "LogDistance Model Configuration",
        tag: "PROPAGATION",
        description: "Checks that LogDistance model is added with Exponent 3.0.",
        expected: "AddPropagationLoss(LogDistance, Exponent=3.0)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Path Loss Exponent",
        content: "Higher exponents make signal drop off much faster with distance."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>channel.AddPropagationLoss(\"ns3::LogDistancePropagationLossModel\", \"Exponent\", DoubleValue(3.0));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>YansWifiChannelHelper channel;
channel.AddPropagationLoss("ns3::LogDistancePropagationLossModel", "Exponent", DoubleValue(3.0));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    YansWifiChannelHelper channel;
    channel.SetPropagationDelay("ns3::ConstantSpeedPropagationDelayModel");
    channel.AddPropagationLoss("ns3::LogDistancePropagationLossModel", "Exponent", DoubleValue(3.0));

    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // 1. Configure YansWifiChannelHelper with LogDistancePropagationLossModel (Exponent 3.0)
  // 2. Attach to YansWifiPhyHelper
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "p2p",
      nodes: [
        { id: 0, label: "Tx Node", x: 80, y: 140, type: "host" },
        { id: 1, label: "Rx Node", x: 260, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "PathLoss n=3.0", color: "#38bdf8" }
      ]
    }
  },
  {
    id: "ns3-38-wifi-80211n-basics",
    number: "34",
    title: "Wi-Fi Step-by-Step: 802.11n (HT) PHY & MAC",
    track: "Track 4: Wireless & Mobility",
    difficulty: "medium",
    points: 310,
    tags: ["802.11n", "HT", "WifiHelper", "YansWifiPhyHelper"],
    story: "Before diving into Wi-Fi 6/7/8, let's build a clean, rock-solid IEEE 802.11n (Wi-Fi 4, HT) wireless link from scratch so every piece of the ns-3 Wi-Fi stack—Channel, PHY, MAC, and Standard—is crystal clear.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an IEEE <strong>802.11n (HT)</strong> wireless network with 1 Access Point and 2 Stations using <code>WIFI_STANDARD_80211n</code> and <code>ConstantRateWifiManager</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create <code>YansWifiChannelHelper::Default()</code> and bind it to <code>YansWifiPhyHelper</code>.</li>
        <li>Configure <code>WifiHelper wifi; wifi.SetStandard (WIFI_STANDARD_80211n);</code>.</li>
        <li>Configure <code>WifiMacHelper</code> for <code>StaWifiMac</code> and <code>ApWifiMac</code> sharing SSID <code>"ns3-wifi4"</code>.</li>
        <li>Install Wi-Fi devices on <code>staNodes</code> (2 nodes) and <code>apNode</code> (1 node).</li>
      </ul>
    `,
    constraints: [
      "Must set WIFI_STANDARD_80211n",
      "Must connect YansWifiChannelHelper to YansWifiPhyHelper",
      "Must install both ApWifiMac and StaWifiMac"
    ],
    concept: {
      diagram: `
YansWifiChannelHelper ──► YansWifiPhyHelper (Radio / RF)
                                 │
WifiHelper (802.11n) ────► WifiMacHelper (ApWifiMac / StaWifiMac)
                                 │
                          wifi.Install(phy, mac, nodes)`,
      explanation: "Every ns-3 Wi-Fi simulation follows this exact 4-layer recipe: Channel -> PHY -> MAC -> Install (+ Mobility!)."
    },
    testCases: [
      { title: "802.11n Standard & Channel", tag: "PHY", description: "Verifies WIFI_STANDARD_80211n and YansWifiChannelHelper." },
      { title: "AP & STA MAC Configuration", tag: "MAC", description: "Verifies ApWifiMac, StaWifiMac, and Ssid installation." }
    ],
    hints: [
      { tier: 1, title: "Binding Channel to PHY", content: "<code>YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();</code><br><code>YansWifiPhyHelper phy; phy.SetChannel (channel.Create ());</code>" },
      { tier: 2, title: "Setting AP & STA MAC", content: "Use <code>mac.SetType (\"ns3::StaWifiMac\", \"Ssid\", SsidValue (ssid));</code> and then switch to <code>\"ns3::ApWifiMac\"</code> for the AP." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer staNodes, apNode;
  staNodes.Create (2);
  apNode.Create (1);

  // TODO: 1. Create YansWifiChannelHelper::Default() and attach to YansWifiPhyHelper

  // TODO: 2. Configure WifiHelper with WIFI_STANDARD_80211n

  // TODO: 3. Configure WifiMacHelper with Ssid("ns3-wifi4") for StaWifiMac & ApWifiMac and Install

  MobilityHelper mobility;
  mobility.SetMobilityModel ("ns3::ConstantPositionMobilityModel");
  mobility.Install (apNode);
  mobility.Install (staNodes);

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "AP (802.11n)", x: 170, y: 90, type: "ap" },
        { id: 1, label: "STA 1", x: 90, y: 195, type: "sta" },
        { id: 2, label: "STA 2", x: 250, y: 195, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "802.11n", color: "#38bdf8" },
        { from: 0, to: 2, type: "wifi", label: "802.11n", color: "#38bdf8" }
      ]
    }
  },
  {
    id: "ns3-39-hybrid-wifi-csma",
    number: "35",
    title: "Classic Hybrid Wi-Fi + Wired (third.cc)",
    track: "Track 4: Wireless & Mobility",
    difficulty: "medium",
    points: 360,
    tags: ["third.cc", "Hybrid", "Wi-Fi", "CSMA", "P2P"],
    story: "This is the famous 'third.cc' capstone from the official ns-3 tutorial! A wireless Wi-Fi network (AP + mobile STAs) bridges over a Point-to-Point WAN link to a wired CSMA Ethernet LAN.",
    description: `
      <h2>The Objective</h2>
      <p>Combine all three network types—<strong>Wi-Fi</strong>, <strong>Point-to-Point</strong>, and <strong>CSMA</strong>—with <code>p2pNodes.Get(0)</code> acting as the Wi-Fi Access Point and <code>p2pNodes.Get(1)</code> bridging into the CSMA LAN.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create <code>p2pNodes.Create(2)</code>; assign <code>wifiApNode = p2pNodes.Get(0)</code> and add <code>p2pNodes.Get(1)</code> to <code>csmaNodes</code>.</li>
        <li>Install <code>PointToPointHelper</code>, <code>CsmaHelper</code>, and <code>WifiHelper</code> (with 3 STAs + 1 AP).</li>
        <li>Assign 3 subnets: <code>10.1.1.0/24</code> (P2P), <code>10.1.2.0/24</code> (CSMA), and <code>10.1.3.0/24</code> (Wi-Fi).</li>
        <li>Populate routing with <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables()</code>.</li>
      </ul>
    `,
    constraints: [
      "Must combine PointToPointHelper, CsmaHelper, and WifiHelper",
      "Must assign 10.1.1.0, 10.1.2.0, and 10.1.3.0 subnets",
      "Must populate global routing tables"
    ],
    concept: {
      diagram: `
[STA 0..2] ~~ Wi-Fi (10.1.3.0) ~~ [AP / N0] ══ P2P (10.1.1.0) ══ [N1] ── CSMA (10.1.2.0) ── [LAN 0..2]`,
      explanation: "third.cc mirrors a real home/office router: your laptop connects via Wi-Fi to the AP, which routes traffic over a WAN link to wired servers."
    },
    testCases: [
      { title: "Tri-Technology Integration", tag: "Hybrid", description: "Verifies P2P, CSMA, and Wi-Fi helpers installed together." },
      { title: "3-Subnet Addressing & Routing", tag: "IPv4", description: "Verifies 10.1.1.0, 10.1.2.0, 10.1.3.0, and PopulateRoutingTables()." }
    ],
    hints: [
      { tier: 1, title: "Assigning 3 Subnets", content: "Call <code>address.SetBase()</code> three times: <code>10.1.1.0</code> for P2P, <code>10.1.2.0</code> for CSMA, and <code>10.1.3.0</code> for Wi-Fi." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/internet-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/csma-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer p2pNodes;
  p2pNodes.Create (2);

  NodeContainer csmaNodes;
  csmaNodes.Add (p2pNodes.Get (1));
  csmaNodes.Create (3);

  NodeContainer wifiStaNodes;
  wifiStaNodes.Create (3);
  NodeContainer wifiApNode = p2pNodes.Get (0);

  // TODO: 1. Install PointToPointHelper, CsmaHelper, and WifiHelper (ApWifiMac & StaWifiMac)

  // TODO: 2. Install MobilityHelper on wifiStaNodes & wifiApNode

  // TODO: 3. Install InternetStackHelper and assign 10.1.1.0, 10.1.2.0, and 10.1.3.0

  // TODO: 4. Populate global routing tables

  Simulator::Stop (Seconds (10.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "STA 1", ip: "10.1.3.1", x: 50, y: 80, type: "sta" },
        { id: 1, label: "STA 2", ip: "10.1.3.2", x: 50, y: 200, type: "sta" },
        { id: 2, label: "Wi-Fi AP", ip: "10.1.1.1", x: 135, y: 140, type: "ap" },
        { id: 3, label: "CSMA GW", ip: "10.1.1.2", x: 220, y: 140, type: "server" },
        { id: 4, label: "LAN Server", ip: "10.1.2.2", x: 300, y: 140, type: "host" }
      ],
      links: [
        { from: 0, to: 2, type: "wifi", label: "Wi-Fi", color: "#a855f7" },
        { from: 1, to: 2, type: "wifi", label: "Wi-Fi", color: "#a855f7" },
        { from: 2, to: 3, type: "p2p", label: "P2P", color: "#38bdf8" },
        { from: 3, to: 4, type: "csma", label: "CSMA", color: "#10b981" }
      ]
    }
  },
  {
    id: "ns3-40-wifi-rts-cts",
    number: "36",
    title: "Hidden Terminal Mitigation: RTS/CTS",
    track: "Track 4: Wireless & Mobility",
    difficulty: "medium",
    points: 370,
    tags: ["RTS/CTS", "Hidden Terminal", "WifiRemoteStationManager", "CSMA/CA"],
    story: "When two Wi-Fi stations are out of range of each other but both transmit to a central AP, their frames collide—the classic Hidden Terminal Problem. Enabling RTS/CTS handshaking reserves the wireless medium before sending data.",
    description: `
      <h2>The Objective</h2>
      <p>Enable <strong>RTS/CTS protection</strong> globally for all frames larger than <strong>0 bytes</strong> using <code>Config::SetDefault</code> on <code>ns3::WifiRemoteStationManager::RtsCtsThreshold</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Set <code>Config::SetDefault ("ns3::WifiRemoteStationManager::RtsCtsThreshold", StringValue ("0"));</code> (or <code>UintegerValue(0)</code>).</li>
        <li>Place 3 wireless nodes in a line: STA A at <code>(0, 0)</code>, AP at <code>(50, 0)</code>, and STA B at <code>(100, 0)</code> using <code>ListPositionAllocator</code>.</li>
        <li>Install <code>WifiHelper</code> and <code>MobilityHelper</code>.</li>
      </ul>
    `,
    constraints: [
      "Must set WifiRemoteStationManager::RtsCtsThreshold via Config::SetDefault",
      "Must configure 3 wireless nodes with ListPositionAllocator"
    ],
    concept: {
      diagram: `
[STA A (0m)] ── RTS ──► [AP (50m)] ◄── (cannot hear STA A) ── [STA B (100m)]
             ◄── CTS ──            ── CTS (sets NAV timer!) ──►`,
      explanation: "When the AP replies with CTS, both STA A and STA B hear it. STA B sets its Network Allocation Vector (NAV) and stays silent while STA A transmits."
    },
    testCases: [
      { title: "RTS/CTS Threshold Configuration", tag: "MAC", description: "Verifies RtsCtsThreshold configured via Config::SetDefault." },
      { title: "3-Node Hidden Terminal Layout", tag: "Mobility", description: "Verifies ListPositionAllocator & WifiHelper setup." }
    ],
    hints: [
      { tier: 1, title: "Enabling RTS/CTS", content: "<code>Config::SetDefault (\"ns3::WifiRemoteStationManager::RtsCtsThreshold\", StringValue (\"0\"));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // TODO: 1. Enable RTS/CTS via Config::SetDefault("ns3::WifiRemoteStationManager::RtsCtsThreshold", StringValue("0"))

  NodeContainer nodes;
  nodes.Create (3);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211n);
  WifiMacHelper mac;
  mac.SetType ("ns3::AdhocWifiMac");
  wifi.Install (phy, mac, nodes);

  // TODO: 2. Place nodes at (0,0), (50,0), and (100,0) using ListPositionAllocator & MobilityHelper

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-adhoc",
      nodes: [
        { id: 0, label: "STA A (0m)", x: 55, y: 140, type: "sta" },
        { id: 1, label: "AP (50m)", x: 170, y: 140, type: "ap" },
        { id: 2, label: "STA B (100m)", x: 285, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "RTS/CTS", color: "#f59e0b", active: true },
        { from: 1, to: 2, type: "wifi", label: "NAV Silent", color: "#38bdf8" }
      ]
    }
  },
  {
    id: "ns3-41-wifi6-80211ax",
    number: "37",
    title: "Wi-Fi 6 (802.11ax HE): 80 MHz & HeMcs7",
    track: "Track 4: Wireless & Mobility",
    difficulty: "hard",
    points: 410,
    tags: ["Wi-Fi 6", "802.11ax", "HE", "HeMcs7", "80MHz"],
    story: "Wi-Fi 6 (IEEE 802.11ax / High Efficiency) is the bridge between legacy Wi-Fi and Wi-Fi 7/8—introducing OFDMA, 1024-QAM, and 80/160 MHz channels in the 5 GHz band.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an IEEE <strong>802.11ax (Wi-Fi 6)</strong> Infrastructure BSS operating on an <strong>80 MHz</strong> channel in the 5 GHz band with fixed <code>HeMcs7</code> data rate.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Set <code>wifi.SetStandard (WIFI_STANDARD_80211ax);</code>.</li>
        <li>Configure <code>ConstantRateWifiManager</code> with <code>DataMode</code> = <code>StringValue ("HeMcs7")</code>.</li>
        <li>Configure PHY <code>ChannelSettings</code> to <code>"{0, 80, BAND_5GHZ, 0}"</code>.</li>
        <li>Install <code>ApWifiMac</code> and <code>StaWifiMac</code> with Mobility.</li>
      </ul>
    `,
    constraints: [
      "Must use WIFI_STANDARD_80211ax",
      "Must configure HeMcs7 DataMode",
      "Must set 80 MHz BAND_5GHZ ChannelSettings"
    ],
    concept: {
      diagram: `
Wi-Fi 4 (802.11n) ──► Wi-Fi 6 (802.11ax HE, 80 MHz, 1024-QAM) ──► Wi-Fi 7 (802.11be EHT)`,
      explanation: "In ns-3.45, ChannelSettings uses the 4-tuple {channelNumber, channelWidthMHz, band, primary20Index}, making 80 MHz 5 GHz configuration clean and explicit."
    },
    testCases: [
      { title: "802.11ax HE Standard", tag: "Wi-Fi 6", description: "Verifies WIFI_STANDARD_80211ax and HeMcs7." },
      { title: "80 MHz 5 GHz Channel", tag: "Spectrum", description: "Verifies ChannelSettings with 80 MHz and BAND_5GHZ." }
    ],
    hints: [
      { tier: 1, title: "Setting HeMcs7", content: "<code>wifi.SetRemoteStationManager (\"ns3::ConstantRateWifiManager\", \"DataMode\", StringValue (\"HeMcs7\"));</code>" },
      { tier: 2, title: "Setting 80 MHz Channel", content: "<code>phy.Set (\"ChannelSettings\", StringValue (\"{0, 80, BAND_5GHZ, 0}\"));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNode, staNodes;
  apNode.Create (1);
  staNodes.Create (2);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  // TODO: 1. Set phy ChannelSettings to "{0, 80, BAND_5GHZ, 0}"

  // TODO: 2. Configure WifiHelper with WIFI_STANDARD_80211ax and HeMcs7

  // TODO: 3. Install ApWifiMac and StaWifiMac with MobilityHelper

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "Wi-Fi 6 AP", x: 170, y: 85, type: "ap" },
        { id: 1, label: "HE STA 1", x: 85, y: 195, type: "sta" },
        { id: 2, label: "HE STA 2", x: 255, y: 195, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "80MHz HeMcs7", color: "#38bdf8", active: true },
        { from: 0, to: 2, type: "wifi", label: "80MHz HeMcs7", color: "#38bdf8", active: true }
      ]
    }
  },
  {
    id: "ns3-42-wifi-multi-ap-bss-color",
    number: "38",
    title: "Multi-AP Wi-Fi & BSS Coloring (OBSS)",
    track: "Track 4: Wireless & Mobility",
    difficulty: "hard",
    points: 430,
    tags: ["Multi-AP", "BSS Color", "HeConfiguration", "OBSS", "802.11ax"],
    story: "In dense apartments and campuses, overlapping Access Points (OBSS) slow each other down. Wi-Fi 6 introduced BSS Coloring—a 6-bit tag in the PHY header—so STAs instantly distinguish their own AP's frames from a neighbor's!",
    description: `
      <h2>The Objective</h2>
      <p>Deploy <strong>2 neighboring 802.11ax Access Points</strong> (BSS A with <code>Ssid("BSS-A")</code> and BSS B with <code>Ssid("BSS-B")</code>) and configure distinct <code>BssColor</code> values via <code>HeConfiguration</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Configure <code>WIFI_STANDARD_80211ax</code> with 2 AP nodes and 2 STA nodes.</li>
        <li>Configure distinct SSIDs (<code>"BSS-A"</code> and <code>"BSS-B"</code>) for the two Access Points.</li>
        <li>Assign <code>BssColor</code> via <code>HeConfiguration</code> (e.g., <code>UintegerValue (1)</code> and <code>UintegerValue (2)</code>).</li>
      </ul>
    `,
    constraints: [
      "Must deploy 2 APs with distinct SSIDs (BSS-A and BSS-B)",
      "Must use WIFI_STANDARD_80211ax",
      "Must configure BssColor attribute on HeConfiguration"
    ],
    concept: {
      diagram: `
[AP 1: Color=1] ~~~ [STA 1]        [AP 2: Color=2] ~~~ [STA 2]
   (BSS-A)           ◄── OBSS Spatial Reuse ──►           (BSS-B)`,
      explanation: "BSS Coloring lays the direct foundation for Wi-Fi 7 MLO and Wi-Fi 8 Coordinated Spatial Reuse (CoSR) in Track 5!"
    },
    testCases: [
      { title: "Dual-AP 802.11ax Topology", tag: "Multi-AP", description: "Verifies 2 APs with distinct SSIDs on 802.11ax." },
      { title: "BSS Color Tagging", tag: "HeConfig", description: "Verifies BssColor configured on HeConfiguration." }
    ],
    hints: [
      { tier: 1, title: "Accessing HeConfiguration", content: "<code>DynamicCast&lt;WifiNetDevice&gt; (apDevA.Get (0))-&gt;GetHeConfiguration ()-&gt;SetAttribute (\"BssColor\", UintegerValue (1));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNodes, staNodes;
  apNodes.Create (2);
  staNodes.Create (2);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211ax);

  // TODO: 1. Install ApWifiMac & StaWifiMac for "BSS-A" and "BSS-B"

  // TODO: 2. Configure BssColor = 1 on AP 0 and BssColor = 2 on AP 1 via GetHeConfiguration()

  MobilityHelper mobility;
  mobility.SetMobilityModel ("ns3::ConstantPositionMobilityModel");
  mobility.Install (apNodes);
  mobility.Install (staNodes);

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "AP 1 (Color 1)", x: 85, y: 85, type: "ap" },
        { id: 1, label: "STA 1", x: 85, y: 195, type: "sta" },
        { id: 2, label: "AP 2 (Color 2)", x: 255, y: 85, type: "ap" },
        { id: 3, label: "STA 2", x: 255, y: 195, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "BSS-A", color: "#38bdf8", active: true },
        { from: 2, to: 3, type: "wifi", label: "BSS-B", color: "#a855f7", active: true }
      ]
    }
  },

  // =========================================================================
  // TRACK 5: NEXT-GEN WI-FI 7 / 8 & ADVANCED WIRELESS RESEARCH
  // =========================================================================
  {
    id: "ns3-26-wifi7-mlo",
    number: "26",
    title: "Next-Gen Wireless: Wi-Fi 7 (802.11be) Multi-Link",
    track: "Track 5: Next-Gen Wi-Fi 7/8",
    difficulty: "hard",
    points: 500,
    tags: ["WiFi 7", "802.11be", "MLO", "EhtPhy", "Multi-Link Operation"],
    story: "In cutting-edge IEEE 802.11be (Wi-Fi 7), Multi-Link Operation (MLO) enables devices to aggregate multiple physical bands (2.4 GHz, 5 GHz, 6 GHz) concurrently.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an ns-3.45 IEEE 802.11be (EHT) network device with <code>WIFI_STANDARD_80211be</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 1 AP node and 1 STA node.</li>
        <li>Instantiate <code>WifiHelper wifi;</code> and set standard to <code>WIFI_STANDARD_80211be</code>.</li>
        <li>Attach default channel and phy.</li>
        <li>Install Multi-Link capable devices.</li>
      </ol>
    `,
    constraints: [
      "Standard must be WIFI_STANDARD_80211be."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="90" cy="80" r="24" fill="#1e293b" stroke="#a855f7" stroke-width="2"/>
          <text x="90" y="84" fill="#fff" font-size="10" text-anchor="middle">AP MLD</text>

          <line x1="120" y1="65" x2="280" y2="65" stroke="#38bdf8" stroke-width="3"/>
          <text x="200" y="58" fill="#38bdf8" font-size="9" text-anchor="middle">Link 1: 5 GHz</text>

          <line x1="120" y1="95" x2="280" y2="95" stroke="#10b981" stroke-width="3"/>
          <text x="200" y="112" fill="#10b981" font-size="9" text-anchor="middle">Link 2: 6 GHz</text>

          <circle cx="310" cy="80" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="310" y="84" fill="#fff" font-size="10" text-anchor="middle">Non-AP</text>
        </svg>
      `,
      explanation: `
        <p>In Wi-Fi 7, Multi-Link Devices (MLDs) manage several internal PHY instances under a shared MAC layer.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Standard Verification",
        tag: "STANDARD",
        description: "Validates WIFI_STANDARD_80211be is selected.",
        expected: "Standard == WIFI_STANDARD_80211be"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: MLO",
        content: "Multi-Link Operation aggregates 5 GHz and 6 GHz spectrum."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>wifi.SetStandard(WIFI_STANDARD_80211be);</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>WifiHelper wifi;
wifi.SetStandard(WIFI_STANDARD_80211be);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer ap, sta;
    ap.Create(1);
    sta.Create(1);

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211be);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());

    Ssid ssid = Ssid("TeslaWifi7");
    WifiMacHelper mac;
    mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid));
    wifi.Install(phy, mac, sta);

    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));
    wifi.Install(phy, mac, ap);

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer ap, sta;
  ap.Create (1);
  sta.Create (1);
  
  // 1. Configure WifiHelper with WIFI_STANDARD_80211be
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi7-mlo",
      nodes: [
        { id: 0, label: "AP MLD", ip: "192.168.0.1", x: 100, y: 140, type: "ap" },
        { id: 1, label: "STA MLD", ip: "192.168.0.2", x: 240, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi7", label: "MLO Dual Band", color: "#38bdf8" }
      ]
    }
  },

  // Challenge 27: Wi-Fi 7 320 MHz Bonding
  {
    id: "ns3-27-wifi7-320mhz",
    number: "27",
    title: "Spectral Dominance: Wi-Fi 7 (802.11be) 320 MHz",
    track: "Track 5: Next-Gen Wi-Fi 7/8",
    difficulty: "hard",
    points: 450,
    tags: ["WiFi 7", "320 MHz", "Channel Bonding", "EHT", "6 GHz Band"],
    story: "In Wi-Fi 7 (IEEE 802.11be), channel bandwidth doubles from 160 MHz to an ultra-wide 320 MHz in the pristine 6 GHz spectrum band.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an ns-3.45 IEEE 802.11be simulation utilizing <strong>320 MHz ultra-wide channel bonding</strong> in the 6 GHz band.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Configure <code>WifiHelper wifi; wifi.SetStandard(WIFI_STANDARD_80211be);</code>.</li>
        <li>Configure spectrum channel settings:
          <code>phy.Set("ChannelSettings", StringValue("{0, 320, BAND_6GHZ, 0}"));</code>
        </li>
      </ol>
    `,
    constraints: [
      "Must use WIFI_STANDARD_80211be.",
      "ChannelSettings must specify 320 MHz width in BAND_6GHZ."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="60" y="50" width="380" height="50" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
          <text x="250" y="80" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">Wi-Fi 7 Ultra-Wide 320 MHz Channel (6 GHz)</text>
        </svg>
      `,
      explanation: `
        <p>In ns-3.45, <code>ChannelSettings</code> attribute accepts <code>{channelNumber, channelWidth, band, primaryChannelIndex}</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "320 MHz Channel Width Configuration",
        tag: "PHY",
        description: "Validates 320 MHz width and BAND_6GHZ configuration.",
        expected: "320 MHz, BAND_6GHZ"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: 6 GHz Spectrum",
        content: "320 MHz channels only exist in 6 GHz."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>phy.Set(\"ChannelSettings\", StringValue(\"{0, 320, BAND_6GHZ, 0}\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>phy.Set("ChannelSettings", StringValue("{0, 320, BAND_6GHZ, 0}"));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211be);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());
    phy.Set("ChannelSettings", StringValue("{0, 320, BAND_6GHZ, 0}"));

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // 1. Set standard to WIFI_STANDARD_80211be
  // 2. Set ChannelSettings with 320 MHz in BAND_6GHZ
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi7-mlo",
      nodes: [
        { id: 0, label: "AP (320MHz)", x: 100, y: 140, type: "ap" },
        { id: 1, label: "STA (4096-QAM)", x: 260, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi7", label: "320 MHz Bonded (6GHz)", color: "#38bdf8" }
      ]
    }
  },

  // Challenge 28: Dynamic Rate Adaptation: Minstrel-HT
  {
    id: "ns3-28-rate-control",
    number: "28",
    title: "Dynamic Rate Adaptation: Minstrel-HT",
    track: "Track 5: Next-Gen Wi-Fi 7/8",
    difficulty: "hard",
    points: 420,
    tags: ["MinstrelHtWifiManager", "RateControl", "MCS Selection", "Auto-Rate"],
    story: "In wireless systems, as distance or channel noise changes, devices automatically downshift modulation schemes (e.g., from 4096-QAM down to BPSK). The industry gold standard auto-rate algorithm used in Linux and ns-3 is Minstrel-HT.",
    description: `
      <h2>The Objective</h2>
      <p>Configure the Wi-Fi RemoteStationManager to use <code>ns3::MinstrelHtWifiManager</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Instantiate <code>WifiHelper wifi;</code>.</li>
        <li>Set the remote station manager:
          <code>wifi.SetRemoteStationManager("ns3::MinstrelHtWifiManager");</code>
        </li>
      </ol>
    `,
    constraints: [
      "Must call wifi.SetRemoteStationManager with 'ns3::MinstrelHtWifiManager'."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="100" y="45" width="300" height="70" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="70" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">MinstrelHtWifiManager</text>
          <text x="250" y="90" fill="#10b981" font-size="10" text-anchor="middle">Dynamic Multi-Rate Sampling & Exponential Moving Average</text>
        </svg>
      `,
      explanation: `
        <p>Minstrel-HT probes candidate Modulation and Coding Schemes (MCS) at 10% sample rates to find the optimal throughput rate.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Minstrel-HT Manager Selection",
        tag: "RATE_CONTROL",
        description: "Checks that SetRemoteStationManager is set to ns3::MinstrelHtWifiManager.",
        expected: "wifi.SetRemoteStationManager(\"ns3::MinstrelHtWifiManager\")"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Auto-Rate",
        content: "Minstrel-HT prevents packet loss by dropping rate when channel conditions worsen."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>wifi.SetRemoteStationManager(\"ns3::MinstrelHtWifiManager\");</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>wifi.SetRemoteStationManager("ns3::MinstrelHtWifiManager");</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211ax);
    wifi.SetRemoteStationManager("ns3::MinstrelHtWifiManager");

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  WifiHelper wifi;
  // 1. Set RemoteStationManager to "ns3::MinstrelHtWifiManager"
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-bss",
      nodes: [
        { id: 0, label: "Minstrel AP", x: 100, y: 140, type: "ap" },
        { id: 1, label: "STA Client", x: 240, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "Minstrel Rate Control", color: "#10b981" }
      ]
    }
  },

  // Challenge 29: The Wi-Fi 8 Frontier: Coordinated Spatial Reuse
  {
    id: "ns3-29-wifi8-cosr",
    number: "29",
    title: "The Wi-Fi 8 Frontier: Coordinated Spatial Reuse",
    track: "Track 5: Next-Gen Wi-Fi 7/8",
    difficulty: "hard",
    points: 500,
    tags: ["WiFi 8", "802.11bn", "CoSR", "Multi-AP", "Ultra High Reliability"],
    story: "In upcoming IEEE 802.11bn (Wi-Fi 8 / Ultra High Reliability - UHR), raw speed takes a backseat to extreme reliability and deterministic latency. The cornerstone technology is Coordinated Spatial Reuse (CoSR): neighboring Access Points coordinate their transmit power to allow parallel transmissions without colliding.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a multi-BSS simulation prototyping <strong>Coordinated Spatial Reuse (CoSR)</strong> with OBSS/PD threshold adjustment.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create two independent BSS cells: AP1+STA1 (BSS A) and AP2+STA2 (BSS B).</li>
        <li>Set both BSS cells to operate on the same wireless channel frequency.</li>
        <li>Configure the spatial reuse threshold attribute <code>"ObssPdLevel"</code> on the PHY to <code>DoubleValue(-72.0)</code> dBm.</li>
        <li>Verify concurrent operation across both BSS cells.</li>
      </ol>
    `,
    constraints: [
      "Must configure two overlapping BSS cells.",
      "ObssPdLevel threshold must be configured to -72.0 dBm."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <circle cx="140" cy="80" r="60" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" stroke-dasharray="3,3"/>
          <text x="140" y="35" fill="#38bdf8" font-size="9" font-weight="bold" text-anchor="middle">BSS A (AP1)</text>

          <circle cx="280" cy="80" r="60" fill="rgba(168, 85, 247, 0.08)" stroke="#a855f7" stroke-dasharray="3,3"/>
          <text x="280" y="35" fill="#a855f7" font-size="9" font-weight="bold" text-anchor="middle">BSS B (AP2)</text>

          <rect x="150" y="115" width="120" height="20" fill="#0f172a" stroke="#10b981" rx="4"/>
          <text x="210" y="129" fill="#10b981" font-size="8" font-weight="bold" text-anchor="middle">CoSR: -72 dBm OBSS/PD</text>
        </svg>
      `,
      explanation: `
        <p>In legacy Wi-Fi, if AP1 senses any energy above -82 dBm from AP2, it defers. In Wi-Fi 8 CoSR, AP1 raises its threshold to -72 dBm, transmitting concurrently with controlled power.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Dual BSS Setup",
        tag: "TOPOLOGY",
        description: "Checks that 2 APs and 2 STAs are allocated across 2 BSSs.",
        expected: "2 BSSs allocated"
      },
      {
        id: "tc2",
        title: "OBSS/PD Spatial Reuse Threshold",
        tag: "SPATIAL_REUSE",
        description: "Validates ObssPdLevel set to -72.0 dBm.",
        expected: "ObssPdLevel == -72.0 dBm"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Spatial Reuse",
        content: "CoSR enables two neighboring Wi-Fi cells on the same frequency to transmit concurrently."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>phy.Set(\"ObssPdLevel\", DoubleValue(-72.0));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>phy.Set("ObssPdLevel", DoubleValue(-72.0));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer apNodes, staNodes;
    apNodes.Create(2);
    staNodes.Create(2);

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211be);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());
    phy.Set("ObssPdLevel", DoubleValue(-72.0));

    WifiMacHelper mac;
    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(Ssid("BSS-A")));
    wifi.Install(phy, mac, apNodes.Get(0));

    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(Ssid("BSS-B")));
    wifi.Install(phy, mac, apNodes.Get(1));

    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNodes, staNodes;
  apNodes.Create (2);
  staNodes.Create (2);
  
  // 1. Setup YansWifiChannel & YansWifiPhy
  // 2. Set "ObssPdLevel" attribute to -72.0 dBm
  // 3. Configure BSS-A and BSS-B
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi8-cosr",
      nodes: [
        { id: 0, label: "AP 1 (BSS A)", ip: "192.168.1.1", x: 80, y: 140, type: "ap" },
        { id: 1, label: "STA 1", ip: "192.168.1.2", x: 140, y: 140, type: "sta" },
        { id: 2, label: "AP 2 (BSS B)", ip: "192.168.2.1", x: 240, y: 140, type: "ap" },
        { id: 3, label: "STA 2", ip: "192.168.2.2", x: 300, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "BSS A", color: "#38bdf8" },
        { from: 2, to: 3, type: "wifi", label: "BSS B", color: "#a855f7" }
      ]
    }
  },

  // =========================================================================
  // TRACK 6: OFFICIAL ns-3.45 WI-FI LABS (examples/wireless/*.cc)
  // =========================================================================
  {
    id: "ns3-43-wifi-adhoc-grid-olsr",
    number: "43",
    title: "Ad-hoc Grid & OLSR Mesh Routing",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 320,
    tags: ["wifi-simple-adhoc-grid.cc", "OLSR", "GridPositionAllocator", "Adhoc"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-simple-adhoc-grid.cc'. Arrange 25 wireless nodes in a 5x5 2D grid and run OLSR (Optimized Link State Routing) so packets multi-hop across the ad-hoc mesh!",
    description: `
      <h2>The Objective</h2>
      <p>Build a 5×5 multi-hop Wi-Fi Ad-hoc grid using <code>GridPositionAllocator</code> and enable proactive mesh routing with <code>OlsrHelper</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Configure <code>WifiMacHelper</code> with <code>"ns3::AdhocWifiMac"</code>.</li>
        <li>Position 25 nodes in a 5×5 grid using <code>mobility.SetPositionAllocator ("ns3::GridPositionAllocator", ...)</code>.</li>
        <li>Attach <code>OlsrHelper olsr;</code> to <code>InternetStackHelper</code> via <code>internet.SetRoutingHelper (olsr);</code>.</li>
      </ul>
    `,
    constraints: [
      "Must use AdhocWifiMac",
      "Must use GridPositionAllocator",
      "Must attach OlsrHelper via SetRoutingHelper()"
    ],
    concept: {
      diagram: `
[N00]──[N01]──[N02]──[N03]──[N04]
  │      │      │      │      │
[N05]──[N06]──[N07]──[N08]──[N09]   OLSR builds multi-hop routes
  │      │      │      │      │     across 5x5 GridPositionAllocator`,
      explanation: "In multi-hop ad-hoc meshes, corner nodes cannot reach each other directly. OLSR exchanges HELLO and TC messages so intermediate nodes forward packets hop-by-hop."
    },
    testCases: [
      { title: "Ad-hoc Grid Positioning", tag: "Mobility", description: "Verifies AdhocWifiMac and GridPositionAllocator." },
      { title: "OLSR Routing Integration", tag: "Routing", description: "Verifies OlsrHelper attached via SetRoutingHelper()." }
    ],
    hints: [
      { tier: 1, title: "Attaching OLSR to InternetStack", content: "<code>OlsrHelper olsr; Ipv4ListRoutingHelper list; list.Add (olsr, 0); internet.SetRoutingHelper (list);</code> (or <code>internet.SetRoutingHelper (olsr);</code>)." }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"
#include "ns3/internet-module.h"
#include "ns3/olsr-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer c;
  c.Create (25);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211b);
  WifiMacHelper wifiMac;
  // TODO: 1. Set wifiMac to "ns3::AdhocWifiMac" and install on c

  MobilityHelper mobility;
  // TODO: 2. Configure "ns3::GridPositionAllocator" (GridWidth=5, DeltaX=500, DeltaY=500) and Install(c)

  // TODO: 3. Create OlsrHelper olsr, bind via internet.SetRoutingHelper(olsr), and install InternetStackHelper

  Simulator::Stop (Seconds (30.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-adhoc",
      nodes: [
        { id: 0, label: "N0 (0,0)", x: 75, y: 80, type: "sta" },
        { id: 1, label: "N1 (1,0)", x: 170, y: 80, type: "sta" },
        { id: 2, label: "N2 (2,0)", x: 265, y: 80, type: "sta" },
        { id: 3, label: "N5 (0,1)", x: 75, y: 195, type: "sta" },
        { id: 4, label: "N6 (1,1)", x: 170, y: 195, type: "sta" },
        { id: 5, label: "N7 (2,1)", x: 265, y: 195, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "OLSR", color: "#38bdf8" },
        { from: 1, to: 2, type: "wifi", label: "OLSR", color: "#38bdf8" },
        { from: 0, to: 3, type: "wifi", label: "OLSR", color: "#38bdf8" },
        { from: 1, to: 4, type: "wifi", label: "OLSR", color: "#38bdf8" },
        { from: 3, to: 4, type: "wifi", label: "OLSR", color: "#10b981", active: true },
        { from: 4, to: 5, type: "wifi", label: "OLSR", color: "#10b981", active: true }
      ]
    }
  },
  {
    id: "ns3-44-wifi-tcp-perf",
    number: "44",
    title: "TCP over Wi-Fi Throughput Benchmark",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 330,
    tags: ["wifi-tcp.cc", "TCP", "SegmentSize", "PacketSinkHelper", "OnOffHelper"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-tcp.cc'. Measure real TCP throughput over an 802.11n Infrastructure BSS by tuning TCP SegmentSize (1448 bytes) and driving saturated TCP traffic with OnOffHelper + PacketSinkHelper.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a TCP sender and receiver over an <strong>802.11n Wi-Fi link</strong> with <code>TcpSocket::SegmentSize</code> = <code>1448</code> bytes using <code>PacketSinkHelper</code> and <code>OnOffHelper</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Set <code>Config::SetDefault ("ns3::TcpSocket::SegmentSize", UintegerValue (1448));</code>.</li>
        <li>Configure <code>WIFI_STANDARD_80211n</code> with 1 AP and 1 STA.</li>
        <li>Install <code>PacketSinkHelper ("ns3::TcpSocketFactory", ...)</code> on the AP and <code>OnOffHelper ("ns3::TcpSocketFactory", ...)</code> on the STA.</li>
      </ul>
    `,
    constraints: [
      "Must set TcpSocket::SegmentSize to 1448",
      "Must use ns3::TcpSocketFactory with PacketSinkHelper and OnOffHelper",
      "Must configure WIFI_STANDARD_80211n"
    ],
    concept: {
      diagram: `
[STA: OnOffHelper (TCP)] ═══ 802.11n RF (MSS=1448B) ═══► [AP: PacketSinkHelper]`,
      explanation: "TCP over Wi-Fi interacts heavily with MAC retries and A-MPDU aggregation. Matching SegmentSize (1448B) avoids IP fragmentation over 1500B wireless frames."
    },
    testCases: [
      { title: "TCP SegmentSize Tuning", tag: "TCP", description: "Verifies TcpSocket::SegmentSize set to 1448." },
      { title: "TCP over Wi-Fi Applications", tag: "Apps", description: "Verifies PacketSinkHelper & OnOffHelper using TcpSocketFactory over 802.11n." }
    ],
    hints: [
      { tier: 1, title: "Configuring TcpSocketFactory", content: "<code>PacketSinkHelper sinkHelper (\"ns3::TcpSocketFactory\", InetSocketAddress (Ipv4Address::GetAny (), 9));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/internet-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // TODO: 1. Set Config::SetDefault("ns3::TcpSocket::SegmentSize", UintegerValue(1448))

  NodeContainer apNode, staNode;
  apNode.Create (1);
  staNode.Create (1);

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211n);
  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  WifiMacHelper mac;
  Ssid ssid ("wifi-tcp");
  mac.SetType ("ns3::ApWifiMac", "Ssid", SsidValue (ssid));
  NetDeviceContainer apDev = wifi.Install (phy, mac, apNode);
  mac.SetType ("ns3::StaWifiMac", "Ssid", SsidValue (ssid));
  NetDeviceContainer staDev = wifi.Install (phy, mac, staNode);

  // TODO: 2. Install PacketSinkHelper ("ns3::TcpSocketFactory", ...) on apNode
  //          and OnOffHelper ("ns3::TcpSocketFactory", ...) on staNode

  Simulator::Stop (Seconds (10.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "STA (TCP Tx)", ip: "10.0.0.2", x: 80, y: 140, type: "sta" },
        { id: 1, label: "AP (PacketSink)", ip: "10.0.0.1", x: 260, y: 140, type: "ap" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "TCP MSS=1448B", color: "#10b981", active: true }
      ]
    }
  },
  {
    id: "ns3-45-wifi-wired-bridging",
    number: "45",
    title: "L2 Wi-Fi-to-Ethernet Bridging",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 340,
    tags: ["wifi-wired-bridging.cc", "BridgeHelper", "AP", "CSMA", "Layer 2"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-wired-bridging.cc'. Real enterprise Access Points don't route at Layer 3—they bridge Wi-Fi frames directly onto the wired Ethernet LAN at Layer 2 using BridgeHelper!",
    description: `
      <h2>The Objective</h2>
      <p>Bridge an Access Point's <code>ApWifiMac</code> device and its <code>CsmaNetDevice</code> together on the same Layer-2 broadcast domain using <code>BridgeHelper</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Install <code>CsmaHelper</code> on the backbone nodes (including the AP) and <code>WifiHelper</code> (<code>ApWifiMac</code> / <code>StaWifiMac</code>) on the AP + STAs.</li>
        <li>Instantiate <code>BridgeHelper bridge;</code>.</li>
        <li>Call <code>bridge.Install (apNode.Get (0), NetDeviceContainer (apWifiDev, apCsmaDev));</code> so both wired and wireless hosts share one subnet (<code>192.168.0.0/24</code>).</li>
      </ul>
    `,
    constraints: [
      "Must combine CsmaHelper, WifiHelper, and BridgeHelper",
      "Must call bridge.Install() on the AP node combining Wi-Fi & CSMA devices"
    ],
    concept: {
      diagram: `
[STA 0] ~~ Wi-Fi ~~ [AP + BridgeHelper (L2)] ── CSMA ── [Wired Host]
  192.168.0.3         (Transparent L2 Bridge)            192.168.0.1`,
      explanation: "With BridgeHelper, wireless STAs and wired CSMA hosts live in the exact same IPv4 subnet (192.168.0.0/24) without needing Layer-3 IP routing!"
    },
    testCases: [
      { title: "Hybrid AP Devices", tag: "L2", description: "Verifies CsmaHelper and ApWifiMac/StaWifiMac setup." },
      { title: "BridgeHelper L2 Binding", tag: "Bridge", description: "Verifies BridgeHelper::Install() binds AP Wi-Fi & CSMA ports." }
    ],
    hints: [
      { tier: 1, title: "Installing the L2 Bridge", content: "<code>BridgeHelper bridge; bridge.Install (apNode.Get (0), NetDeviceContainer (apWifiDev, apCsmaDev));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/bridge-module.h"
#include "ns3/csma-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer backboneNodes, staNodes;
  backboneNodes.Create (2); // Node 0 = Wired Host, Node 1 = AP Bridge
  staNodes.Create (2);

  CsmaHelper csma;
  NetDeviceContainer csmaDevs = csma.Install (backboneNodes);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());
  WifiHelper wifi;
  WifiMacHelper mac;
  Ssid ssid ("ns3-bridged-lan");

  mac.SetType ("ns3::ApWifiMac", "Ssid", SsidValue (ssid));
  NetDeviceContainer apDev = wifi.Install (phy, mac, backboneNodes.Get (1));
  mac.SetType ("ns3::StaWifiMac", "Ssid", SsidValue (ssid));
  NetDeviceContainer staDevs = wifi.Install (phy, mac, staNodes);

  // TODO: 1. Create BridgeHelper bridge and install on backboneNodes.Get(1)
  //          bridging apDev.Get(0) and csmaDevs.Get(1)

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "STA 1", ip: "192.168.0.2", x: 60, y: 90, type: "sta" },
        { id: 1, label: "STA 2", ip: "192.168.0.3", x: 60, y: 195, type: "sta" },
        { id: 2, label: "AP Bridge", x: 170, y: 140, type: "ap" },
        { id: 3, label: "Wired LAN", ip: "192.168.0.1", x: 280, y: 140, type: "server" }
      ],
      links: [
        { from: 0, to: 2, type: "wifi", label: "Wi-Fi", color: "#38bdf8" },
        { from: 1, to: 2, type: "wifi", label: "Wi-Fi", color: "#38bdf8" },
        { from: 2, to: 3, type: "csma", label: "L2 Bridge", color: "#10b981", active: true }
      ]
    }
  },
  {
    id: "ns3-46-wifi-timing-attrs",
    number: "46",
    title: "Wi-Fi MAC/PHY Timing: Slot, SIFS & PIFS",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 350,
    tags: ["wifi-timing-attributes.cc", "Slot", "Sifs", "Pifs", "Config::Set"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-timing-attributes.cc'. Long-distance outdoor Wi-Fi links fail with default 9µs slots because propagation delay exceeds the slot time. Tune Slot, SIFS, and PIFS directly via ns-3 Config paths!",
    description: `
      <h2>The Objective</h2>
      <p>Override the Wi-Fi PHY timing attributes <code>Slot</code> (<code>9µs</code>), <code>Sifs</code> (<code>10µs</code>), and <code>Pifs</code> (<code>19µs</code>) across all Wi-Fi devices using <code>Config::Set()</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Use <code>Config::Set ("/NodeList/*/DeviceList/*/$ns3::WifiNetDevice/Phy/Slot", TimeValue (MicroSeconds (9)));</code>.</li>
        <li>Also configure <code>Phy/Sifs</code> (<code>MicroSeconds (10)</code>) and <code>Phy/Pifs</code> (<code>MicroSeconds (19)</code>).</li>
      </ul>
    `,
    constraints: [
      "Must call Config::Set() for Phy/Slot, Phy/Sifs, and Phy/Pifs",
      "Must pass TimeValue(MicroSeconds(...))"
    ],
    concept: {
      diagram: `
|<── Data Frame ──>|<─ SIFS (10µs) ─>|<─ ACK ─>|<─ DIFS (SIFS + 2×Slot) ─>|`,
      explanation: "DIFS = SIFS + 2 × Slot, and PIFS = SIFS + Slot. Adjusting these timing constants via Config::Set lets researchers simulate long-range outdoor 802.11 links."
    },
    testCases: [
      { title: "Slot & SIFS Config Paths", tag: "Timing", description: "Verifies Config::Set on Phy/Slot and Phy/Sifs with MicroSeconds()." },
      { title: "PIFS Config Path", tag: "Timing", description: "Verifies Config::Set on Phy/Pifs." }
    ],
    hints: [
      { tier: 1, title: "Exact ns-3.45 Config Path", content: "<code>Config::Set (\"/NodeList/*/DeviceList/*/$ns3::WifiNetDevice/Phy/Slot\", TimeValue (MicroSeconds (9)));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNode, staNode;
  apNode.Create (1);
  staNode.Create (1);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());
  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211n);
  WifiMacHelper mac;
  Ssid ssid ("timing-test");
  mac.SetType ("ns3::ApWifiMac", "Ssid", SsidValue (ssid));
  wifi.Install (phy, mac, apNode);
  mac.SetType ("ns3::StaWifiMac", "Ssid", SsidValue (ssid));
  wifi.Install (phy, mac, staNode);

  // TODO: 1. Call Config::Set() for Phy/Slot = MicroSeconds(9)

  // TODO: 2. Call Config::Set() for Phy/Sifs = MicroSeconds(10)

  // TODO: 3. Call Config::Set() for Phy/Pifs = MicroSeconds(19)

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "AP (9µs Slot)", x: 85, y: 140, type: "ap" },
        { id: 1, label: "STA (10µs SIFS)", x: 255, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "Slot/SIFS/PIFS", color: "#f59e0b", active: true }
      ]
    }
  },
  {
    id: "ns3-47-wifi-80211e-txop",
    number: "47",
    title: "802.11e QoS & EDCA TXOP Limits",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 360,
    tags: ["wifi-80211e-txop.cc", "QoS", "EDCA", "TxopLimit", "802.11e"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-80211e-txop.cc'. With IEEE 802.11e QoS enabled, a station that wins the channel can send a burst of back-to-back frames within a single TXOP (Transmission Opportunity) window!",
    description: `
      <h2>The Objective</h2>
      <p>Enable <strong>802.11e QoS</strong> (<code>QosSupported = true</code>) on <code>ApWifiMac</code> & <code>StaWifiMac</code> and configure a non-zero EDCA TXOP burst limit (<code>3008µs</code>) using <code>SetTxopLimit()</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Set <code>"QosSupported", BooleanValue (true)</code> in <code>mac.SetType(...)</code>.</li>
        <li>Retrieve the EDCA queue pointer via <code>GetAttribute ("BE_Txop", ptr)</code> and call <code>edca-&gt;SetTxopLimit (MicroSeconds (3008));</code>.</li>
      </ul>
    `,
    constraints: [
      "Must enable QosSupported = BooleanValue(true)",
      "Must call SetTxopLimit(MicroSeconds(3008))"
    ],
    concept: {
      diagram: `
TXOP = 0µs    : [Backoff][Data 1][ACK] [Backoff][Data 2][ACK]
TXOP = 3008µs : [Backoff][Data 1][ACK][SIFS][Data 2][ACK][SIFS][Data 3][ACK]  (Burst!)`,
      explanation: "A non-zero TxopLimit eliminates repeated contention backoffs between consecutive frames, dramatically increasing channel utilization."
    },
    testCases: [
      { title: "802.11e QoS Enabled", tag: "QoS", description: "Verifies QosSupported set to BooleanValue(true)." },
      { title: "EDCA TXOP Burst Limit", tag: "EDCA", description: "Verifies SetTxopLimit(MicroSeconds(3008)) configured." }
    ],
    hints: [
      { tier: 1, title: "Setting TXOP Limit", content: "<code>PointerValue ptr; dev-&gt;GetMac ()-&gt;GetAttribute (\"BE_Txop\", ptr); ptr.Get&lt;QosTxop&gt; ()-&gt;SetTxopLimit (MicroSeconds (3008));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNode, staNode;
  apNode.Create (1);
  staNode.Create (1);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());
  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211a);

  WifiMacHelper mac;
  Ssid ssid ("qos-txop");
  // TODO: 1. Enable "QosSupported", BooleanValue(true) on ApWifiMac and StaWifiMac

  // TODO: 2. Retrieve BE_Txop and call edca->SetTxopLimit(MicroSeconds(3008))

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "QoS AP", x: 85, y: 140, type: "ap" },
        { id: 1, label: "QoS STA", x: 255, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "TXOP 3008µs Burst", color: "#a855f7", active: true }
      ]
    }
  },
  {
    id: "ns3-48-wifi-multi-tos",
    number: "48",
    title: "Multi-TOS / DSCP Traffic Prioritization",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 360,
    tags: ["wifi-multi-tos.cc", "TOS", "DSCP", "EDCA", "Voice/Video"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-multi-tos.cc'. How does Wi-Fi prioritize a Zoom voice call over a background file download? By mapping IPv4 Type-of-Service (TOS) values onto 4 EDCA hardware queues: AC_VO, AC_VI, AC_BE, and AC_BK!",
    description: `
      <h2>The Objective</h2>
      <p>Tag two concurrent <code>OnOffHelper</code> flows with distinct IPv4 <code>Tos</code> attributes: <strong>Best Effort</strong> (<code>0x70</code>) and <strong>Voice</strong> (<code>0xc0</code>) over an 802.11n QoS network.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Configure an <code>OnOffHelper</code> flow with <code>SetAttribute ("Tos", UintegerValue (0x70))</code> (Best Effort).</li>
        <li>Configure a second <code>OnOffHelper</code> flow with <code>SetAttribute ("Tos", UintegerValue (0xc0))</code> (Voice priority).</li>
      </ul>
    `,
    constraints: [
      "Must set Tos = 0x70 (Best Effort) and Tos = 0xc0 (Voice) via SetAttribute",
      "Must use OnOffHelper over Wi-Fi"
    ],
    concept: {
      diagram: `
TOS 0xc0 (Voice)       ──► AC_VO Queue (CWmin=3,  AIFSN=2) ──► Highest Priority!
TOS 0xb8 (Video)       ──► AC_VI Queue (CWmin=7,  AIFSN=2)
TOS 0x70 (Best Effort) ──► AC_BE Queue (CWmin=15, AIFSN=3)
TOS 0x28 (Background)  ──► AC_BK Queue (CWmin=15, AIFSN=7) ──► Lowest Priority`,
      explanation: "Setting the IPv4 Tos attribute on OnOffHelper automatically classifies packets into the matching 802.11e EDCA Access Category inside the Wi-Fi MAC."
    },
    testCases: [
      { title: "Best-Effort TOS Tagging", tag: "QoS", description: "Verifies OnOffHelper Tos attribute set to 0x70." },
      { title: "Voice Priority TOS Tagging", tag: "QoS", description: "Verifies OnOffHelper Tos attribute set to 0xc0." }
    ],
    hints: [
      { tier: 1, title: "Setting TOS on OnOffHelper", content: "<code>voiceApp.SetAttribute (\"Tos\", UintegerValue (0xc0));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  OnOffHelper beApp ("ns3::UdpSocketFactory", InetSocketAddress (Ipv4Address ("192.168.1.1"), 5000));
  // TODO: 1. Set "Tos" attribute to UintegerValue(0x70) on beApp

  OnOffHelper voiceApp ("ns3::UdpSocketFactory", InetSocketAddress (Ipv4Address ("192.168.1.1"), 5001));
  // TODO: 2. Set "Tos" attribute to UintegerValue(0xc0) on voiceApp

  Simulator::Stop (Seconds (10.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "Voice (0xc0)", x: 75, y: 85, type: "sta" },
        { id: 1, label: "BE (0x70)", x: 75, y: 195, type: "sta" },
        { id: 2, label: "EDCA AP", x: 255, y: 140, type: "ap" }
      ],
      links: [
        { from: 0, to: 2, type: "wifi", label: "AC_VO Priority", color: "#22c55e", active: true },
        { from: 1, to: 2, type: "wifi", label: "AC_BE Standard", color: "#38bdf8" }
      ]
    }
  },
  {
    id: "ns3-49-wifi-blockack",
    number: "49",
    title: "High-Efficiency MAC: Block Ack (ADDBA)",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "medium",
    points: 360,
    tags: ["wifi-blockack.cc", "BlockAck", "BE_BlockAckThreshold", "MAC"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-blockack.cc'. Acknowledging every single data frame with a separate ACK wastes massive airtime. Block Ack lets a receiver acknowledge up to 64 frames in one compact bitmap!",
    description: `
      <h2>The Objective</h2>
      <p>Configure <code>BE_BlockAckThreshold</code> = <code>2</code> on <code>StaWifiMac</code> and <code>ApWifiMac</code> so an ADDBA Block Ack session activates automatically whenever 2+ packets are queued.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Enable <code>LogComponentEnable ("BlockAckManager", LOG_LEVEL_INFO);</code>.</li>
        <li>Pass <code>"BE_BlockAckThreshold", UintegerValue (2)</code> to <code>mac.SetType ("ns3::StaWifiMac", ...)</code> and <code>mac.SetType ("ns3::ApWifiMac", ...)</code>.</li>
      </ul>
    `,
    constraints: [
      "Must enable BlockAckManager logging",
      "Must configure BE_BlockAckThreshold = 2 on StaWifiMac and ApWifiMac"
    ],
    concept: {
      diagram: `
Normal ACK : [F1][ACK] [F2][ACK] [F3][ACK] [F4][ACK]
Block ACK  : [F1][F2][F3][F4] ──► [Single BlockAck Bitmap: 1111]`,
      explanation: "Setting BE_BlockAckThreshold triggers an ADDBA Request/Response handshake as soon as the Best-Effort queue reaches the threshold."
    },
    testCases: [
      { title: "BlockAckManager Diagnostics", tag: "Logging", description: "Verifies LogComponentEnable(\"BlockAckManager\", LOG_LEVEL_INFO)." },
      { title: "BlockAck Threshold Setup", tag: "MAC", description: "Verifies BE_BlockAckThreshold configured to 2." }
    ],
    hints: [
      { tier: 1, title: "Setting BE_BlockAckThreshold", content: "<code>mac.SetType (\"ns3::StaWifiMac\", \"Ssid\", SsidValue (ssid), \"BE_BlockAckThreshold\", UintegerValue (2));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // TODO: 1. Enable LogComponentEnable("BlockAckManager", LOG_LEVEL_INFO)

  NodeContainer apNode, staNode;
  apNode.Create (1);
  staNode.Create (1);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());
  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211n);

  WifiMacHelper mac;
  Ssid ssid ("blockack-lab");
  // TODO: 2. Configure StaWifiMac & ApWifiMac with "BE_BlockAckThreshold", UintegerValue(2) and Install

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "Originator STA", x: 80, y: 140, type: "sta" },
        { id: 1, label: "Recipient AP", x: 260, y: 140, type: "ap" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "ADDBA + BlockAck", color: "#38bdf8", active: true }
      ]
    }
  },
  {
    id: "ns3-50-wifi-aggregation",
    number: "50",
    title: "Frame Aggregation: A-MPDU & A-MSDU",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 390,
    tags: ["wifi-aggregation.cc", "A-MPDU", "A-MSDU", "BE_MaxAmpduSize", "BE_MaxAmsduSize"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-aggregation.cc'. Modern Wi-Fi achieves gigabit speeds by packing multiple packets into one PHY transmission via Two-Level Aggregation: A-MSDU (inner) + A-MPDU (outer)!",
    description: `
      <h2>The Objective</h2>
      <p>Configure two-level frame aggregation on the Best-Effort queue by setting <code>BE_MaxAmpduSize</code> = <code>65535</code> bytes and <code>BE_MaxAmsduSize</code> = <code>7935</code> bytes on the Wi-Fi MAC.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Configure <code>WIFI_STANDARD_80211n</code> (or newer).</li>
        <li>Set <code>BE_MaxAmpduSize</code> to <code>UintegerValue (65535)</code>.</li>
        <li>Set <code>BE_MaxAmsduSize</code> to <code>UintegerValue (7935)</code>.</li>
      </ul>
    `,
    constraints: [
      "Must set BE_MaxAmpduSize to 65535",
      "Must set BE_MaxAmsduSize to 7935"
    ],
    concept: {
      diagram: `
[PHY Preamble] [ MPDU 1: (MSDU 1 + MSDU 2) | MPDU 2: (MSDU 3 + MSDU 4) ]
               |<────────────── A-MPDU (up to 65535 B) ────────────────>|`,
      explanation: "A-MSDU reduces MAC header overhead by combining MSDUs under one MAC header, while A-MPDU combines multiple MPDUs under one PHY preamble with per-MPDU selective retransmission!"
    },
    testCases: [
      { title: "A-MPDU Maximum Size", tag: "Aggregation", description: "Verifies BE_MaxAmpduSize configured to 65535." },
      { title: "A-MSDU Maximum Size", tag: "Aggregation", description: "Verifies BE_MaxAmsduSize configured to 7935." }
    ],
    hints: [
      { tier: 1, title: "Configuring MAC Aggregation Attributes", content: "<code>wifiDev-&gt;GetMac ()-&gt;SetAttribute (\"BE_MaxAmpduSize\", UintegerValue (65535));</code><br><code>wifiDev-&gt;GetMac ()-&gt;SetAttribute (\"BE_MaxAmsduSize\", UintegerValue (7935));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNode, staNode;
  apNode.Create (1);
  staNode.Create (1);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());
  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211n);
  WifiMacHelper mac;
  Ssid ssid ("aggregation-lab");
  mac.SetType ("ns3::StaWifiMac", "Ssid", SsidValue (ssid));
  NetDeviceContainer staDev = wifi.Install (phy, mac, staNode);

  Ptr<WifiNetDevice> wifiDev = DynamicCast<WifiNetDevice> (staDev.Get (0));
  // TODO: 1. Set "BE_MaxAmpduSize" to UintegerValue(65535) on wifiDev->GetMac()

  // TODO: 2. Set "BE_MaxAmsduSize" to UintegerValue(7935) on wifiDev->GetMac()

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "STA (A-MPDU+A-MSDU)", x: 80, y: 140, type: "sta" },
        { id: 1, label: "AP", x: 260, y: 140, type: "ap" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "65KB A-MPDU / 7.9KB A-MSDU", color: "#22c55e", active: true }
      ]
    }
  },
  {
    id: "ns3-51-wifi-80211n-mimo",
    number: "51",
    title: "802.11n MIMO: 2×2 Spatial Streams",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 400,
    tags: ["wifi-80211n-mimo.cc", "MIMO", "SpatialStreams", "Antennas", "HtMcs15"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-80211n-mimo.cc'. MIMO (Multiple-Input Multiple-Output) doubles Wi-Fi throughput by transmitting 2 independent spatial streams simultaneously across 2 antennas!",
    description: `
      <h2>The Objective</h2>
      <p>Configure a <strong>2×2 MIMO</strong> 802.11n PHY with 2 antennas, 2 Tx/Rx spatial streams, and <code>HtMcs15</code> (2-stream 64-QAM).</p>
      <h3>Requirements</h3>
      <ul>
        <li>Set <code>phy.Set ("Antennas", UintegerValue (2));</code>.</li>
        <li>Set <code>phy.Set ("MaxSupportedTxSpatialStreams", UintegerValue (2));</code> and <code>phy.Set ("MaxSupportedRxSpatialStreams", UintegerValue (2));</code>.</li>
        <li>Configure <code>ConstantRateWifiManager</code> with <code>DataMode</code> = <code>"HtMcs15"</code>.</li>
      </ul>
    `,
    constraints: [
      "Must set Antennas = 2",
      "Must set MaxSupportedTxSpatialStreams = 2 and MaxSupportedRxSpatialStreams = 2",
      "Must configure HtMcs15 DataMode"
    ],
    concept: {
      diagram: `
[Tx Ant 1] ══ Stream 1 (HtMcs15) ══► [Rx Ant 1]
[Tx Ant 2] ══ Stream 2 (HtMcs15) ══► [Rx Ant 2]   (2x Peak Throughput!)`,
      explanation: "HtMcs0–HtMcs7 use 1 spatial stream, while HtMcs8–HtMcs15 require 2 spatial streams and at least 2 Tx/Rx antennas on both AP and STA."
    },
    testCases: [
      { title: "2×2 MIMO PHY Configuration", tag: "MIMO", description: "Verifies Antennas=2, MaxSupportedTxSpatialStreams=2, MaxSupportedRxSpatialStreams=2." },
      { title: "Dual-Stream MCS (HtMcs15)", tag: "PHY", description: "Verifies HtMcs15 DataMode." }
    ],
    hints: [
      { tier: 1, title: "Setting Spatial Streams", content: "<code>phy.Set (\"Antennas\", UintegerValue (2));</code><br><code>phy.Set (\"MaxSupportedTxSpatialStreams\", UintegerValue (2));</code><br><code>phy.Set (\"MaxSupportedRxSpatialStreams\", UintegerValue (2));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  // TODO: 1. Set phy "Antennas", "MaxSupportedTxSpatialStreams", and "MaxSupportedRxSpatialStreams" to 2

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211n);
  // TODO: 2. Configure ConstantRateWifiManager with DataMode = "HtMcs15"

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "2x2 MIMO AP", x: 80, y: 140, type: "ap" },
        { id: 1, label: "2x2 MIMO STA", x: 260, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "2×2 MIMO HtMcs15", color: "#38bdf8", active: true }
      ]
    }
  },
  {
    id: "ns3-52-wifi-vht-80211ac",
    number: "52",
    title: "Wi-Fi 5 (802.11ac VHT): 160 MHz & VhtMcs9",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 400,
    tags: ["wifi-vht-network.cc", "Wi-Fi 5", "802.11ac", "VHT", "VhtMcs9", "160MHz"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-vht-network.cc'. Wi-Fi 5 (802.11ac VHT) brought gigabit wireless to the 5 GHz band using 256-QAM (VhtMcs9) and ultra-wide 80/160 MHz channels!",
    description: `
      <h2>The Objective</h2>
      <p>Configure an IEEE <strong>802.11ac (VHT)</strong> network on a <strong>160 MHz</strong> 5 GHz channel using <code>WIFI_STANDARD_80211ac</code> and <code>VhtMcs9</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Set <code>wifi.SetStandard (WIFI_STANDARD_80211ac);</code>.</li>
        <li>Configure <code>ConstantRateWifiManager</code> with <code>DataMode</code> = <code>"VhtMcs9"</code>.</li>
        <li>Set PHY <code>ChannelSettings</code> to <code>"{0, 160, BAND_5GHZ, 0}"</code>.</li>
      </ul>
    `,
    constraints: [
      "Must use WIFI_STANDARD_80211ac",
      "Must set DataMode to VhtMcs9",
      "Must configure 160 MHz BAND_5GHZ ChannelSettings"
    ],
    concept: {
      diagram: `
802.11n (40 MHz, 64-QAM) ──► 802.11ac VHT (160 MHz, 256-QAM, VhtMcs9) ──► 866+ Mbps!`,
      explanation: "VHT (Very High Throughput) operates exclusively in the 5 GHz band, quadrupling channel width up to 160 MHz."
    },
    testCases: [
      { title: "802.11ac VHT Standard & MCS", tag: "Wi-Fi 5", description: "Verifies WIFI_STANDARD_80211ac and VhtMcs9." },
      { title: "160 MHz 5 GHz Spectrum", tag: "Channel", description: "Verifies 160 MHz BAND_5GHZ ChannelSettings." }
    ],
    hints: [
      { tier: 1, title: "Configuring 160 MHz VHT", content: "<code>phy.Set (\"ChannelSettings\", StringValue (\"{0, 160, BAND_5GHZ, 0}\"));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());

  // TODO: 1. Set phy "ChannelSettings" to "{0, 160, BAND_5GHZ, 0}"

  WifiHelper wifi;
  // TODO: 2. Set WIFI_STANDARD_80211ac and ConstantRateWifiManager with DataMode = "VhtMcs9"

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "VHT AP (160MHz)", x: 80, y: 140, type: "ap" },
        { id: 1, label: "VHT STA (MCS9)", x: 260, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "802.11ac 160MHz", color: "#a855f7", active: true }
      ]
    }
  },
  {
    id: "ns3-53-wifi-spectrum-phy",
    number: "53",
    title: "Modern RF: SpectrumWifiPhy & MultiModelChannel",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 420,
    tags: ["wifi-spectrum-per-example.cc", "SpectrumWifiPhyHelper", "MultiModelSpectrumChannel", "RF"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-spectrum-per-example.cc'. While YansWifiPhy only models Wi-Fi-to-Wi-Fi interference, SpectrumWifiPhy models real frequency-domain Power Spectral Density (PSD) so Wi-Fi can coexist with 5G NR-U, LTE-LAA, and Bluetooth!",
    description: `
      <h2>The Objective</h2>
      <p>Replace legacy YANS with a modern frequency-domain RF stack using <code>MultiModelSpectrumChannel</code> and <code>SpectrumWifiPhyHelper</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Create <code>Ptr&lt;MultiModelSpectrumChannel&gt; spectrumChannel = CreateObject&lt;MultiModelSpectrumChannel&gt; ();</code>.</li>
        <li>Attach a propagation loss model (e.g., <code>FriisPropagationLossModel</code> or <code>LogDistancePropagationLossModel</code>) via <code>spectrumChannel-&gt;AddPropagationLossModel(...)</code>.</li>
        <li>Instantiate <code>SpectrumWifiPhyHelper spectrumPhy;</code> and bind <code>spectrumPhy.SetChannel (spectrumChannel);</code>.</li>
      </ul>
    `,
    constraints: [
      "Must create MultiModelSpectrumChannel via CreateObject",
      "Must call AddPropagationLossModel() on the spectrum channel",
      "Must bind SpectrumWifiPhyHelper via SetChannel()"
    ],
    concept: {
      diagram: `
MultiModelSpectrumChannel (Frequency-Domain PSD + Loss Model)
            │
            ▼
   SpectrumWifiPhyHelper ──► Supports Wi-Fi 6/7 MLO, 80+80 MHz, & 5G Coexistence!`,
      explanation: "SpectrumWifiPhyHelper is required in ns-3.45 for advanced features like Wi-Fi 7 Multi-Link Operation (MLO), OBSS/PD Spatial Reuse, and cross-technology interference."
    },
    testCases: [
      { title: "MultiModelSpectrumChannel Setup", tag: "Spectrum", description: "Verifies CreateObject<MultiModelSpectrumChannel>() and AddPropagationLossModel()." },
      { title: "SpectrumWifiPhyHelper Binding", tag: "PHY", description: "Verifies SpectrumWifiPhyHelper::SetChannel()." }
    ],
    hints: [
      { tier: 1, title: "Binding Spectrum Channel", content: "<code>SpectrumWifiPhyHelper spectrumPhy; spectrumPhy.SetChannel (spectrumChannel);</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/spectrum-module.h"
#include "ns3/propagation-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  // TODO: 1. Create Ptr<MultiModelSpectrumChannel> spectrumChannel = CreateObject<MultiModelSpectrumChannel>()

  // TODO: 2. Create a LogDistancePropagationLossModel and attach via spectrumChannel->AddPropagationLossModel(...)

  // TODO: 3. Create SpectrumWifiPhyHelper spectrumPhy and call spectrumPhy.SetChannel(spectrumChannel)

  Simulator::Stop (Seconds (5.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "Spectrum Tx", x: 80, y: 140, type: "ap" },
        { id: 1, label: "Spectrum Rx", x: 260, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "PSD Spectrum Channel", color: "#06b6d4", active: true }
      ]
    }
  },
  {
    id: "ns3-54-wifi-sleep-energy",
    number: "54",
    title: "IoT Power Saving: Wi-Fi Energy & Sleep Mode",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 420,
    tags: ["wifi-sleep.cc", "Energy", "BasicEnergySourceHelper", "WifiRadioEnergyModelHelper", "Sleep"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-sleep.cc'. Battery-powered Wi-Fi IoT sensors survive for months by putting their radio into SLEEP state. Model real Joule consumption with ns-3's Energy Framework!",
    description: `
      <h2>The Objective</h2>
      <p>Install a <strong>BasicEnergySource</strong> (<code>1.0 J</code> initial battery) and a <strong>WifiRadioEnergyModel</strong> on Wi-Fi nodes, and schedule putting a radio into sleep mode via <code>SetSleepMode()</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Configure <code>BasicEnergySourceHelper</code> with <code>"BasicEnergySourceInitialEnergyJ"</code> = <code>DoubleValue (1.0)</code> and install on nodes.</li>
        <li>Install <code>WifiRadioEnergyModelHelper</code> on the Wi-Fi devices and energy sources.</li>
        <li>Schedule or invoke <code>SetSleepMode()</code> on the node's <code>WifiPhy</code>.</li>
      </ul>
    `,
    constraints: [
      "Must use BasicEnergySourceHelper with BasicEnergySourceInitialEnergyJ",
      "Must install WifiRadioEnergyModelHelper",
      "Must invoke or schedule SetSleepMode()"
    ],
    concept: {
      diagram: `
[BasicEnergySource: 1.0 J Battery]
        │
        ▼  drains Joules based on PHY state
[WifiRadioEnergyModel] ──► TX (high) | RX (med) | IDLE (low) | SLEEP (ultra-low!)`,
      explanation: "WifiRadioEnergyModel tracks every microsecond the radio spends in TX, RX, IDLE, and SLEEP states and deducts exact Joules from the node's battery."
    },
    testCases: [
      { title: "Battery Energy Source", tag: "Energy", description: "Verifies BasicEnergySourceHelper and BasicEnergySourceInitialEnergyJ." },
      { title: "Radio Energy Model & Sleep", tag: "Power", description: "Verifies WifiRadioEnergyModelHelper and SetSleepMode()." }
    ],
    hints: [
      { tier: 1, title: "Installing Energy Models", content: "<code>EnergySourceContainer sources = basicSourceHelper.Install (nodes);</code><br><code>radioEnergyHelper.Install (devices, sources);</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/energy-module.h"
#include "ns3/wifi-radio-energy-model-helper.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);

  YansWifiChannelHelper channel = YansWifiChannelHelper::Default ();
  YansWifiPhyHelper phy;
  phy.SetChannel (channel.Create ());
  WifiHelper wifi;
  WifiMacHelper mac;
  mac.SetType ("ns3::AdhocWifiMac");
  NetDeviceContainer devices = wifi.Install (phy, mac, nodes);

  // TODO: 1. Configure BasicEnergySourceHelper ("BasicEnergySourceInitialEnergyJ", DoubleValue(1.0)) and Install(nodes)

  // TODO: 2. Install WifiRadioEnergyModelHelper on (devices, sources)

  // TODO: 3. Schedule or call SetSleepMode() on the WifiPhy

  Simulator::Stop (Seconds (10.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-adhoc",
      nodes: [
        { id: 0, label: "Sensor (1.0J)", x: 80, y: 140, type: "sta" },
        { id: 1, label: "Gateway", x: 260, y: 140, type: "ap" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "TX / IDLE / SLEEP", color: "#22c55e", active: true }
      ]
    }
  },
  {
    id: "ns3-55-wifi-power-adaptation",
    number: "55",
    title: "Transmit Power Control: PARF / APARF",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 420,
    tags: ["wifi-power-adaptation-distance.cc", "ParfWifiManager", "AparfWifiManager", "TPC"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-power-adaptation-distance.cc'. Transmitting at max power wastes battery and pollutes neighboring cells! Joint Rate + Power Adaptation algorithms like PARF and APARF dynamically lower Tx power when a station is close.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an AP with joint <strong>Rate & Power Adaptation</strong> using <code>ns3::ParfWifiManager</code> (or <code>ns3::AparfWifiManager</code>) and move a station away using <code>ConstantVelocityMobilityModel</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Configure <code>wifi.SetRemoteStationManager ("ns3::ParfWifiManager");</code> (or <code>"ns3::AparfWifiManager"</code>).</li>
        <li>Configure <code>MobilityHelper</code> with <code>"ns3::ConstantVelocityMobilityModel"</code> so distance increases over time.</li>
      </ul>
    `,
    constraints: [
      "Must use ns3::ParfWifiManager or ns3::AparfWifiManager",
      "Must configure ConstantVelocityMobilityModel"
    ],
    concept: {
      diagram: `
Close to AP (5m)   ──► PARF lowers TxPower (saves battery & reduces interference)
Moving Away (40m)  ──► PARF boosts TxPower, then steps down MCS rate!`,
      explanation: "PARF (Power-controlled Auto Rate Fallback) and APARF jointly tune both data rate and transmit power level based on consecutive ACK successes/failures."
    },
    testCases: [
      { title: "Power Adaptation Manager", tag: "TPC", description: "Verifies ParfWifiManager or AparfWifiManager configured." },
      { title: "Distance Mobility Model", tag: "Mobility", description: "Verifies ConstantVelocityMobilityModel configured." }
    ],
    hints: [
      { tier: 1, title: "Selecting PARF Manager", content: "<code>wifi.SetRemoteStationManager (\"ns3::ParfWifiManager\");</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer apNode, staNode;
  apNode.Create (1);
  staNode.Create (1);

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211a);
  // TODO: 1. Set RemoteStationManager to "ns3::ParfWifiManager" (or "ns3::AparfWifiManager")

  MobilityHelper mobility;
  // TODO: 2. Configure "ns3::ConstantVelocityMobilityModel" on staNode

  Simulator::Stop (Seconds (30.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "AP (PARF TPC)", x: 80, y: 140, type: "ap" },
        { id: 1, label: "Moving STA ->", x: 260, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "Dynamic TxPower", color: "#f59e0b", active: true }
      ]
    }
  },
  {
    id: "ns3-56-wifi-spatial-reuse",
    number: "56",
    title: "802.11ax OBSS/PD Spatial Reuse",
    track: "Track 6: Official ns-3.45 Wi-Fi Labs",
    difficulty: "hard",
    points: 460,
    tags: ["wifi-spatial-reuse.cc", "OBSS/PD", "ConstantObssPdAlgorithm", "802.11ax", "Spatial Reuse"],
    story: "Based on official ns-3.45 example 'examples/wireless/wifi-spatial-reuse.cc'. Normally, a Wi-Fi AP stays silent if it hears ANY neighbor above -82 dBm. With 802.11ax OBSS/PD Spatial Reuse (-72 dBm threshold), overlapping BSSs can transmit concurrently—nearly doubling aggregate throughput!",
    description: `
      <h2>The Objective</h2>
      <p>Enable <strong>802.11ax OBSS/PD Spatial Reuse</strong> using <code>SpectrumWifiPhyHelper</code> and <code>wifi.SetObssPdAlgorithm ("ns3::ConstantObssPdAlgorithm", "ObssPdLevel", DoubleValue (-72.0))</code>.</p>
      <h3>Requirements</h3>
      <ul>
        <li>Use <code>WIFI_STANDARD_80211ax</code> with <code>SpectrumWifiPhyHelper</code> & <code>MultiModelSpectrumChannel</code>.</li>
        <li>Configure <code>wifi.SetObssPdAlgorithm ("ns3::ConstantObssPdAlgorithm", "ObssPdLevel", DoubleValue (-72.0));</code>.</li>
      </ul>
    `,
    constraints: [
      "Must use WIFI_STANDARD_80211ax + SpectrumWifiPhyHelper",
      "Must configure ConstantObssPdAlgorithm with ObssPdLevel = -72.0"
    ],
    concept: {
      diagram: `
OBSS/PD Disabled (-82 dBm) : BSS 1 & BSS 2 take turns   ──► ~3.5 Mbps
OBSS/PD Enabled  (-72 dBm) : BSS 1 & BSS 2 run parallel ──► ~6.5 Mbps!`,
      explanation: "When a node detects a frame from a different BSS Color below ObssPdLevel (-72 dBm), it ignores the OBSS interference and transmits simultaneously with reduced Tx power."
    },
    testCases: [
      { title: "802.11ax Spectrum Stack", tag: "Wi-Fi 6", description: "Verifies WIFI_STANDARD_80211ax and SpectrumWifiPhyHelper." },
      { title: "OBSS/PD Algorithm & Threshold", tag: "Spatial Reuse", description: "Verifies ConstantObssPdAlgorithm and ObssPdLevel (-72.0)." }
    ],
    hints: [
      { tier: 1, title: "Enabling OBSS/PD", content: "<code>wifi.SetObssPdAlgorithm (\"ns3::ConstantObssPdAlgorithm\", \"ObssPdLevel\", DoubleValue (-72.0));</code>" }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/spectrum-module.h"
#include "ns3/wifi-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  Ptr<MultiModelSpectrumChannel> spectrumChannel = CreateObject<MultiModelSpectrumChannel> ();
  SpectrumWifiPhyHelper spectrumPhy;
  spectrumPhy.SetChannel (spectrumChannel);

  WifiHelper wifi;
  wifi.SetStandard (WIFI_STANDARD_80211ax);

  // TODO: 1. Call wifi.SetObssPdAlgorithm("ns3::ConstantObssPdAlgorithm", "ObssPdLevel", DoubleValue(-72.0))

  Simulator::Stop (Seconds (10.0));
  Simulator::Run ();
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi-infra",
      nodes: [
        { id: 0, label: "AP 1 (Color 1)", x: 85, y: 85, type: "ap" },
        { id: 1, label: "STA 1", x: 85, y: 195, type: "sta" },
        { id: 2, label: "AP 2 (Color 2)", x: 255, y: 85, type: "ap" },
        { id: 3, label: "STA 2", x: 255, y: 195, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi", label: "OBSS/PD -72dBm", color: "#22c55e", active: true },
        { from: 2, to: 3, type: "wifi", label: "Concurrent Tx!", color: "#a855f7", active: true }
      ]
    }
  }
];

// Auto-assign clean sequential display numbers (01..42) while keeping stable IDs for Cloud Sync
NS3_CHALLENGES.forEach((ch, idx) => {
  ch.number = String(idx + 1).padStart(2, "0");
});

if (typeof module !== "undefined" && module.exports) {
  module.exports = { NS3_CHALLENGES };
}
