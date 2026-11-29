/**
 * ns-3 CodeBuddy Main Application Controller
 * Handles UI interactions, CodeMirror initialization, splitters, challenge switching, and test runs.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    challenges: NS3_CHALLENGES,
    currentChallengeIndex: 0,
    editor: null,
    localBridgeConnected: false
  };

  // DOM Elements
  const elements = {
    // Header
    prevBtn: document.getElementById("prev-problem-btn"),
    nextBtn: document.getElementById("next-problem-btn"),
    problemMenuBtn: document.getElementById("problem-menu-btn"),
    problemDropdown: document.getElementById("problem-dropdown"),
    challengeListContainer: document.getElementById("challenge-list-container"),
    currentProblemNum: document.getElementById("current-problem-num"),
    currentProblemTitle: document.getElementById("current-problem-title"),
    runBtn: document.getElementById("run-btn"),
    submitBtn: document.getElementById("submit-btn"),
    engineModePill: document.getElementById("engine-mode-pill"),
    engineStatusIndicator: document.getElementById("engine-status-indicator"),
    engineLabel: document.getElementById("engine-label"),
    engineToggleBtn: document.getElementById("engine-toggle-btn"),

    // Left Pane
    metaDifficulty: document.getElementById("meta-difficulty"),
    metaTrack: document.getElementById("meta-track"),
    metaPoints: document.getElementById("meta-points"),
    problemTitle: document.getElementById("problem-title"),
    problemStory: document.getElementById("problem-story"),
    problemInstructions: document.getElementById("problem-instructions"),
    problemConstraints: document.getElementById("problem-constraints"),
    conceptDiagram: document.getElementById("concept-diagram"),
    conceptText: document.getElementById("concept-text"),
    testSuitesContainer: document.getElementById("test-suites-container"),
    testCountBadge: document.getElementById("test-count-badge"),
    hintsContainer: document.getElementById("hints-container"),
    hintCountBadge: document.getElementById("hint-count-badge"),

    // Editor Pane
    editorTextarea: document.getElementById("code-editor"),
    resetCodeBtn: document.getElementById("reset-code-btn"),
    formatCodeBtn: document.getElementById("format-code-btn"),
    copyCodeBtn: document.getElementById("copy-code-btn"),
    cursorPos: document.getElementById("cursor-pos"),

    // Right Pane
    testResultsContainer: document.getElementById("test-results-container"),
    testResultsBadge: document.getElementById("test-results-badge"),
    buddyCoachCard: document.getElementById("buddy-coach-card"),
    buddyTitle: document.getElementById("buddy-title"),
    buddyMessage: document.getElementById("buddy-message"),
    terminalOutput: document.getElementById("terminal-output"),
    clearTermBtn: document.getElementById("clear-term-btn"),
    traceDisplay: document.getElementById("trace-display"),

    // Modal
    localModal: document.getElementById("local-engine-modal"),
    closeModalBtn: document.getElementById("close-modal-btn"),
    checkBridgeBtn: document.getElementById("check-bridge-btn"),
    useBrowserBtn: document.getElementById("use-browser-btn"),
    bridgeDot: document.getElementById("bridge-dot"),
    bridgeStatusText: document.getElementById("bridge-status-text"),

    // Resizers
    resizer1: document.getElementById("resizer-1"),
    resizer2: document.getElementById("resizer-2"),
    paneLeft: document.getElementById("pane-problem"),
    paneCenter: document.getElementById("pane-editor"),
    paneRight: document.getElementById("pane-results")
  };

  // 1. Initialize CodeMirror Editor
  function initEditor() {
    state.editor = CodeMirror.fromTextArea(elements.editorTextarea, {
      mode: "text/x-c++src",
      theme: "dracula",
      lineNumbers: true,
      lineWrapping: true,
      indentUnit: 2,
      tabSize: 2,
      indentWithTabs: false,
      autoCloseBrackets: true,
      styleActiveLine: true,
      matchBrackets: true
    });

    // Update cursor position in footer
    state.editor.on("cursorActivity", () => {
      const pos = state.editor.getCursor();
      elements.cursorPos.textContent = `Ln ${pos.line + 1}, Col ${pos.ch + 1}`;
    });

    // Keyboard Shortcut: Ctrl+Enter to Run
    state.editor.setOption("extraKeys", {
      "Ctrl-Enter": () => handleRunTests(),
      "Cmd-Enter": () => handleRunTests()
    });
  }

  // 2. Populate Challenge Dropdown Menu
  function populateChallengeDropdown() {
    elements.challengeListContainer.innerHTML = "";
    
    // Group challenges by track
    const tracks = {};
    state.challenges.forEach(c => {
      if (!tracks[c.track]) tracks[c.track] = [];
      tracks[c.track].push(c);
    });

    Object.keys(tracks).forEach(trackName => {
      const trackTitle = document.createElement("div");
      trackTitle.className = "track-group-title";
      trackTitle.textContent = trackName;
      elements.challengeListContainer.appendChild(trackTitle);

      tracks[trackName].forEach(challenge => {
        const item = document.createElement("div");
        item.className = "challenge-item";
        item.dataset.id = challenge.id;
        
        item.innerHTML = `
          <div class="challenge-item-left">
            <span class="problem-number">${challenge.number}</span>
            <span class="challenge-item-title">${challenge.title}</span>
          </div>
          <div class="challenge-item-right">
            <span class="difficulty-tag ${challenge.difficulty}">${challenge.difficulty}</span>
          </div>
        `;

        item.addEventListener("click", () => {
          const index = state.challenges.findIndex(c => c.id === challenge.id);
          if (index !== -1) {
            selectChallenge(index);
            elements.problemDropdown.classList.add("hidden");
          }
        });

        elements.challengeListContainer.appendChild(item);
      });
    });
  }

  // 3. Load & Display a Challenge
  function selectChallenge(index) {
    if (index < 0 || index >= state.challenges.length) return;
    state.currentChallengeIndex = index;
    const ch = state.challenges[index];

    // Update Header
    elements.currentProblemNum.textContent = ch.number;
    elements.currentProblemTitle.textContent = ch.title;

    // Highlight active in dropdown
    document.querySelectorAll(".challenge-item").forEach((el, i) => {
      el.classList.toggle("active", el.dataset.id === ch.id);
    });

    // Update Meta
    elements.metaDifficulty.textContent = ch.difficulty;
    elements.metaDifficulty.className = `difficulty-tag ${ch.difficulty}`;
    elements.metaTrack.innerHTML = `<i class="fa-solid fa-layer-group"></i> ${ch.track}`;
    elements.metaPoints.textContent = `${ch.points} XP`;
    elements.problemTitle.textContent = `${ch.number}. ${ch.title}`;
    elements.problemStory.textContent = ch.story;
    elements.problemInstructions.innerHTML = ch.description;

    // Constraints
    elements.problemConstraints.innerHTML = ch.constraints.map(c => `<li>${c}</li>`).join("");

    // Concept & Mental Model
    elements.conceptDiagram.innerHTML = ch.concept.diagram;
    elements.conceptText.innerHTML = ch.concept.explanation;

    // Test Suites Spec
    elements.testCountBadge.textContent = ch.testCases.length;
    elements.testSuitesContainer.innerHTML = ch.testCases.map((tc, idx) => `
      <div class="test-suite-card">
        <div class="test-suite-header">
          <span class="test-suite-title">Test Case ${idx + 1}: ${tc.title}</span>
          <span class="test-suite-tag">${tc.tag}</span>
        </div>
        <p class="test-suite-desc">${tc.description}</p>
      </div>
    `).join("");

    // Buddy Hints
    elements.hintCountBadge.textContent = ch.hints.length;
    elements.hintsContainer.innerHTML = ch.hints.map(h => `
      <div class="hint-item">
        <button class="hint-toggle">
          <span><i class="fa-regular fa-lightbulb"></i> Hint ${h.tier}: ${h.title}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </button>
        <div class="hint-content">${h.content}</div>
      </div>
    `).join("");

    // Wire hint accordion toggles
    document.querySelectorAll(".hint-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".hint-item");
        item.classList.toggle("open");
      });
    });

    // Set Editor starter code
    if (state.editor) {
      state.editor.setValue(ch.starterCode);
    }

    // Render Topology
    TopologyRenderer.render(ch.topology);

    // Reset Test Results UI
    elements.testResultsContainer.innerHTML = `
      <div class="test-empty-state">
        <i class="fa-solid fa-flask-vial"></i>
        <p>Click <strong>Run Tests</strong> (Ctrl+Enter) to evaluate your ns-3 solution against the test harness.</p>
      </div>
    `;
    elements.testResultsBadge.textContent = "-";
    elements.testResultsBadge.className = "badge";

    // Set initial Coach greeting
    const diagnosis = CodingBuddy.diagnose(ch.starterCode, ch, null);
    updateBuddyCoach(diagnosis);

    // Clear Terminal
    elements.terminalOutput.textContent = `Ready. Target challenge: [${ch.number}] ${ch.title}\nAwaiting simulation run...`;
  }

  // 4. Update Coding Buddy Coach Card
  function updateBuddyCoach(diag) {
    elements.buddyTitle.textContent = diag.title;
    elements.buddyMessage.innerHTML = diag.message;
    const avatar = elements.buddyCoachCard.querySelector(".coach-avatar i");
    if (avatar) {
      avatar.className = `fa-solid ${diag.icon || "fa-graduation-cap"}`;
    }
  }

  // 5. Run & Test Execution Handler
  async function handleRunTests() {
    const ch = state.challenges[state.currentChallengeIndex];
    const code = state.editor.getValue();

    // Visual feedback
    elements.runBtn.disabled = true;
    elements.runBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Running...</span>`;

    elements.terminalOutput.textContent = `Compiling solution.cc with ns-3 engine...\nLinking simulation modules...`;

    // Execute through engine
    const result = await SimulationEngine.evaluate(ch, code);

    // Update Terminal
    elements.terminalOutput.textContent = result.stdout + (result.stderr ? `\n[STDERR]\n${result.stderr}` : "");

    // Update Test Results UI
    renderTestResults(result.testResults);

    // Update NetAnim Trace Inspector
    elements.traceDisplay.textContent = result.netanimXml;

    // Run Buddy Diagnosis
    const diagnosis = CodingBuddy.diagnose(code, ch, result.testResults);
    updateBuddyCoach(diagnosis);

    // Switch to Test Results tab on right pane
    switchTab("pane-results", "tab-test-results");

    // Reset Button
    elements.runBtn.disabled = false;
    elements.runBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span>Run Tests</span>`;
  }

  // 6. Render Test Results Cards
  function renderTestResults(results) {
    if (!results || results.length === 0) return;

    const allPassed = results.every(r => r.passed);
    const passedCount = results.filter(r => r.passed).length;

    elements.testResultsBadge.textContent = `${passedCount}/${results.length}`;
    elements.testResultsBadge.className = `badge ${allPassed ? "result-badge pass" : "result-badge fail"}`;

    elements.testResultsContainer.innerHTML = results.map(r => `
      <div class="result-card ${r.passed ? "passed" : "failed"}">
        <div class="result-header">
          <div class="result-title">
            <i class="fa-solid ${r.passed ? "fa-circle-check text-green" : "fa-circle-xmark text-red"}"></i>
            <span>${r.title}</span>
          </div>
          <span class="result-badge ${r.passed ? "pass" : "fail"}">${r.passed ? "PASSED" : "FAILED"}</span>
        </div>
        <div class="result-detail">
          <strong>Expected:</strong> ${r.expected}<br>
          <strong>Observed:</strong> ${r.actual}
        </div>
      </div>
    `).join("");
  }

  // 7. Tab Switching Logic for Panes
  function setupTabs() {
    document.querySelectorAll(".pane-tabs").forEach(tabBar => {
      tabBar.querySelectorAll(".pane-tab").forEach(tab => {
        tab.addEventListener("click", () => {
          const targetTabId = tab.dataset.tab;
          const pane = tab.closest(".pane");

          tabBar.querySelectorAll(".pane-tab").forEach(t => t.classList.remove("active"));
          tab.classList.add("active");

          pane.querySelectorAll(".tab-pane").forEach(tp => {
            tp.classList.toggle("active", tp.id === targetTabId);
          });
        });
      });
    });

    // Trace subtabs
    document.querySelectorAll(".trace-subtab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".trace-subtab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        // Update trace view content based on subtab
        const type = btn.dataset.trace;
        if (type === "netanim") {
          elements.traceDisplay.textContent = elements.traceDisplay.textContent || "<!-- NetAnim XML -->";
        } else if (type === "ascii") {
          elements.traceDisplay.textContent = `+ 2.0 /NodeList/0/DeviceList/0/$ns3::PointToPointNetDevice/TxQueue/Enqueue\n- 2.0 /NodeList/0/DeviceList/0/$ns3::PointToPointNetDevice/TxQueue/Dequeue\nr 2.002 /NodeList/1/DeviceList/0/$ns3::PointToPointNetDevice/MacRx`;
        } else if (type === "pcap") {
          elements.traceDisplay.textContent = `Packet 1: IP 10.1.1.1.49153 > 10.1.1.2.9: UDP, length 1024\nPacket 2: IP 10.1.1.2.9 > 10.1.1.1.49153: UDP, length 1024 (Echo Reply)`;
        }
      });
    });
  }

  function switchTab(paneId, tabId) {
    const pane = document.getElementById(paneId);
    if (!pane) return;
    const tabBtn = pane.querySelector(`.pane-tab[data-tab="${tabId}"]`);
    if (tabBtn) tabBtn.click();
  }

  // 8. Resizable Splitters
  function setupResizers() {
    let isDragging1 = false;
    let isDragging2 = false;

    elements.resizer1?.addEventListener("mousedown", (e) => {
      isDragging1 = true;
      elements.resizer1.classList.add("dragging");
      document.body.style.cursor = "col-resize";
    });

    elements.resizer2?.addEventListener("mousedown", (e) => {
      isDragging2 = true;
      elements.resizer2.classList.add("dragging");
      document.body.style.cursor = "col-resize";
    });

    document.addEventListener("mousemove", (e) => {
      if (isDragging1) {
        const leftWidth = Math.max(260, Math.min(600, e.clientX));
        elements.paneLeft.style.width = `${leftWidth}px`;
      } else if (isDragging2) {
        const rightWidth = Math.max(280, Math.min(700, window.innerWidth - e.clientX));
        elements.paneRight.style.width = `${rightWidth}px`;
      }
    });

    document.addEventListener("mouseup", () => {
      isDragging1 = false;
      isDragging2 = false;
      elements.resizer1?.classList.remove("dragging");
      elements.resizer2?.classList.remove("dragging");
      document.body.style.cursor = "default";
    });
  }

  // 9. Wire Header & Action Buttons
  function setupActions() {
    // Problem Dropdown toggle
    elements.problemMenuBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      elements.problemDropdown.classList.toggle("hidden");
    });
    document.addEventListener("click", () => {
      elements.problemDropdown?.classList.add("hidden");
    });

    // Prev / Next
    elements.prevBtn?.addEventListener("click", () => {
      if (state.currentChallengeIndex > 0) {
        selectChallenge(state.currentChallengeIndex - 1);
      }
    });
    elements.nextBtn?.addEventListener("click", () => {
      if (state.currentChallengeIndex < state.challenges.length - 1) {
        selectChallenge(state.currentChallengeIndex + 1);
      }
    });

    // Run / Submit
    elements.runBtn?.addEventListener("click", handleRunTests);
    elements.submitBtn?.addEventListener("click", () => {
      handleRunTests();
      setTimeout(() => {
        const allPassed = elements.testResultsBadge.classList.contains("pass");
        if (allPassed) {
          alert("🎉 Congratulations! Your solution passed all test suites and is accepted!");
        }
      }, 500);
    });

    // Reset code
    elements.resetCodeBtn?.addEventListener("click", () => {
      const ch = state.challenges[state.currentChallengeIndex];
      if (confirm("Reset current code to starter boilerplate?")) {
        state.editor.setValue(ch.starterCode);
      }
    });

    // Format code (basic indentation clean)
    elements.formatCodeBtn?.addEventListener("click", () => {
      const totalLines = state.editor.lineCount();
      state.editor.autoFormatRange?.({ line: 0, ch: 0 }, { line: totalLines });
    });

    // Copy code
    elements.copyCodeBtn?.addEventListener("click", () => {
      navigator.clipboard.writeText(state.editor.getValue());
      elements.copyCodeBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
      setTimeout(() => {
        elements.copyCodeBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
      }, 2000);
    });

    // Clear terminal
    elements.clearTermBtn?.addEventListener("click", () => {
      elements.terminalOutput.textContent = "";
    });

    // Local Bridge Modal
    elements.engineToggleBtn?.addEventListener("click", () => {
      elements.localModal.classList.remove("hidden");
    });
    elements.closeModalBtn?.addEventListener("click", () => {
      elements.localModal.classList.add("hidden");
    });
    elements.useBrowserBtn?.addEventListener("click", () => {
      SimulationEngine.mode = "browser";
      elements.engineLabel.textContent = "In-Browser Sim Engine";
      elements.engineStatusIndicator.className = "engine-status active-browser";
      elements.localModal.classList.add("hidden");
    });
    elements.checkBridgeBtn?.addEventListener("click", async () => {
      elements.bridgeStatusText.textContent = "Connecting to localhost:8080...";
      const isAlive = await SimulationEngine.checkLocalBridge();
      if (isAlive) {
        SimulationEngine.mode = "local";
        elements.bridgeDot.className = "status-indicator-dot connected";
        elements.bridgeStatusText.textContent = "Connected! Local ns-3 runner detected.";
        elements.engineLabel.textContent = "Local ns-3 Core (8080)";
        elements.engineStatusIndicator.className = "engine-status active-local";
      } else {
        elements.bridgeDot.className = "status-indicator-dot disconnected";
        elements.bridgeStatusText.textContent = "Failed to connect. Start 'python3 runner.py' first.";
      }
    });
  }

  // Initialize Everything
  initEditor();
  TopologyRenderer.init();
  populateChallengeDropdown();
  setupTabs();
  setupResizers();
  setupActions();

  // Load first challenge
  selectChallenge(0);
});
