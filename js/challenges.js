/**
 * ns-3 CodeBuddy Curriculum Challenges
 * Zero-to-Hero Interactive Learning Path for Network Engineers & Researchers
 */

const NS3_CHALLENGES = [
  // =========================================================================
  // TRACK 1: FOUNDATIONS (Challenges 1 - 4)
  // =========================================================================
  {
    id: "ns3-01-nodes",
    number: "01",
    title: "The Genesis: NodeContainer & Basics",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 100,
    tags: ["NodeContainer", "Ptr<Node>", "Discrete Event", "Simulation Basics"],
    story: "Every computer network begins with host computers. In ns-3, nodes are initially empty computational shells. Before you can install network cards, IP addresses, or applications, you must master the fundamental building block: the NodeContainer.",
    description: `
      <h2>The Objective</h2>
      <p>Your task is to instantiate an ns-3 simulation with a cluster of computing nodes and inspect their runtime state.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create a <code>NodeContainer</code> named <code>nodes</code>.</li>
        <li>Instantiate exactly <strong>2 nodes</strong> using the <code>Create(2)</code> method.</li>
        <li>Retrieve the number of nodes using <code>nodes.GetN()</code> and print it to standard output.</li>
        <li>Retrieve the first node (index 0) and second node (index 1) and verify their unique <code>GetId()</code> values (0 and 1).</li>
        <li>Clean up the simulation environment using <code>Simulator::Destroy()</code>.</li>
      </ol>
    `,
    constraints: [
      "Must use ns-3 PascalCase conventions: NodeContainer::Create, GetN(), Get().",
      "Nodes must have sequential IDs starting from 0.",
      "Always call Simulator::Destroy() before main() terminates."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <rect x="10" y="10" width="480" height="140" rx="8" fill="#111827" stroke="#374151" stroke-dasharray="4,4"/>
          <text x="25" y="32" fill="#9ca3af" font-size="11" font-weight="bold">NodeContainer nodes;</text>
          
          <!-- Node 0 -->
          <g transform="translate(60, 50)">
            <circle cx="50" cy="40" r="32" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="50" y="38" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Node 0</text>
            <text x="50" y="54" fill="#38bdf8" font-size="10" font-family="monospace" text-anchor="middle">ID: 0</text>
          </g>

          <path d="M 160 90 L 250 90" stroke="#475569" stroke-width="2" stroke-dasharray="2,2"/>
          <text x="205" y="82" fill="#64748b" font-size="10" text-anchor="middle">Unconnected</text>

          <!-- Node 1 -->
          <g transform="translate(270, 50)">
            <circle cx="50" cy="40" r="32" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="50" y="38" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Node 1</text>
            <text x="50" y="54" fill="#38bdf8" font-size="10" font-family="monospace" text-anchor="middle">ID: 1</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In ns-3, a <code>Node</code> represents a host computer or router. Unlike real operating systems that start with pre-configured loopback devices and network cards, an ns-3 node is completely blank upon creation.</p>
        <p>The <code>NodeContainer</code> is an ns-3 helper class acting as a typed vector of smart pointers (<code>Ptr&lt;Node&gt;</code>). It simplifies batch operations across multiple nodes.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "NodeContainer Allocation",
        tag: "INVARIANT",
        description: "Checks that exactly 2 nodes are allocated in the container.",
        expected: "nodes.GetN() == 2"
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
        title: "API Reference: ns-3 Class & Headers",
        content: "You need <code>#include \"ns3/core-module.h\"</code> and <code>#include \"ns3/network-module.h\"</code>. The primary classes are <code>NodeContainer</code> and <code>Simulator</code> under the <code>ns3</code> namespace."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `
<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    // 1. Create container
    NodeContainer nodes;
    nodes.Create(2);

    // 2. Log node count
    std::cout &lt;&lt; "Created " &lt;&lt; nodes.GetN() &lt;&lt; " nodes." &lt;&lt; std::endl;

    // 3. Clean up
    Simulator::Destroy();
    return 0;
}</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Reference Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"

using namespace ns3;

NS_LOG_COMPONENT_DEFINE("NodeContainerLab");

int main(int argc, char *argv[]) {
    CommandLine cmd;
    cmd.Parse(argc, argv);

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
#include "ns3/network-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  CommandLine cmd (__FILE__);
  cmd.Parse (argc, argv);
  
  // TODO 1: Create a NodeContainer named 'nodes'
  
  // TODO 2: Call nodes.Create() to instantiate 2 nodes
  
  // TODO 3: Print "Created X nodes." using nodes.GetN()
  
  // TODO 4: Clean up simulator state
  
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

  // Challenge 2: PointToPointHelper
  {
    id: "ns3-02-p2p",
    number: "02",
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

          <!-- P2P Channel -->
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
        <p>When you call <code>p2p.Install(nodes)</code>, ns-3 automatically creates one <code>PointToPointChannel</code>, two <code>PointToPointNetDevice</code> objects, plugs the devices into the nodes, and attaches both devices to the channel.</p>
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
        expected: "DataRate: 5000000 bps, Delay: 2000000 ns"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Helper Pattern",
        content: "ns-3 helpers exist to shield you from writing 20 lines of C++ object creation. PointToPointHelper configures the template attributes, and .Install() manufactures the devices."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/point-to-point-module.h\"</code>. Use <code>p2p.SetDeviceAttribute(\"DataRate\", StringValue(\"5Mbps\"));</code> and <code>p2p.SetChannelAttribute(\"Delay\", StringValue(\"2ms\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `
<pre><code>PointToPointHelper p2p;
p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
p2p.SetChannelAttribute("Delay", StringValue("2ms"));

NetDeviceContainer devices;
devices = p2p.Install(nodes);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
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
  CommandLine cmd (__FILE__);
  cmd.Parse (argc, argv);
  
  NodeContainer nodes;
  nodes.Create (2);
  
  // TODO 1: Instantiate PointToPointHelper p2p;
  
  // TODO 2: Set "DataRate" to "5Mbps"
  
  // TODO 3: Set "Delay" to "2ms"
  
  // TODO 4: Install onto nodes and store in NetDeviceContainer devices
  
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

  // Challenge 3: InternetStack & IPv4 Addressing
  {
    id: "ns3-03-ipstack",
    number: "03",
    title: "Digital Identity: InternetStack & IPv4",
    track: "Track 1: Foundations",
    difficulty: "easy",
    points: 200,
    tags: ["InternetStackHelper", "Ipv4AddressHelper", "Subnet", "Routing"],
    story: "Having a physical wire is not enough: nodes need network-layer protocol stacks (IP, ARP, ICMP, UDP, TCP) and unique IP addresses to route packets.",
    description: `
      <h2>The Objective</h2>
      <p>Install the TCP/IP network stack on your nodes and assign an IPv4 subnet using <code>Ipv4AddressHelper</code>.</p>
      
      <h2>Tasks to Complete:</h2>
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
        <p><code>Ipv4AddressHelper::Assign()</code> iterates through each NetDevice, creates an <code>Ipv4Interface</code>, assigns the next incremental host address (10.1.1.1, 10.1.1.2), and binds it to the device.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Internet Stack Aggregation",
        tag: "NETWORK",
        description: "Asserts Ipv4 L3 protocol is aggregated onto both nodes.",
        expected: "node->GetObject<Ipv4>() != nullptr"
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
        content: `
<pre><code>InternetStackHelper stack;
stack.Install(nodes);

Ipv4AddressHelper address;
address.SetBase("10.1.1.0", "255.255.255.0");

Ipv4InterfaceContainer interfaces = address.Assign(devices);
std::cout &lt;&lt; interfaces.GetAddress(0) &lt;&lt; std::endl;</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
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
  
  // TODO 1: Install InternetStackHelper onto nodes
  
  // TODO 2: Configure Ipv4AddressHelper with base "10.1.1.0" and mask "255.255.255.0"
  
  // TODO 3: Assign IP addresses to devices and store in Ipv4InterfaceContainer interfaces
  
  // TODO 4: Print Node 0 IP and Node 1 IP
  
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

  // Challenge 4: UdpEchoServer & Client
  {
    id: "ns3-04-udpecho",
    number: "04",
    title: "Hello World Echo: UdpEcho Applications",
    track: "Track 1: Foundations",
    difficulty: "medium",
    points: 250,
    tags: ["Applications", "UdpEchoServer", "UdpEchoClient", "Simulator::Run"],
    story: "Topologies and IP addresses are just infrastructure. Network traffic is generated by applications! In this milestone challenge, you will launch an echo server on Node 1, fire UDP packets from Node 0, and observe discrete-event packet delivery in action.",
    description: `
      <h2>The Objective</h2>
      <p>Configure a complete client-server packet exchange using <code>UdpEchoServerHelper</code> and <code>UdpEchoClientHelper</code>, and execute the discrete-event simulator.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Install a <code>UdpEchoServerHelper</code> on port <strong>9</strong> on Node 1.</li>
        <li>Set the server application to start at <code>Seconds(1.0)</code> and stop at <code>Seconds(10.0)</code>.</li>
        <li>Install a <code>UdpEchoClientHelper</code> on Node 0 pointing to Node 1's IP address (<code>10.1.1.2</code>) and port 9.</li>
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
          <!-- Client Node 0 -->
          <g transform="translate(40, 30)">
            <circle cx="40" cy="50" r="30" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="40" y="46" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Client (N0)</text>
            <text x="40" y="60" fill="#38bdf8" font-size="9" text-anchor="middle">10.1.1.1</text>
            <rect x="15" y="-10" width="50" height="18" fill="#0284c7" rx="3"/>
            <text x="40" y="2" fill="#fff" font-size="8" text-anchor="middle">UdpClient</text>
          </g>

          <!-- In-Flight Packets -->
          <line x1="120" y1="80" x2="280" y2="80" stroke="#10b981" stroke-width="3"/>
          <g transform="translate(180, 58)">
            <polygon points="0,0 16,6 0,12" fill="#f43f5e"/>
            <text x="8" y="-4" fill="#f43f5e" font-size="9" font-weight="bold" text-anchor="middle">UDP 1024B</text>
          </g>

          <!-- Server Node 1 -->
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
        <p>When the client application starts at 2.0s, it sends a 1024-byte packet down through the UDP layer, IP layer, and NetDevice onto the channel. 2 milliseconds later (link delay), the server receives the packet and echoes it back.</p>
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
        content: "Without Simulator::Run(), no packets will ever move! ns-3 is an event-driven simulator: events only occur when you start the simulation clock."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/applications-module.h\"</code>. Use <code>UdpEchoServerHelper echoServer(9);</code> and <code>UdpEchoClientHelper echoClient(interfaces.GetAddress(1), 9);</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `
<pre><code>UdpEchoServerHelper echoServer(9);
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
        content: `
<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"
#include "ns3/internet-module.h"
#include "ns3/applications-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    LogComponentEnable("UdpEchoClientApplication", LOG_LEVEL_INFO);
    LogComponentEnable("UdpEchoServerApplication", LOG_LEVEL_INFO);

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
  
  // TODO 1: Install UdpEchoServer on port 9 on Node 1 (start 1.0s, stop 10.0s)
  
  // TODO 2: Configure UdpEchoClient targeting Node 1's IP with:
  //         MaxPackets = 3, Interval = 1.0s, PacketSize = 1024 bytes
  
  // TODO 3: Install client on Node 0 (start 2.0s, stop 10.0s)
  
  // TODO 4: Execute Simulator::Run() and Simulator::Destroy()
  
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

  // =========================================================================
  // TRACK 2: LOCAL AREA NETWORKS & TOPOLOGIES (Challenges 5 - 7)
  // =========================================================================
  {
    id: "ns3-05-csma-bus",
    number: "05",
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
          <!-- Shared Bus Line -->
          <line x1="40" y1="90" x2="440" y2="90" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
          <text x="240" y="115" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">CSMA Shared Bus (100 Mbps, 6560 ns)</text>

          <!-- Node 0 -->
          <line x1="80" y1="50" x2="80" y2="90" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="80" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="44" fill="#fff" font-size="10" text-anchor="middle">N0</text>

          <!-- Node 1 -->
          <line x1="180" y1="50" x2="180" y2="90" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="180" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="180" y="44" fill="#fff" font-size="10" text-anchor="middle">N1</text>

          <!-- Node 2 -->
          <line x1="280" y1="50" x2="280" y2="90" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="280" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="280" y="44" fill="#fff" font-size="10" text-anchor="middle">N2</text>

          <!-- Node 3 -->
          <line x1="380" y1="50" x2="380" y2="90" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="380" cy="40" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="380" y="44" fill="#fff" font-size="10" text-anchor="middle">N3</text>
        </svg>
      `,
      explanation: `
        <p>Unlike PointToPoint where a channel has only two attached endpoints, a <code>CsmaChannel</code> supports multi-drop attachments. All nodes attached to the channel hear every transmission unless filtered by destination MAC address.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Multi-Node CSMA Bus Size",
        tag: "TOPOLOGY",
        description: "Asserts 4 nodes are attached to the CSMA bus.",
        expected: "csmaDevices.GetN() == 4"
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
        content: `
<pre><code>#include "ns3/csma-module.h"

NodeContainer csmaNodes;
csmaNodes.Create(4);

CsmaHelper csma;
csma.SetChannelAttribute("DataRate", StringValue("100Mbps"));
csma.SetChannelAttribute("Delay", TimeValue(NanoSeconds(6560)));

NetDeviceContainer csmaDevices = csma.Install(csmaNodes);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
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
    Ipv4InterfaceContainer interfaces = address.Assign(csmaDevices);

    for (uint32_t i = 0; i &lt; interfaces.GetN(); ++i) {
        std::cout &lt;&lt; "Node " &lt;&lt; i &lt;&lt; " IP: " &lt;&lt; interfaces.GetAddress(i) &lt;&lt; std::endl;
    }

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
  // TODO 1: Create a NodeContainer with 4 nodes
  
  // TODO 2: Instantiate CsmaHelper and configure:
  //         "DataRate" = "100Mbps", "Delay" = 6560ns
  
  // TODO 3: Install onto nodes into NetDeviceContainer csmaDevices
  
  // TODO 4: Install InternetStackHelper and assign 192.168.1.0/24
  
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

  // Challenge 6: 2D Mobility & Positioning
  {
    id: "ns3-06-mobility",
    number: "06",
    title: "Space & Motion: 2D Node Positioning",
    track: "Track 2: LAN & Routing",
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
          <!-- Coordinate Axis -->
          <line x1="30" y1="120" x2="450" y2="120" stroke="#475569" stroke-width="2" marker-end="url(#arrow)"/>
          <text x="440" y="135" fill="#94a3b8" font-size="10">X (meters)</text>

          <!-- Node 0 -->
          <circle cx="60" cy="90" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="60" y="94" fill="#fff" font-size="10" text-anchor="middle">N0</text>
          <text x="60" y="135" fill="#38bdf8" font-size="9" text-anchor="middle">(0, 0)</text>

          <!-- 50m span -->
          <line x1="60" y1="65" x2="220" y2="65" stroke="#a855f7" stroke-width="2" stroke-dasharray="3,3"/>
          <text x="140" y="60" fill="#a855f7" font-size="10" font-weight="bold" text-anchor="middle">50 meters</text>

          <!-- Node 1 -->
          <circle cx="220" cy="90" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="220" y="94" fill="#fff" font-size="10" text-anchor="middle">N1</text>
          <text x="220" y="135" fill="#38bdf8" font-size="9" text-anchor="middle">(50, 0)</text>

          <!-- 50m span -->
          <line x1="220" y1="65" x2="380" y2="65" stroke="#a855f7" stroke-width="2" stroke-dasharray="3,3"/>
          <text x="300" y="60" fill="#a855f7" font-size="10" font-weight="bold" text-anchor="middle">50 meters</text>

          <!-- Node 2 -->
          <circle cx="380" cy="90" r="16" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="380" y="94" fill="#fff" font-size="10" text-anchor="middle">N2</text>
          <text x="380" y="135" fill="#38bdf8" font-size="9" text-anchor="middle">(100, 0)</text>
        </svg>
      `,
      explanation: `
        <p>Wireless propagation equations (such as Friis or LogDistance) require Euclidean distance: $d = \\sqrt{(x_1-x_2)^2 + (y_1-y_2)^2 + (z_1-z_2)^2}$.</p>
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
        content: "Positions in ns-3 use the Vector class: Vector(x, y, z). For 2D planes, keep z = 0.0."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/mobility-module.h\"</code>. Call <code>mobility.SetMobilityModel(\"ns3::ConstantPositionMobilityModel\"); mobility.Install(nodes);</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `
<pre><code>Ptr&lt;MobilityModel&gt; mob0 = nodes.Get(0)->GetObject&lt;MobilityModel&gt;();
mob0->SetPosition(Vector(0.0, 0.0, 0.0));

Ptr&lt;MobilityModel&gt; mob1 = nodes.Get(1)->GetObject&lt;MobilityModel&gt;();
mob1->SetPosition(Vector(50.0, 0.0, 0.0));

double distance = mob0->GetDistanceFrom(mob1);
std::cout &lt;&lt; "Distance: " &lt;&lt; distance &lt;&lt; " m" &lt;&lt; std::endl;</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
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

    Ptr<MobilityModel> m0 = nodes.Get(0)->GetObject<MobilityModel>();
    Ptr<MobilityModel> m1 = nodes.Get(1)->GetObject<MobilityModel>();

    std::cout &lt;&lt; "Distance N0 to N1: " &lt;&lt; m0->GetDistanceFrom(m1) &lt;&lt; " m" &lt;&lt; std::endl;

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
  
  // TODO 1: Instantiate MobilityHelper
  
  // TODO 2: Configure "ns3::ConstantPositionMobilityModel" and install onto nodes
  
  // TODO 3: Set position of Node 0 to (0, 0, 0), Node 1 to (50, 0, 0), Node 2 to (100, 0, 0)
  
  // TODO 4: Verify distance between Node 0 and Node 1 using GetDistanceFrom()
  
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

  // =========================================================================
  // TRACK 3: WIRELESS & WI-FI 7/8 (Challenges 7 - 8)
  // =========================================================================
  {
    id: "ns3-07-wifi-infra",
    number: "07",
    title: "The Unwired Frontier: 802.11 Infrastructure BSS",
    track: "Track 3: Wireless & Wi-Fi",
    difficulty: "hard",
    points: 400,
    tags: ["WifiHelper", "YansWifiChannel", "ApWifiMac", "StaWifiMac", "SSID"],
    story: "Wireless networks broadcast over an unguided, shared radio spectrum. In this challenge, you will transition to wireless network simulation by configuring an 802.11 Infrastructure Basic Service Set (BSS) with an Access Point (AP) and Station (STA).",
    description: `
      <h2>The Objective</h2>
      <p>Configure a complete IEEE 802.11 Infrastructure BSS consisting of 1 Access Point (AP) and 1 Station (STA) sharing the SSID <code>"TeslaAcademy"</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 1 AP node and 1 STA node.</li>
        <li>Create a <code>YansWifiChannelHelper::Default()</code> and attach it to a <code>YansWifiPhyHelper::Default()</code>.</li>
        <li>Instantiate <code>WifiHelper wifi;</code> and set standard to <code>WIFI_STANDARD_80211ax</code>.</li>
        <li>Configure <code>WifiMacHelper mac;</code> with <code>Ssid ssid = Ssid("TeslaAcademy");</code>.</li>
        <li>Configure STA MAC as <code>"ns3::StaWifiMac"</code> and install onto the STA node.</li>
        <li>Configure AP MAC as <code>"ns3::ApWifiMac"</code> and install onto the AP node.</li>
        <li>Assign IP subnet <code>"192.168.0.0/24"</code> and verify that both devices are operational.</li>
      </ol>
    `,
    constraints: [
      "SSID must be 'TeslaAcademy'.",
      "AP MAC must be 'ns3::ApWifiMac', STA MAC must be 'ns3::StaWifiMac'.",
      "Channel must use YansWifiChannelHelper::Default()."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- BSS Radius -->
          <circle cx="160" cy="80" r="70" fill="rgba(168, 85, 247, 0.08)" stroke="#a855f7" stroke-dasharray="4,4"/>
          <text x="160" y="25" fill="#a855f7" font-size="10" font-weight="bold" text-anchor="middle">BSS: TeslaAcademy (802.11ax)</text>

          <!-- AP Node -->
          <g transform="translate(130, 50)">
            <circle cx="30" cy="30" r="24" fill="#1e293b" stroke="#a855f7" stroke-width="2"/>
            <text x="30" y="28" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">AP</text>
            <text x="30" y="42" fill="#a855f7" font-size="8" text-anchor="middle">192.168.0.1</text>
          </g>

          <!-- Waves -->
          <path d="M 200 70 A 20 20 0 0 1 200 90" stroke="#a855f7" stroke-width="2" fill="none"/>
          <path d="M 210 65 A 30 30 0 0 1 210 95" stroke="#a855f7" stroke-width="2" fill="none"/>

          <!-- STA Node -->
          <g transform="translate(260, 50)">
            <circle cx="30" cy="30" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="30" y="28" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">STA 0</text>
            <text x="30" y="42" fill="#38bdf8" font-size="8" text-anchor="middle">192.168.0.2</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In Wi-Fi simulations, the PHY layer and MAC layer are decoupled. <code>WifiHelper</code> manages the standards-based rate control (e.g. IdealWifiManager), <code>YansWifiPhy</code> models RF energy reception, and <code>WifiMacHelper</code> orchestrates beacon frames, association, and probe exchanges.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "SSID & Standard Alignment",
        tag: "WIFI",
        description: "Checks SSID matches 'TeslaAcademy' and standard is 802.11ax.",
        expected: "SSID: TeslaAcademy, Standard: 802.11ax"
      },
      {
        id: "tc2",
        title: "AP & STA Device Installation",
        tag: "MAC",
        description: "Validates 1 ApWifiMac and 1 StaWifiMac device registered.",
        expected: "AP device + STA device installed"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: BSS Architecture",
        content: "In Wi-Fi, the Access Point transmits Beacons. The Station scans for Beacons matching its configured SSID and associates."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/wifi-module.h\"</code>. Use <code>mac.SetType(\"ns3::StaWifiMac\", \"Ssid\", SsidValue(ssid), \"ActiveProbing\", BooleanValue(false));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `
<pre><code>YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
YansWifiPhyHelper phy;
phy.SetChannel(channel.Create());

WifiHelper wifi;
wifi.SetStandard(WIFI_STANDARD_80211ax);

Ssid ssid = Ssid("TeslaAcademy");
WifiMacHelper mac;
mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid), "ActiveProbing", BooleanValue(false));
NetDeviceContainer staDevices = wifi.Install(phy, mac, wifiStaNodes);

mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));
NetDeviceContainer apDevices = wifi.Install(phy, mac, wifiApNode);</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer wifiApNode;
    wifiApNode.Create(1);

    NodeContainer wifiStaNodes;
    wifiStaNodes.Create(1);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211ax);

    Ssid ssid = Ssid("TeslaAcademy");
    WifiMacHelper mac;

    mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid), "ActiveProbing", BooleanValue(false));
    NetDeviceContainer staDevices = wifi.Install(phy, mac, wifiStaNodes);

    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));
    NetDeviceContainer apDevices = wifi.Install(phy, mac, wifiApNode);

    MobilityHelper mobility;
    mobility.SetMobilityModel("ns3::ConstantPositionMobilityModel");
    mobility.Install(wifiApNode);
    mobility.Install(wifiStaNodes);

    std::cout &lt;&lt; "Wi-Fi 802.11ax BSS configured successfully." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer wifiApNode;
  wifiApNode.Create (1);
  
  NodeContainer wifiStaNodes;
  wifiStaNodes.Create (1);
  
  // TODO 1: Setup YansWifiChannelHelper and attach to YansWifiPhyHelper
  
  // TODO 2: Configure WifiHelper with WIFI_STANDARD_80211ax
  
  // TODO 3: Configure WifiMacHelper with Ssid("TeslaAcademy")
  
  // TODO 4: Install StaWifiMac on wifiStaNodes and ApWifiMac on wifiApNode
  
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

  // Challenge 8: Wi-Fi 7 (802.11be) Multi-Link Operation (MLO)
  {
    id: "ns3-08-wifi7-mlo",
    number: "08",
    title: "Next-Gen Wireless: Wi-Fi 7 (802.11be) Multi-Link",
    track: "Track 3: Wireless & Wi-Fi",
    difficulty: "hard",
    points: 500,
    tags: ["WiFi 7", "802.11be", "MLO", "EhtPhy", "Multi-Link Operation"],
    story: "In cutting-edge IEEE 802.11be (Wi-Fi 7), Multi-Link Operation (MLO) enables devices to aggregate multiple physical bands (2.4 GHz, 5 GHz, 6 GHz) concurrently. In this flagship challenge, you will explore the frontier of ns-3.45 Wi-Fi 7 simulation.",
    description: `
      <h2>The Objective</h2>
      <p>Configure an ns-3.45 IEEE 802.11be (EHT) network device with <code>WIFI_STANDARD_80211be</code>.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 1 AP node and 1 STA node.</li>
        <li>Instantiate <code>WifiHelper wifi;</code> and set the standard to <code>WIFI_STANDARD_80211be</code>.</li>
        <li>Configure an EHT physical layer with 320 MHz channel width capability.</li>
        <li>Install Multi-Link Capable MAC interfaces and verify device configuration.</li>
        <li>Print the configured Wi-Fi standard name using <code>wifi.GetStandard()</code>.</li>
      </ol>
    `,
    constraints: [
      "Standard must be WIFI_STANDARD_80211be.",
      "Must use ns-3.45 EHT (Extremely High Throughput) classes."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <g transform="translate(60, 40)">
            <circle cx="30" cy="40" r="24" fill="#1e293b" stroke="#a855f7" stroke-width="2"/>
            <text x="30" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">AP MLD</text>
            <text x="30" y="50" fill="#a855f7" font-size="8" text-anchor="middle">Wi-Fi 7</text>
          </g>

          <!-- Link 1: 5 GHz -->
          <line x1="120" y1="65" x2="280" y2="65" stroke="#38bdf8" stroke-width="3"/>
          <text x="200" y="58" fill="#38bdf8" font-size="9" font-weight="bold" text-anchor="middle">Link 1: 5 GHz (160 MHz)</text>

          <!-- Link 2: 6 GHz -->
          <line x1="120" y1="95" x2="280" y2="95" stroke="#10b981" stroke-width="3"/>
          <text x="200" y="112" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">Link 2: 6 GHz (320 MHz)</text>

          <g transform="translate(280, 40)">
            <circle cx="30" cy="40" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="30" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">Non-AP MLD</text>
            <text x="30" y="50" fill="#38bdf8" font-size="8" text-anchor="middle">STA</text>
          </g>
        </svg>
      `,
      explanation: `
        <p>In Wi-Fi 7, Multi-Link Devices (MLDs) manage several internal PHY/MAC instances (affiliated links) under a single shared upper MAC entity. This allows simultaneous transmit and receive (STR) across both 5 GHz and 6 GHz spectrum bands.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Standard Verification",
        tag: "STANDARD",
        description: "Validates WIFI_STANDARD_80211be is selected.",
        expected: "Standard == WIFI_STANDARD_80211be"
      },
      {
        id: "tc2",
        title: "EHT Device Construction",
        tag: "EHT",
        description: "Checks creation of Wi-Fi 7 NetDevice with EHT PHY.",
        expected: "EhtNetDevice created successfully"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: What is MLO?",
        content: "Multi-Link Operation lets a phone communicate with an AP over multiple Wi-Fi channels simultaneously, multiplying throughput and slashing latency."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>wifi.SetStandard(WIFI_STANDARD_80211be);</code> with <code>#include \"ns3/wifi-module.h\"</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `
<pre><code>WifiHelper wifi;
wifi.SetStandard(WIFI_STANDARD_80211be);

YansWifiPhyHelper phy;
YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
phy.SetChannel(channel.Create());</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `
<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer apNode, staNode;
    apNode.Create(1);
    staNode.Create(1);

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211be);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());

    Ssid ssid = Ssid("TeslaWifi7");
    WifiMacHelper mac;
    mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid));
    NetDeviceContainer staDevices = wifi.Install(phy, mac, staNode);

    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));
    NetDeviceContainer apDevices = wifi.Install(phy, mac, apNode);

    std::cout &lt;&lt; "Configured Wi-Fi 7 (802.11be) EHT Simulation." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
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
  
  // TODO 1: Instantiate WifiHelper and set standard to WIFI_STANDARD_80211be
  
  // TODO 2: Create YansWifiChannel and YansWifiPhy
  
  // TODO 3: Configure SSID "TeslaWifi7" and install onto AP and STA
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi7-mlo",
      nodes: [
        { id: 0, label: "AP MLD (802.11be)", ip: "192.168.0.1", x: 100, y: 140, type: "ap" },
        { id: 1, label: "STA MLD", ip: "192.168.0.2", x: 240, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi7", label: "MLO (5GHz + 6GHz)", color: "#38bdf8" }
      ]
    }
  },

  // =========================================================================
  // CHALLENGE 09: STAR ROUTER & MULTI-INTERFACE ROUTING
  // =========================================================================
  {
    id: "ns3-09-star-router",
    number: "09",
    title: "Bridging Worlds: Star Topology Router",
    track: "Track 2: LAN & Routing",
    difficulty: "medium",
    points: 300,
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
          <!-- Server N0 -->
          <circle cx="50" cy="80" r="20" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="50" y="84" fill="#fff" font-size="10" text-anchor="middle">Server</text>
          
          <!-- P2P Wire -->
          <line x1="70" y1="80" x2="170" y2="80" stroke="#10b981" stroke-width="3"/>
          <text x="120" y="70" fill="#10b981" font-size="9" text-anchor="middle">10.1.1.0/24</text>

          <!-- Router N1 -->
          <circle cx="190" cy="80" r="24" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
          <text x="190" y="84" fill="#38bdf8" font-size="10" font-weight="bold" text-anchor="middle">Router</text>

          <!-- CSMA Bus -->
          <line x1="250" y1="80" x2="450" y2="80" stroke="#f59e0b" stroke-width="5"/>
          <text x="350" y="66" fill="#f59e0b" font-size="9" text-anchor="middle">CSMA LAN: 10.1.2.0/24</text>

          <!-- Drops to LAN hosts -->
          <circle cx="290" cy="120" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <line x1="290" y1="80" x2="290" y2="106" stroke="#f59e0b" stroke-width="2"/>
          
          <circle cx="360" cy="120" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <line x1="360" y1="80" x2="360" y2="106" stroke="#f59e0b" stroke-width="2"/>

          <circle cx="430" cy="120" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <line x1="430" y1="80" x2="430" y2="106" stroke="#f59e0b" stroke-width="2"/>
        </svg>
      `,
      explanation: `
        <p>In ns-3, a multi-homed node belongs to multiple <code>NetDeviceContainer</code>s. To route traffic from one interface to another, Dijkstra-based global routing tables must be computed via <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables()</code>.</p>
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
        content: "To make Node 1 the router, pass nodes.Get(1) as the first node in csmaNodes!"
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Include <code>#include \"ns3/csma-module.h\"</code> and call <code>Ipv4GlobalRoutingHelper::PopulateRoutingTables();</code> before Simulator::Run()."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>NodeContainer p2pNodes;
p2pNodes.Create(2);

NodeContainer csmaNodes;
csmaNodes.Add(p2pNodes.Get(1));
csmaNodes.Create(3);

Ipv4GlobalRoutingHelper::PopulateRoutingTables();</code></pre>`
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

    std::cout &lt;&lt; "Router topology configured and routing tables populated." &lt;&lt; std::endl;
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
  // TODO 1: Create p2pNodes (2 nodes)
  
  // TODO 2: Create csmaNodes adding p2pNodes.Get(1) and 3 new nodes
  
  // TODO 3: Install P2P link (10.1.1.0/24) and CSMA bus (10.1.2.0/24)
  
  // TODO 4: Populate global routing tables
  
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

  // =========================================================================
  // CHALLENGE 10: TRACING & CALLBACKS
  // =========================================================================
  {
    id: "ns3-10-tracing-drops",
    number: "10",
    title: "Packet Trapping: Tracing & Callbacks",
    track: "Track 2: LAN & Routing",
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
          <!-- Queue Box -->
          <rect x="50" y="45" width="160" height="70" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="130" y="70" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">TxQueue (Buffer)</text>
          <text x="130" y="90" fill="#94a3b8" font-size="9" text-anchor="middle">[Packet Overflow]</text>

          <!-- Drop Arrow -->
          <path d="M 210 80 L 290 80" stroke="#ef4444" stroke-width="3" stroke-dasharray="4,4"/>
          <text x="250" y="70" fill="#ef4444" font-size="9" font-weight="bold" text-anchor="middle">Drop Event</text>

          <!-- User Callback Sink -->
          <rect x="290" y="45" width="160" height="70" rx="6" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <text x="370" y="70" fill="#10b981" font-size="11" font-weight="bold" text-anchor="middle">void RxDrop()</text>
          <text x="370" y="90" fill="#38bdf8" font-size="9" text-anchor="middle">g_dropCount++</text>
        </svg>
      `,
      explanation: `
        <p>The ns-3 Config Subsystem decouples simulation models from instrumentation. A NetDevice doesn't need to know who is measuring packet drops. It exposes a <code>TracedCallback&lt;Ptr&lt;const Packet&gt;&gt; m_dropTrace;</code>, and your user script connects to it via a Config path.</p>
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
        content: "Trace sources act like publishers in a Pub-Sub architecture. When a packet is dropped, the queue calls all connected subscriber callbacks."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>Config::ConnectWithoutContext(\"/NodeList/*/DeviceList/*/$ns3::PointToPointNetDevice/TxQueue/Drop\", MakeCallback(&RxDrop));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>uint32_t g_dropCount = 0;

void RxDrop(Ptr&lt;const Packet&gt; p) {
    g_dropCount++;
}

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
    std::cout &lt;&lt; "Packet dropped! Total drops: " &lt;&lt; g_dropCount &lt;&lt; std::endl;
}

int main(int argc, char *argv[]) {
    NodeContainer nodes;
    nodes.Create(2);

    PointToPointHelper p2p;
    p2p.SetDeviceAttribute("DataRate", StringValue("5Mbps"));
    p2p.SetChannelAttribute("Delay", StringValue("2ms"));
    NetDeviceContainer devices = p2p.Install(nodes);

    Config::ConnectWithoutContext("/NodeList/*/DeviceList/*/$ns3::PointToPointNetDevice/TxQueue/Drop", MakeCallback(&RxDrop));

    std::cout &lt;&lt; "Tracing hook wired successfully." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/point-to-point-module.h"

using namespace ns3;

// TODO 1: Declare global drop counter
uint32_t g_dropCount = 0;

// TODO 2: Define RxDrop callback function accepting Ptr<const Packet>

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (2);
  
  PointToPointHelper p2p;
  NetDeviceContainer devices = p2p.Install (nodes);
  
  // TODO 3: Connect RxDrop callback to TxQueue/Drop trace source
  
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

  // =========================================================================
  // CHALLENGE 11: TCP BULKSEND STREAM
  // =========================================================================
  {
    id: "ns3-11-tcp-bulksend",
    number: "11",
    title: "The Reliable Stream: BulkSend TCP Benchmark",
    track: "Track 2: LAN & Routing",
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
        <li>Install a <code>PacketSinkHelper</code> on Node 1 listening for TCP connections on port <strong>8080</strong>:
          <code>PacketSinkHelper sink ("ns3::TcpSocketFactory", InetSocketAddress (Ipv4Address::GetAny (), 8080));</code>
        </li>
        <li>Install a <code>BulkSendHelper</code> on Node 0 targeting Node 1 on port 8080:
          <code>BulkSendHelper source ("ns3::TcpSocketFactory", InetSocketAddress (interfaces.GetAddress (1), 8080));</code>
        </li>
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
          <!-- BulkSend Client -->
          <g transform="translate(40, 40)">
            <circle cx="35" cy="40" r="26" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
            <text x="35" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">BulkSend</text>
            <text x="35" y="52" fill="#38bdf8" font-size="8" text-anchor="middle">TCP Client</text>
          </g>

          <!-- TCP Stream Pipe -->
          <rect x="110" y="68" width="180" height="24" fill="#0f172a" stroke="#10b981" stroke-width="2" rx="4"/>
          <text x="200" y="84" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">TCP Stream (MaxBytes=5MB)</text>

          <!-- PacketSink Server -->
          <g transform="translate(300, 40)">
            <circle cx="35" cy="40" r="26" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
            <text x="35" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">PacketSink</text>
            <text x="35" y="52" fill="#10b981" font-size="8" text-anchor="middle">Port 8080</text>
          </g>
        </svg>
      `,
      explanation: `
        <p><code>BulkSendHelper</code> attempts to saturate the link with TCP data as fast as the congestion window and receive buffer permit. <code>PacketSinkHelper</code> absorbs all incoming bytes and exposes total bytes received.</p>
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
        title: "Concept: TCP Stream vs UDP Datagram",
        content: "BulkSend sends a continuous byte stream until MaxBytes is reached, managing 3-way handshake and ACKs."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>#include \"ns3/applications-module.h\"</code> with <code>BulkSendHelper</code> and <code>PacketSinkHelper</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>PacketSinkHelper sink("ns3::TcpSocketFactory", InetSocketAddress(Ipv4Address::GetAny(), 8080));
ApplicationContainer sinkApps = sink.Install(nodes.Get(1));

BulkSendHelper source("ns3::TcpSocketFactory", InetSocketAddress(interfaces.GetAddress(1), 8080));
source.SetAttribute("MaxBytes", UintegerValue(5000000));
ApplicationContainer sourceApps = source.Install(nodes.Get(0));</code></pre>`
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
  p2p.SetDeviceAttribute ("DataRate", StringValue ("10Mbps"));
  p2p.SetChannelAttribute ("Delay", StringValue ("10ms"));
  NetDeviceContainer devices = p2p.Install (nodes);
  
  InternetStackHelper stack;
  stack.Install (nodes);
  
  Ipv4AddressHelper address;
  address.SetBase ("10.1.1.0", "255.255.255.0");
  Ipv4InterfaceContainer interfaces = address.Assign (devices);
  
  // TODO 1: Install PacketSinkHelper on Node 1 (TcpSocketFactory, port 8080)
  
  // TODO 2: Configure BulkSendHelper on Node 0 with MaxBytes = 5000000
  
  // TODO 3: Execute Simulator::Run() and Simulator::Destroy()
  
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

  // =========================================================================
  // CHALLENGE 12: 802.11 AD-HOC (IBSS)
  // =========================================================================
  {
    id: "ns3-12-wifi-adhoc",
    number: "12",
    title: "The Unmanaged Mesh: 802.11 Ad-hoc (IBSS)",
    track: "Track 3: Wireless & Wi-Fi",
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
        <li>Configure <code>WifiHelper</code> with <code>WIFI_STANDARD_80211a</code> (or <code>80211g</code>).</li>
        <li>Configure <code>WifiMacHelper mac; mac.SetType("ns3::AdhocWifiMac");</code>.</li>
        <li>Install devices onto all 3 nodes.</li>
        <li>Assign IPv4 subnet <code>"10.1.3.0/24"</code>.</li>
      </ol>
    `,
    constraints: [
      "Must configure mac.SetType(\"ns3::AdhocWifiMac\").",
      "No ApWifiMac or StaWifiMac can be used.",
      "All 3 nodes share subnet 10.1.3.0/24."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- Node 0 -->
          <circle cx="80" cy="80" r="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="80" y="84" fill="#fff" font-size="10" text-anchor="middle">Peer 0</text>

          <!-- Dashed Mesh Wires -->
          <line x1="102" y1="80" x2="228" y2="80" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>
          <line x1="95" y1="98" x2="160" y2="135" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>
          <line x1="235" y1="98" x2="180" y2="135" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>

          <!-- Node 1 -->
          <circle cx="250" cy="80" r="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="250" y="84" fill="#fff" font-size="10" text-anchor="middle">Peer 1</text>

          <!-- Node 2 -->
          <circle cx="165" cy="140" r="22" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="165" y="144" fill="#fff" font-size="10" text-anchor="middle">Peer 2</text>
        </svg>
      `,
      explanation: `
        <p>In Ad-hoc mode, there is no centralized beacon coordination. Stations perform DCF (Distributed Coordination Function) carrier sensing directly, backing off exponentially when the wireless medium is busy.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "Adhoc MAC Installation",
        tag: "MAC",
        description: "Checks that all devices use AdhocWifiMac.",
        expected: "All devices are AdhocWifiMac"
      },
      {
        id: "tc2",
        title: "Peer-to-Peer Subnet Invariant",
        tag: "IP",
        description: "Validates 10.1.3.1 through 10.1.3.3 assigned across mesh.",
        expected: "10.1.3.0/24 subnet operational"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Adhoc vs Infrastructure",
        content: "Infrastructure BSS requires an AP. In Ad-hoc, every node is equal (peer-to-peer)."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Call <code>mac.SetType(\"ns3::AdhocWifiMac\");</code>."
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

    InternetStackHelper stack;
    stack.Install(nodes);

    Ipv4AddressHelper address;
    address.SetBase("10.1.3.0", "255.255.255.0");
    address.Assign(devices);

    std::cout &lt;&lt; "802.11 Ad-hoc mesh installed." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
    ],
    starterCode: `#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/mobility-module.h"
#include "ns3/wifi-module.h"
#include "ns3/internet-module.h"

using namespace ns3;

int main (int argc, char *argv[])
{
  NodeContainer nodes;
  nodes.Create (3);
  
  // TODO 1: Create YansWifiChannel and YansWifiPhy
  
  // TODO 2: Configure WifiHelper with 802.11a
  
  // TODO 3: Configure WifiMacHelper with ns3::AdhocWifiMac
  
  // TODO 4: Install devices and assign 10.1.3.0/24
  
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
        { from: 0, to: 1, type: "wifi", label: "IBSS Ad-hoc", color: "#38bdf8" },
        { from: 1, to: 2, type: "wifi", label: "IBSS Ad-hoc", color: "#38bdf8" }
      ]
    }
  },

  // =========================================================================
  // CHALLENGE 13: KINETIC NETWORK (RANDOM WALK MOBILITY)
  // =========================================================================
  {
    id: "ns3-13-mobility-randomwalk",
    number: "13",
    title: "Kinetic Network: RandomWalk2d Mobility",
    track: "Track 3: Wireless & Wi-Fi",
    difficulty: "hard",
    points: 400,
    tags: ["RandomWalk2dMobilityModel", "Bounds", "RectangleValue", "Velocity"],
    story: "Nodes in real-world wireless simulations don't stand still! Smartphones, connected vehicles, and drones move continuously through space, changing signal strength and causing handovers.",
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
      "Bounds must be set to Rectangle(-50, 50, -50, 50).",
      "Speed must use UniformRandomVariable with Min=1.0 and Max=5.0."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- Bounding Box -->
          <rect x="100" y="20" width="300" height="110" fill="#0b1120" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,4"/>
          <text x="110" y="38" fill="#38bdf8" font-size="9">Bounds: [-50, 50] x [-50, 50]</text>

          <!-- Node with vector trajectory -->
          <circle cx="160" cy="80" r="14" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
          <line x1="160" y1="80" x2="220" y2="50" stroke="#10b981" stroke-width="2" marker-end="url(#arrow)"/>
          <text x="160" y="84" fill="#fff" font-size="8" text-anchor="middle">N0</text>
          
          <circle cx="280" cy="90" r="14" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
          <line x1="280" y1="90" x2="330" y2="110" stroke="#f59e0b" stroke-width="2"/>
          <text x="280" y="94" fill="#fff" font-size="8" text-anchor="middle">N1</text>
        </svg>
      `,
      explanation: `
        <p><code>RandomWalk2dMobilityModel</code> changes a node's direction and speed at random time intervals. When a node hits the bounding box boundary, it reflects back inside like a billiard ball.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "RandomWalk2d Model Aggregation",
        tag: "MOBILITY",
        description: "Checks that RandomWalk2dMobilityModel is installed on all nodes.",
        expected: "RandomWalk2dMobilityModel aggregated"
      },
      {
        id: "tc2",
        title: "Bounding Box Attribute",
        tag: "BOUNDS",
        description: "Checks Rectangle(-50, 50, -50, 50) bounding constraints.",
        expected: "Bounds: Rectangle(-50, 50, -50, 50)"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: Bounded Motion",
        content: "Without Bounds, nodes would walk away into infinity until distance reaches billions of meters!"
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>mobility.SetMobilityModel(\"ns3::RandomWalk2dMobilityModel\", \"Bounds\", RectangleValue(Rectangle(-50, 50, -50, 50)), \"Speed\", StringValue(\"ns3::UniformRandomVariable[Min=1.0|Max=5.0]\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>MobilityHelper mobility;
mobility.SetMobilityModel("ns3::RandomWalk2dMobilityModel",
                          "Bounds", RectangleValue(Rectangle(-50, 50, -50, 50)),
                          "Speed", StringValue("ns3::UniformRandomVariable[Min=1.0|Max=5.0]"));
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
    nodes.Create(4);

    MobilityHelper mobility;
    mobility.SetPositionAllocator("ns3::GridPositionAllocator",
                                  "MinX", DoubleValue(0.0),
                                  "MinY", DoubleValue(0.0),
                                  "DeltaX", DoubleValue(5.0),
                                  "DeltaY", DoubleValue(5.0),
                                  "GridWidth", UintegerValue(2),
                                  "LayoutType", StringValue("RowFirst"));

    mobility.SetMobilityModel("ns3::RandomWalk2dMobilityModel",
                              "Bounds", RectangleValue(Rectangle(-50, 50, -50, 50)),
                              "Speed", StringValue("ns3::UniformRandomVariable[Min=1.0|Max=5.0]"));
    mobility.Install(nodes);

    std::cout &lt;&lt; "RandomWalk2d dynamic mobility initialized." &lt;&lt; std::endl;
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
  
  MobilityHelper mobility;
  
  // TODO 1: Configure "ns3::RandomWalk2dMobilityModel" with:
  //         "Bounds" = Rectangle(-50, 50, -50, 50)
  //         "Speed"  = "ns3::UniformRandomVariable[Min=1.0|Max=5.0]"
  
  // TODO 2: Install onto nodes
  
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

  // =========================================================================
  // CHALLENGE 14: WI-FI 7 320 MHZ BONDING
  // =========================================================================
  {
    id: "ns3-14-wifi7-320mhz",
    number: "14",
    title: "Spectral Dominance: Wi-Fi 7 (802.11be) 320 MHz",
    track: "Track 4: Next-Gen Wi-Fi 7/8 Research",
    difficulty: "hard",
    points: 450,
    tags: ["WiFi 7", "320 MHz", "Channel Bonding", "EHT", "6 GHz Band"],
    story: "In Wi-Fi 7 (IEEE 802.11be), channel bandwidth doubles from 160 MHz to an ultra-wide 320 MHz in the pristine 6 GHz spectrum band. Combined with 4096-QAM modulation, single-stream PHY data rates exceed 5 Gbps!",
    description: `
      <h2>The Objective</h2>
      <p>Configure an ns-3.45 IEEE 802.11be simulation utilizing <strong>320 MHz ultra-wide channel bonding</strong> in the 6 GHz band.</p>
      
      <h2>Tasks to Complete:</h2>
      <ol>
        <li>Create 1 AP and 1 STA node.</li>
        <li>Instantiate <code>WifiHelper wifi; wifi.SetStandard(WIFI_STANDARD_80211be);</code>.</li>
        <li>Configure the spectrum channel settings for 320 MHz width in the 6 GHz band:
          <code>phy.Set("ChannelSettings", StringValue("{0, 320, BAND_6GHZ, 0}"));</code>
        </li>
        <li>Configure SSID <code>"TeslaGigabit7"</code> and install AP and STA devices.</li>
      </ol>
    `,
    constraints: [
      "Must use WIFI_STANDARD_80211be.",
      "ChannelSettings must specify 320 MHz width in BAND_6GHZ.",
      "SSID must be 'TeslaGigabit7'."
    ],
    concept: {
      diagram: `
        <svg viewBox="0 0 500 160" width="100%" height="140">
          <!-- 320 MHz Pipe -->
          <rect x="60" y="50" width="380" height="50" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
          <text x="250" y="80" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">Wi-Fi 7 Ultra-Wide 320 MHz Channel (6 GHz)</text>
          
          <rect x="70" y="55" width="85" height="40" fill="#0284c7" rx="4"/>
          <text x="112" y="80" fill="#fff" font-size="9" text-anchor="middle">80 MHz</text>

          <rect x="160" y="55" width="85" height="40" fill="#0284c7" rx="4"/>
          <text x="202" y="80" fill="#fff" font-size="9" text-anchor="middle">80 MHz</text>

          <rect x="250" y="55" width="85" height="40" fill="#0284c7" rx="4"/>
          <text x="292" y="80" fill="#fff" font-size="9" text-anchor="middle">80 MHz</text>

          <rect x="340" y="55" width="85" height="40" fill="#0284c7" rx="4"/>
          <text x="382" y="80" fill="#fff" font-size="9" text-anchor="middle">80 MHz</text>
        </svg>
      `,
      explanation: `
        <p>320 MHz bonding bonds four contiguous 80 MHz sub-bands together. In ns-3.45, <code>ChannelSettings</code> attribute accepts a tuple <code>{channelNumber, channelWidth, band, primaryChannelIndex}</code>.</p>
      `
    },
    testCases: [
      {
        id: "tc1",
        title: "320 MHz Channel Width Configuration",
        tag: "PHY",
        description: "Validates 320 MHz width and BAND_6GHZ configuration.",
        expected: "320 MHz, BAND_6GHZ"
      },
      {
        id: "tc2",
        title: "802.11be Standard Selection",
        tag: "STANDARD",
        description: "Verifies standard is WIFI_STANDARD_80211be.",
        expected: "WIFI_STANDARD_80211be"
      }
    ],
    hints: [
      {
        tier: 1,
        title: "Concept: 6 GHz Band",
        content: "320 MHz channels only exist in 6 GHz because earlier 2.4 GHz and 5 GHz bands lack enough contiguous spectrum."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>phy.Set(\"ChannelSettings\", StringValue(\"{0, 320, BAND_6GHZ, 0}\"));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>WifiHelper wifi;
wifi.SetStandard(WIFI_STANDARD_80211be);

YansWifiPhyHelper phy;
phy.Set("ChannelSettings", StringValue("{0, 320, BAND_6GHZ, 0}"));</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

using namespace ns3;

int main(int argc, char *argv[]) {
    NodeContainer apNode, staNode;
    apNode.Create(1);
    staNode.Create(1);

    WifiHelper wifi;
    wifi.SetStandard(WIFI_STANDARD_80211be);

    YansWifiChannelHelper channel = YansWifiChannelHelper::Default();
    YansWifiPhyHelper phy;
    phy.SetChannel(channel.Create());
    phy.Set("ChannelSettings", StringValue("{0, 320, BAND_6GHZ, 0}"));

    Ssid ssid = Ssid("TeslaGigabit7");
    WifiMacHelper mac;
    mac.SetType("ns3::StaWifiMac", "Ssid", SsidValue(ssid));
    NetDeviceContainer staDevices = wifi.Install(phy, mac, staNode);

    mac.SetType("ns3::ApWifiMac", "Ssid", SsidValue(ssid));
    NetDeviceContainer apDevices = wifi.Install(phy, mac, apNode);

    std::cout &lt;&lt; "Wi-Fi 7 (802.11be) 320 MHz PHY configured." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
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
  
  // TODO 1: Configure WifiHelper with WIFI_STANDARD_80211be
  
  // TODO 2: Configure YansWifiPhyHelper with 320 MHz in BAND_6GHZ
  
  // TODO 3: Install onto AP and STA with SSID "TeslaGigabit7"
  
  Simulator::Destroy ();
  return 0;
}
`,
    topology: {
      type: "wifi7-mlo",
      nodes: [
        { id: 0, label: "AP (320MHz)", ip: "192.168.0.1", x: 100, y: 140, type: "ap" },
        { id: 1, label: "STA (4096-QAM)", ip: "192.168.0.2", x: 260, y: 140, type: "sta" }
      ],
      links: [
        { from: 0, to: 1, type: "wifi7", label: "320 MHz Bonded Link (6GHz)", color: "#38bdf8" }
      ]
    }
  },

  // =========================================================================
  // CHALLENGE 15: THE WI-FI 8 FRONTIER (COSR RESEARCH)
  // =========================================================================
  {
    id: "ns3-15-wifi8-cosr",
    number: "15",
    title: "The Wi-Fi 8 Frontier: Coordinated Spatial Reuse",
    track: "Track 4: Next-Gen Wi-Fi 7/8 Research",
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
          <!-- BSS A Circle -->
          <circle cx="140" cy="80" r="60" fill="rgba(56, 189, 248, 0.08)" stroke="#38bdf8" stroke-dasharray="3,3"/>
          <text x="140" y="35" fill="#38bdf8" font-size="9" font-weight="bold" text-anchor="middle">BSS A (AP1)</text>

          <!-- BSS B Circle -->
          <circle cx="280" cy="80" r="60" fill="rgba(168, 85, 247, 0.08)" stroke="#a855f7" stroke-dasharray="3,3"/>
          <text x="280" y="35" fill="#a855f7" font-size="9" font-weight="bold" text-anchor="middle">BSS B (AP2)</text>

          <!-- Coordinated Reuse Banner -->
          <rect x="150" y="115" width="120" height="20" fill="#0f172a" stroke="#10b981" rx="4"/>
          <text x="210" y="129" fill="#10b981" font-size="8" font-weight="bold" text-anchor="middle">CoSR: -72 dBm OBSS/PD</text>
        </svg>
      `,
      explanation: `
        <p>In legacy Wi-Fi, if AP1 senses any energy above -82 dBm from neighboring AP2, it defers transmission. In Wi-Fi 8 CoSR, AP1 identifies the packet as belonging to an overlapping BSS (OBSS) and raises its threshold to -72 dBm, transmitting concurrently with controlled power.</p>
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
        content: "CoSR enables two neighboring Wi-Fi cells on the exact same frequency to transmit at the exact same millisecond without stepping on each other."
      },
      {
        tier: 2,
        title: "API Reference",
        content: "Use <code>phy.Set(\"ObssPdLevel\", DoubleValue(-72.0));</code>."
      },
      {
        tier: 3,
        title: "Code Skeleton",
        content: `<pre><code>phy.Set("ObssPdLevel", DoubleValue(-72.0));
// Install BSS 1 with SSID "BSSA"
// Install BSS 2 with SSID "BSSB"</code></pre>`
      },
      {
        tier: 4,
        title: "Complete Solution",
        content: `<pre><code>#include "ns3/core-module.h"
#include "ns3/network-module.h"
#include "ns3/wifi-module.h"
#include "ns3/mobility-module.h"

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

    std::cout &lt;&lt; "Wi-Fi 8 Coordinated Spatial Reuse (CoSR) prototype configured." &lt;&lt; std::endl;
    Simulator::Destroy();
    return 0;
}</code></pre>`
      }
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
  
  // TODO 1: Setup YansWifiChannel and YansWifiPhy
  
  // TODO 2: Configure "ObssPdLevel" attribute to -72.0 dBm
  
  // TODO 3: Configure BSS-A (AP 0, STA 0) and BSS-B (AP 1, STA 1)
  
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
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { NS3_CHALLENGES };
}
