/**
 * ns-3 Coding Buddy AI Diagnostic Coach
 * Analyzes code AST, syntax, ns-3 semantics, and execution traces to provide supportive, human-friendly guidance.
 */

const CodingBuddy = {
  // Database of common beginner pitfalls in ns-3 C++
  pitfalls: [
    {
      id: "comma-member-access",
      pattern: null,
      check: (code) => /\b([a-zA-Z_][a-zA-Z0-9_]*)\s*,\s*([A-Z][a-zA-Z0-9_]*)\s*\(/.test(code),
      title: "Syntax Trap: Comma ',' Instead of Dot '.'",
      message: "You used a comma <code>,</code> instead of a dot <code>.</code> or arrow <code>-&gt;</code> to call a member function! In C++, member invocations require a dot (e.g., <strong><code>nodes.Create(2)</code></strong>, not <code>nodes,Create(2)</code>).",
      severity: "error"
    },
    {
      id: "pascal-case-getn",
      pattern: /\bnodes\s*\.\s*(?:getN|getn|size|length)\s*\(/i,
      check: (code) => /nodes\s*\.\s*(getn|size|length)\s*\(/i.test(code),
      title: "C++ Naming Convention Alert: PascalCase",
      message: "ns-3 adheres strictly to PascalCase for member methods! Replace <code>.getn()</code> or <code>.size()</code> with <strong><code>nodes.GetN()</code></strong>.",
      severity: "warning"
    },
    {
      id: "pascal-case-get",
      pattern: /\bnodes\s*\.\s*get\s*\(/,
      check: (code) => /\bnodes\s*\.\s*get\s*\(/.test(code),
      title: "C++ Method Case: Get()",
      message: "To retrieve an element from a <code>NodeContainer</code>, use uppercase <strong><code>nodes.Get(i)</code></strong> instead of lowercase <code>get(i)</code>.",
      severity: "warning"
    },
    {
      id: "pascal-case-create",
      pattern: /\bnodes\s*\.\s*create\s*\(/,
      check: (code) => /\bnodes\s*\.\s*create\s*\(/.test(code),
      title: "C++ Method Case: Create()",
      message: "Node allocation is performed via <strong><code>nodes.Create(count)</code></strong> with a capital 'C'.",
      severity: "warning"
    },
    {
      id: "missing-ns3-namespace",
      pattern: null,
      check: (code) => !code.includes("using namespace ns3;") && !code.includes("ns3::NodeContainer"),
      title: "Missing Namespace: using namespace ns3",
      message: "ns-3 primitives live in the <code>ns3</code> namespace. Add <strong><code>using namespace ns3;</code></strong> at the top of your file to avoid prefixing every class with <code>ns3::</code>.",
      severity: "error"
    },
    {
      id: "missing-p2p-header",
      pattern: null,
      check: (code) => code.includes("PointToPointHelper") && !code.includes("point-to-point-module.h"),
      title: "Missing Header: point-to-point-module.h",
      message: "You are using <code>PointToPointHelper</code>, but forgot to include its module! Add <strong><code>#include \"ns3/point-to-point-module.h\"</code></strong> at the top.",
      severity: "error"
    },
    {
      id: "missing-internet-header",
      pattern: null,
      check: (code) => (code.includes("InternetStackHelper") || code.includes("Ipv4AddressHelper")) && !code.includes("internet-module.h"),
      title: "Missing Header: internet-module.h",
      message: "TCP/IP stack and address helpers require the internet module. Add <strong><code>#include \"ns3/internet-module.h\"</code></strong>.",
      severity: "error"
    },
    {
      id: "missing-applications-header",
      pattern: null,
      check: (code) => (code.includes("UdpEchoServerHelper") || code.includes("UdpEchoClientHelper")) && !code.includes("applications-module.h"),
      title: "Missing Header: applications-module.h",
      message: "Echo client and server applications require <strong><code>#include \"ns3/applications-module.h\"</code></strong>.",
      severity: "error"
    },
    {
      id: "missing-csma-header",
      pattern: null,
      check: (code) => code.includes("CsmaHelper") && !code.includes("csma-module.h"),
      title: "Missing Header: csma-module.h",
      message: "CSMA LAN modeling requires <strong><code>#include \"ns3/csma-module.h\"</code></strong>.",
      severity: "error"
    },
    {
      id: "missing-mobility-header",
      pattern: null,
      check: (code) => code.includes("MobilityHelper") && !code.includes("mobility-module.h"),
      title: "Missing Header: mobility-module.h",
      message: "Spatial coordinates and mobility models require <strong><code>#include \"ns3/mobility-module.h\"</code></strong>.",
      severity: "error"
    },
    {
      id: "missing-wifi-header",
      pattern: null,
      check: (code) => (code.includes("WifiHelper") || code.includes("YansWifiPhyHelper")) && !code.includes("wifi-module.h"),
      title: "Missing Header: wifi-module.h",
      message: "Wireless and 802.11 models require <strong><code>#include \"ns3/wifi-module.h\"</code></strong>.",
      severity: "error"
    },
    {
      id: "raw-string-attribute",
      pattern: null,
      check: (code) => /Set(?:Device|Channel)Attribute\s*\(\s*["'][^"']+["']\s*,\s*["'][^"']+["']\s*\)/.test(code),
      title: "Attribute Wrapper Needed: StringValue()",
      message: "In ns-3, configuration attributes must be wrapped in value objects! Wrap literal strings in <strong><code>StringValue(\"...\")</code></strong>, e.g. <code>p2p.SetDeviceAttribute(\"DataRate\", StringValue(\"5Mbps\"));</code>.",
      severity: "warning"
    },
    {
      id: "missing-simulator-run",
      pattern: null,
      check: (code) => (code.includes("UdpEchoClient") || code.includes("UdpEchoServer")) && !code.includes("Simulator::Run"),
      title: "Discrete-Event Engine: Missing Simulator::Run()",
      message: "You scheduled applications, but never started the simulation clock! ns-3 will not move any packets without <strong><code>Simulator::Run();</code></strong>.",
      severity: "error"
    },
    {
      id: "missing-simulator-destroy",
      pattern: null,
      check: (code) => !code.includes("Simulator::Destroy"),
      title: "Memory Safety: Missing Simulator::Destroy()",
      message: "Always call <strong><code>Simulator::Destroy();</code></strong> before exiting <code>main()</code> to tear down event calendars, flush trace buffers, and release smart pointer cycles.",
      severity: "warning"
    },
    {
      id: "client-before-server",
      pattern: null,
      check: (code) => {
        const clientStartMatch = code.match(/clientApps\.Start\s*\(\s*Seconds\s*\(\s*([0-9.]+)\s*\)\s*\)/);
        const serverStartMatch = code.match(/serverApps\.Start\s*\(\s*Seconds\s*\(\s*([0-9.]+)\s*\)\s*\)/);
        if (clientStartMatch && serverStartMatch) {
          const cStart = parseFloat(clientStartMatch[1]);
          const sStart = parseFloat(serverStartMatch[1]);
          return cStart <= sStart;
        }
        return false;
      },
      title: "Timing Hazard: Client Starts Before Server!",
      message: "Your client application starts transmitting before (or at the exact moment) the server socket opens. Start the server first (e.g. at 1.0s) and client later (e.g. at 2.0s).",
      severity: "warning"
    }
  ],

  /**
   * Diagnoses the student's code and returns tailored advice
   */
  diagnose: function(code, challenge, result) {
    // 0. If there is a compiler syntax error from engine
    if (result && result.syntaxError) {
      return {
        title: `Compiler Error at Line ${result.syntaxError.line}`,
        message: `g++ encountered a syntax error: <strong>${result.syntaxError.message}</strong><br><br><code>${result.syntaxError.rawLine}</code>`,
        severity: "error",
        icon: "fa-circle-xmark"
      };
    }

    // 1. Check for specific syntax and architectural pitfalls
    for (const pitfall of this.pitfalls) {
      if (pitfall.check(code)) {
        return {
          title: pitfall.title,
          message: pitfall.message,
          severity: pitfall.severity,
          icon: pitfall.severity === "error" ? "fa-circle-exclamation" : "fa-triangle-exclamation"
        };
      }
    }

    // 2. Check test results
    if (result && result.testResults && result.testResults.length > 0) {
      const allPassed = result.testResults.every(r => r.passed);
      if (allPassed) {
        return {
          title: "Outstanding Work! All Test Cases Passed 🎉",
          message: `You've completely solved <strong>${challenge.title}</strong>! Your ns-3 topology and protocol invariants are 100% compliant with standard practice. Ready for the next challenge?`,
          severity: "success",
          icon: "fa-circle-check"
        };
      } else {
        const firstFailed = result.testResults.find(r => !r.passed);
        return {
          title: `Test Invariant Mismatch: ${firstFailed.title}`,
          message: `Your code ran, but did not satisfy this condition: <code>${firstFailed.description}</code>. Check the hints tab or review the Mental Model diagram to verify your setup.`,
          severity: "error",
          icon: "fa-circle-xmark"
        };
      }
    }

    // Default friendly coach prompt
    return {
      title: `Coding Challenge: ${challenge.title}`,
      message: `Review the problem requirements and starter code. Click <strong>Run Tests</strong> (Ctrl+Enter) when you're ready to test your simulation!`,
      severity: "info",
      icon: "fa-graduation-cap"
    };
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CodingBuddy };
}
