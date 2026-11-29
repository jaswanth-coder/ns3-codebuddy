/**
 * ns-3 Dynamic Interactive Topology Canvas & Packet Animation
 * Renders real-time SVG network topologies and simulates in-flight discrete-event packet transmissions.
 */

const TopologyRenderer = {
  svgElement: null,
  emptyState: null,
  zoomLevel: 1.0,
  animationTimer: null,
  isAnimating: true,

  init: function() {
    this.svgElement = document.getElementById("topology-svg");
    this.emptyState = document.getElementById("topo-empty-state");

    // Controls
    document.getElementById("topo-zoom-in")?.addEventListener("click", () => this.zoom(1.15));
    document.getElementById("topo-zoom-out")?.addEventListener("click", () => this.zoom(0.85));
    document.getElementById("topo-reset")?.addEventListener("click", () => this.resetView());
    document.getElementById("topo-animate-btn")?.addEventListener("click", (e) => {
      this.isAnimating = !this.isAnimating;
      e.currentTarget.classList.toggle("active", this.isAnimating);
      if (!this.isAnimating) this.stopPacketAnimation();
    });
  },

  zoom: function(factor) {
    this.zoomLevel = Math.max(0.5, Math.min(2.5, this.zoomLevel * factor));
    if (this.svgElement) {
      const g = this.svgElement.querySelector("g.viewport-group");
      if (g) {
        g.setAttribute("transform", `scale(${this.zoomLevel})`);
      }
    }
  },

  resetView: function() {
    this.zoomLevel = 1.0;
    if (this.svgElement) {
      const g = this.svgElement.querySelector("g.viewport-group");
      if (g) {
        g.setAttribute("transform", "scale(1.0)");
      }
    }
  },

  render: function(topoData) {
    if (!this.svgElement) return;

    if (!topoData || !topoData.nodes || topoData.nodes.length === 0) {
      if (this.emptyState) this.emptyState.style.display = "block";
      this.svgElement.innerHTML = "";
      return;
    }

    if (this.emptyState) this.emptyState.style.display = "none";
    this.stopPacketAnimation();

    // Clear SVG
    this.svgElement.innerHTML = `
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="4" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#38bdf8" />
        </marker>
      </defs>
      <g class="viewport-group" transform="scale(${this.zoomLevel})"></g>
    `;

    const g = this.svgElement.querySelector("g.viewport-group");

    // 1. Draw Links
    if (topoData.links) {
      topoData.links.forEach(link => {
        const fromNode = topoData.nodes.find(n => n.id === link.from);
        const toNode = topoData.nodes.find(n => n.id === link.to);
        if (!fromNode || !toNode) return;

        if (link.type === "csma") {
          // Draw CSMA bus
          const busLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          busLine.setAttribute("x1", 40);
          busLine.setAttribute("y1", fromNode.y + 30);
          busLine.setAttribute("x2", 340);
          busLine.setAttribute("y2", fromNode.y + 30);
          busLine.setAttribute("stroke", "#f59e0b");
          busLine.setAttribute("stroke-width", "5");
          busLine.setAttribute("stroke-linecap", "round");
          g.appendChild(busLine);

          // Drop line for each node
          topoData.nodes.forEach(n => {
            const drop = document.createElementNS("http://www.w3.org/2000/svg", "line");
            drop.setAttribute("x1", n.x);
            drop.setAttribute("y1", n.y);
            drop.setAttribute("x2", n.x);
            drop.setAttribute("y2", fromNode.y + 30);
            drop.setAttribute("stroke", "#f59e0b");
            drop.setAttribute("stroke-width", "2");
            drop.setAttribute("stroke-dasharray", "2,2");
            g.appendChild(drop);
          });
        } else {
          // Point-to-Point or Wi-Fi Link
          const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
          line.setAttribute("x1", fromNode.x);
          line.setAttribute("y1", fromNode.y);
          line.setAttribute("x2", toNode.x);
          line.setAttribute("y2", toNode.y);
          line.setAttribute("stroke", link.color || "#10b981");
          line.setAttribute("stroke-width", link.type === "wifi7" ? "4" : "3");
          if (link.type.includes("wifi")) {
            line.setAttribute("stroke-dasharray", "4,4");
          }
          g.appendChild(line);

          // Link label
          if (link.label) {
            const midX = (fromNode.x + toNode.x) / 2;
            const midY = (fromNode.y + toNode.y) / 2 - 12;
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("x", midX);
            text.setAttribute("y", midY);
            text.setAttribute("fill", link.color || "#10b981");
            text.setAttribute("font-size", "10");
            text.setAttribute("font-weight", "600");
            text.setAttribute("text-anchor", "middle");
            text.textContent = link.label;
            g.appendChild(text);
          }
        }
      });
    }

    // 2. Draw Nodes
    topoData.nodes.forEach(node => {
      const nodeGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      nodeGroup.setAttribute("class", "node-element");
      nodeGroup.setAttribute("transform", `translate(${node.x}, ${node.y})`);

      // Outer Glow Circle
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", node.type === "ap" ? "22" : "18");
      circle.setAttribute("fill", "#0f172a");
      circle.setAttribute("stroke", node.type === "ap" ? "#a855f7" : (node.type === "server" ? "#10b981" : "#38bdf8"));
      circle.setAttribute("stroke-width", "2");
      circle.setAttribute("filter", "url(#glow)");
      nodeGroup.appendChild(circle);

      // Node Icon / Text
      const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
      label.setAttribute("y", "4");
      label.setAttribute("fill", "#f8fafc");
      label.setAttribute("font-size", "9");
      label.setAttribute("font-weight", "bold");
      label.setAttribute("text-anchor", "middle");
      label.textContent = `N${node.id}`;
      nodeGroup.appendChild(label);

      // Node Description
      const desc = document.createElementNS("http://www.w3.org/2000/svg", "text");
      desc.setAttribute("y", "32");
      desc.setAttribute("fill", "#94a3b8");
      desc.setAttribute("font-size", "10");
      desc.setAttribute("font-weight", "500");
      desc.setAttribute("text-anchor", "middle");
      desc.textContent = node.label;
      nodeGroup.appendChild(desc);

      // Node IP Address
      if (node.ip) {
        const ipText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        ipText.setAttribute("y", "44");
        ipText.setAttribute("fill", "#38bdf8");
        ipText.setAttribute("font-size", "9");
        ipText.setAttribute("font-family", "monospace");
        ipText.setAttribute("text-anchor", "middle");
        ipText.textContent = node.ip;
        nodeGroup.appendChild(ipText);
      }

      g.appendChild(nodeGroup);
    });

    // Start in-flight packet animation if active
    if (this.isAnimating && topoData.links && topoData.links.length > 0) {
      this.startPacketAnimation(topoData);
    }
  },

  startPacketAnimation: function(topoData) {
    if (!this.svgElement) return;
    const g = this.svgElement.querySelector("g.viewport-group");
    if (!g) return;

    const link = topoData.links[0];
    if (!link) return;

    const fromNode = topoData.nodes.find(n => n.id === link.from);
    const toNode = topoData.nodes.find(n => n.id === link.to);
    if (!fromNode || !toNode) return;

    // Create packet dot
    const packet = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    packet.setAttribute("r", "5");
    packet.setAttribute("fill", "#f43f5e");
    packet.setAttribute("stroke", "#fff");
    packet.setAttribute("stroke-width", "1");
    packet.setAttribute("cx", fromNode.x);
    packet.setAttribute("cy", fromNode.y);
    g.appendChild(packet);

    let progress = 0;
    let forward = true;

    this.animationTimer = setInterval(() => {
      progress += 0.03;
      if (progress >= 1.0) {
        progress = 0;
        forward = !forward;
      }

      const curFrom = forward ? fromNode : toNode;
      const curTo = forward ? toNode : fromNode;

      const curX = curFrom.x + (curTo.x - curFrom.x) * progress;
      const curY = curFrom.y + (curTo.y - curFrom.y) * progress;

      packet.setAttribute("cx", curX);
      packet.setAttribute("cy", curY);
    }, 30);
  },

  stopPacketAnimation: function() {
    if (this.animationTimer) {
      clearInterval(this.animationTimer);
      this.animationTimer = null;
    }
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TopologyRenderer };
}
