/**
 * ns-3 CodeBuddy Main Application Controller
 * Handles UI interactions, CodeMirror initialization, splitters, challenge switching,
 * Home View with Daily Challenge, and localStorage persistence for progress.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Application State
  const state = {
    challenges: NS3_CHALLENGES,
    currentChallengeIndex: 0,
    editor: null,
    localBridgeConnected: false,
    currentView: "workspace", // 'workspace' or 'home'
    solvedChallenges: new Set(JSON.parse(localStorage.getItem("ns3_solved_challenges") || "[]")),
    totalXp: parseInt(localStorage.getItem("ns3_total_xp") || "0", 10)
  };

  // DOM Elements
  const elements = {
    // Views
    homeView: document.getElementById("home-view"),
    workspaceView: document.getElementById("workspace-view"),
    brandHomeBtn: document.getElementById("brand-home-btn"),
    problemNavContainer: document.getElementById("problem-nav-container"),

    // Header Stats
    headerXp: document.getElementById("header-xp"),
    headerSolved: document.getElementById("header-solved"),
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

    // Home Page Elements
    heroResumeBtn: document.getElementById("hero-resume-btn"),
    homeStatSolved: document.getElementById("home-stat-solved"),
    homeStatXp: document.getElementById("home-stat-xp"),
    homeStatProgress: document.getElementById("home-stat-progress"),
    dailyTitle: document.getElementById("daily-title"),
    dailyDesc: document.getElementById("daily-desc"),
    dailyDiff: document.getElementById("daily-diff"),
    dailySolveBtn: document.getElementById("daily-solve-btn"),
    curriculumTracksContainer: document.getElementById("curriculum-tracks-container"),

    // Left Pane (Problem Specs)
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

    // Right Pane - Editor
    editorTextarea: document.getElementById("code-editor"),
    resetCodeBtn: document.getElementById("reset-code-btn"),
    formatCodeBtn: document.getElementById("format-code-btn"),
    copyCodeBtn: document.getElementById("copy-code-btn"),
    cursorPos: document.getElementById("cursor-pos"),
    editorSection: document.getElementById("editor-section"),

    // Right Pane - Bottom Output Section
    bottomOutputSection: document.getElementById("bottom-output-section"),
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
    resizerMain: document.getElementById("resizer-main"),
    resizerVertical: document.getElementById("resizer-vertical"),
    paneLeft: document.getElementById("pane-problem"),
    paneRightSplit: document.getElementById("pane-right-container"),

    // Google Auth & Cloud Sync UI
    googleSigninBtn: document.getElementById("google-signin-btn"),
    homeGoogleSigninBtn: document.getElementById("home-google-signin-btn"),
    userProfileWrapper: document.getElementById("user-profile-wrapper"),
    userProfileBtn: document.getElementById("user-profile-btn"),
    userAvatar: document.getElementById("user-avatar"),
    userShortName: document.getElementById("user-short-name"),
    syncStatusDot: document.getElementById("sync-status-dot"),
    userDropdown: document.getElementById("user-dropdown"),
    userFullName: document.getElementById("user-full-name"),
    userEmail: document.getElementById("user-email"),
    userSyncLabel: document.getElementById("user-sync-label"),
    manualSyncBtn: document.getElementById("manual-sync-btn"),
    googleSignoutBtn: document.getElementById("google-signout-btn"),
    homeAuthBanner: document.getElementById("home-auth-banner"),
    homeAuthIcon: document.getElementById("home-auth-icon"),
    homeAuthTitle: document.getElementById("home-auth-title"),
    homeAuthSub: document.getElementById("home-auth-sub"),
    homeAuthActions: document.getElementById("home-auth-actions"),
    firebaseSetupModal: document.getElementById("firebase-setup-modal"),
    closeFirebaseModalBtn: document.getElementById("close-firebase-modal-btn"),
    continueGuestBtn: document.getElementById("continue-guest-btn"),
    copyRulesBtn: document.getElementById("copy-rules-btn"),
    firestoreRulesCode: document.getElementById("firestore-rules-code")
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

    // Save code draft to localStorage on change
    state.editor.on("change", () => {
      const ch = state.challenges[state.currentChallengeIndex];
      if (ch) {
        localStorage.setItem(`ns3_code_${ch.id}`, state.editor.getValue());
      }
    });

    // Keyboard Shortcut: Ctrl+Enter to Run
    state.editor.setOption("extraKeys", {
      "Ctrl-Enter": () => handleRunTests(),
      "Cmd-Enter": () => handleRunTests()
    });

    // Ensure CodeMirror recalculates dimensions on window resize and initial mount
    window.addEventListener("resize", () => {
      if (state.editor) state.editor.refresh();
    });
    setTimeout(() => {
      if (state.editor) state.editor.refresh();
    }, 50);
  }

  // 2. View Toggle: Home Dashboard vs Workspace
  function switchView(viewName) {
    state.currentView = viewName;
    if (viewName === "home") {
      elements.homeView.classList.remove("hidden");
      elements.workspaceView.classList.add("hidden");
      renderHomeStats();
      renderCurriculumGrid();
    } else {
      elements.homeView.classList.add("hidden");
      elements.workspaceView.classList.remove("hidden");
      if (state.editor) {
        setTimeout(() => state.editor.refresh(), 50);
      }
    }
  }

  // 3. Update Stats & Persistence
  function updateProgressStats() {
    const total = state.challenges.length;
    const solved = state.solvedChallenges.size;
    const pct = Math.round((solved / total) * 100);

    // Header stats
    elements.headerXp.textContent = `${state.totalXp} XP`;
    elements.headerSolved.textContent = `${solved}/${total} Solved`;

    // Home stats
    if (elements.homeStatSolved) elements.homeStatSolved.textContent = `${solved} / ${total}`;
    if (elements.homeStatXp) elements.homeStatXp.textContent = `${state.totalXp} XP`;
    if (elements.homeStatProgress) elements.homeStatProgress.textContent = `${pct}%`;

    // Persist
    localStorage.setItem("ns3_solved_challenges", JSON.stringify(Array.from(state.solvedChallenges)));
    localStorage.setItem("ns3_total_xp", state.totalXp.toString());
  }

  function renderHomeStats() {
    updateProgressStats();

    // Determine Daily Challenge (e.g. first unsolved or based on day of year)
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    let dailyIndex = dayOfYear % state.challenges.length;

    // If already solved, try finding first unsolved
    const firstUnsolved = state.challenges.findIndex(c => !state.solvedChallenges.has(c.id));
    if (firstUnsolved !== -1) dailyIndex = firstUnsolved;

    const dailyCh = state.challenges[dailyIndex];
    elements.dailyTitle.textContent = `${dailyCh.number}. ${dailyCh.title}`;
    elements.dailyDesc.textContent = dailyCh.story;
    elements.dailyDiff.textContent = dailyCh.difficulty;
    elements.dailyDiff.className = `difficulty-tag ${dailyCh.difficulty}`;

    elements.dailySolveBtn.onclick = () => {
      selectChallenge(dailyIndex);
      switchView("workspace");
    };

    elements.heroResumeBtn.onclick = () => {
      const idx = firstUnsolved !== -1 ? firstUnsolved : 0;
      selectChallenge(idx);
      switchView("workspace");
    };
  }

  function renderCurriculumGrid() {
    elements.curriculumTracksContainer.innerHTML = "";
    state.challenges.forEach((ch, idx) => {
      const isSolved = state.solvedChallenges.has(ch.id);
      const card = document.createElement("div");
      card.className = `curriculum-card ${isSolved ? "solved-card" : ""}`;
      card.innerHTML = `
        <div class="card-top">
          <span class="card-number">${ch.number}</span>
          <span class="difficulty-tag ${ch.difficulty}">${ch.difficulty}</span>
        </div>
        <div>
          <h3 class="card-title">${ch.title}</h3>
          <p class="card-desc">${ch.story}</p>
        </div>
        <div class="card-bottom">
          <span class="points-tag"><i class="fa-solid fa-award"></i> ${ch.points} XP</span>
          <span class="card-status ${isSolved ? "solved" : "unsolved"}">
            <i class="fa-solid ${isSolved ? "fa-circle-check" : "fa-circle-notch"}"></i>
            ${isSolved ? "Solved" : "Not Started"}
          </span>
        </div>
      `;

      card.addEventListener("click", () => {
        selectChallenge(idx);
        switchView("workspace");
      });

      elements.curriculumTracksContainer.appendChild(card);
    });
  }

  // 4. Populate Dropdown Menu in Header
  function populateChallengeDropdown() {
    elements.challengeListContainer.innerHTML = "";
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
        const isSolved = state.solvedChallenges.has(challenge.id);
        const item = document.createElement("div");
        item.className = "challenge-item";
        item.dataset.id = challenge.id;
        
        item.innerHTML = `
          <div class="challenge-item-left">
            <span class="problem-number">${challenge.number}</span>
            <span class="challenge-item-title">${challenge.title}</span>
          </div>
          <div class="challenge-item-right">
            ${isSolved ? '<i class="fa-solid fa-circle-check text-green"></i>' : ""}
            <span class="difficulty-tag ${challenge.difficulty}">${challenge.difficulty}</span>
          </div>
        `;

        item.addEventListener("click", () => {
          const index = state.challenges.findIndex(c => c.id === challenge.id);
          if (index !== -1) {
            selectChallenge(index);
            elements.problemDropdown.classList.add("hidden");
            if (state.currentView === "home") switchView("workspace");
          }
        });

        elements.challengeListContainer.appendChild(item);
      });
    });
  }

  // 5. Select Challenge
  function selectChallenge(index) {
    if (index < 0 || index >= state.challenges.length) return;
    state.currentChallengeIndex = index;
    const ch = state.challenges[index];

    // Header Info
    elements.currentProblemNum.textContent = ch.number;
    elements.currentProblemTitle.textContent = ch.title;

    // Dropdown highlight
    document.querySelectorAll(".challenge-item").forEach(el => {
      el.classList.toggle("active", el.dataset.id === ch.id);
    });

    // Left Pane Description Meta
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

    document.querySelectorAll(".hint-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        btn.closest(".hint-item").classList.toggle("open");
      });
    });

    // Load saved draft or starter code
    const savedDraft = localStorage.getItem(`ns3_code_${ch.id}`);
    if (state.editor) {
      state.editor.setValue(savedDraft || ch.starterCode);
      state.editor.refresh();
      setTimeout(() => {
        if (state.editor) state.editor.refresh();
      }, 30);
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

    // Coach Greeting
    const diagnosis = CodingBuddy.diagnose(savedDraft || ch.starterCode, ch, null);
    updateBuddyCoach(diagnosis);

    elements.terminalOutput.textContent = `Ready. Target challenge: [${ch.number}] ${ch.title}\nAwaiting simulation run...`;
  }

  // 6. Update Coding Buddy Coach Card
  function updateBuddyCoach(diag) {
    elements.buddyTitle.textContent = diag.title;
    elements.buddyMessage.innerHTML = diag.message;
    const avatar = elements.buddyCoachCard.querySelector(".coach-avatar i");
    if (avatar) {
      avatar.className = `fa-solid ${diag.icon || "fa-graduation-cap"}`;
    }
  }

  // 7. Run & Test Execution Handler
  async function handleRunTests() {
    const ch = state.challenges[state.currentChallengeIndex];
    const code = state.editor.getValue();

    elements.runBtn.disabled = true;
    elements.runBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Running...</span>`;
    elements.terminalOutput.textContent = `Validating C++ syntax & compiling solution.cc...\nLinking ns-3 simulation modules...`;

    // Execute through engine
    const result = await SimulationEngine.evaluate(ch, code);

    // Update Terminal
    elements.terminalOutput.textContent = result.stdout + (result.stderr ? `\n[STDERR]\n${result.stderr}` : "");

    // Update Test Results UI
    renderTestResults(result.testResults);

    // Update NetAnim Trace Inspector
    elements.traceDisplay.textContent = result.netanimXml;

    // Run Buddy Diagnosis
    const diagnosis = CodingBuddy.diagnose(code, ch, result);
    updateBuddyCoach(diagnosis);

    // Switch to Test Results tab on bottom section
    switchBottomTab("tab-test-results");

    // Check if challenge solved!
    const wasAlreadySolved = state.solvedChallenges.has(ch.id);
    if (result.success && !wasAlreadySolved) {
      state.solvedChallenges.add(ch.id);
      state.totalXp = computeTotalXp();
      updateProgressStats();
      populateChallengeDropdown();
    }

    // Quota-safe cloud sync on test run / solve (only when signed in)
    if (typeof CloudAuth !== "undefined" && CloudAuth.getCurrentUser()) {
      syncStateToCloud();
    }

    elements.runBtn.disabled = false;
    elements.runBtn.innerHTML = `<i class="fa-solid fa-play"></i> <span>Run Tests</span>`;
  }

  // 8. Render Test Results Cards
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

  // 9. Tab Switching Logic
  function setupTabs() {
    // Left Pane Tabs
    elements.paneLeft.querySelectorAll(".pane-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        elements.paneLeft.querySelectorAll(".pane-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const targetId = tab.dataset.tab;
        elements.paneLeft.querySelectorAll(".tab-pane").forEach(tp => {
          tp.classList.toggle("active", tp.id === targetId);
        });
      });
    });

    // Bottom Output Tabs
    elements.bottomOutputSection.querySelectorAll(".pane-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        elements.bottomOutputSection.querySelectorAll(".pane-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const targetId = tab.dataset.tab;
        elements.bottomOutputSection.querySelectorAll(".tab-pane").forEach(tp => {
          tp.classList.toggle("active", tp.id === targetId);
        });
      });
    });

    // Trace subtabs
    document.querySelectorAll(".trace-subtab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".trace-subtab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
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

  function switchBottomTab(tabId) {
    const tabBtn = elements.bottomOutputSection.querySelector(`.pane-tab[data-tab="${tabId}"]`);
    if (tabBtn) tabBtn.click();
  }

  // 10. Resizers (Horizontal & Vertical)
  function setupResizers() {
    let isDraggingMain = false;
    let isDraggingVertical = false;

    // Horizontal split between Left and Right
    elements.resizerMain?.addEventListener("mousedown", (e) => {
      isDraggingMain = true;
      elements.resizerMain.classList.add("dragging");
      document.body.style.cursor = "col-resize";
    });

    // Vertical split between Editor and Output
    elements.resizerVertical?.addEventListener("mousedown", (e) => {
      isDraggingVertical = true;
      elements.resizerVertical.classList.add("dragging");
      document.body.style.cursor = "row-resize";
    });

    document.addEventListener("mousemove", (e) => {
      if (isDraggingMain) {
        const leftWidth = Math.max(300, Math.min(window.innerWidth - 450, e.clientX));
        elements.paneLeft.style.width = `${leftWidth}px`;
      } else if (isDraggingVertical) {
        const containerTop = elements.paneRightSplit.getBoundingClientRect().top;
        const editorHeight = Math.max(160, Math.min(elements.paneRightSplit.clientHeight - 140, e.clientY - containerTop));
        elements.editorSection.style.height = `${editorHeight}px`;
        if (state.editor) state.editor.refresh();
      }
    });

    document.addEventListener("mouseup", () => {
      if (isDraggingMain || isDraggingVertical) {
        isDraggingMain = false;
        isDraggingVertical = false;
        elements.resizerMain?.classList.remove("dragging");
        elements.resizerVertical?.classList.remove("dragging");
        document.body.style.cursor = "default";
        if (state.editor) state.editor.refresh();
      }
    });
  }

  // 11. Wire Actions & Header Buttons
  function setupActions() {
    // Brand Logo toggles Home Page
    elements.brandHomeBtn?.addEventListener("click", () => {
      if (state.currentView === "workspace") {
        switchView("home");
      } else {
        switchView("workspace");
      }
    });

    // Dropdown menu toggle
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
          alert("🎉 Outstanding! Your solution passed all test suites and is accepted!");
        }
      }, 500);
    });

    // Reset code
    elements.resetCodeBtn?.addEventListener("click", () => {
      const ch = state.challenges[state.currentChallengeIndex];
      if (confirm("Reset current code to starter boilerplate?")) {
        state.editor.setValue(ch.starterCode);
        localStorage.removeItem(`ns3_code_${ch.id}`);
      }
    });

    // Format code
    elements.formatCodeBtn?.addEventListener("click", () => {
      const totalLines = state.editor.lineCount();
      for (let i = 0; i < totalLines; i++) {
        state.editor.indentLine(i);
      }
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
      elements.engineLabel.textContent = "In-Browser Sim";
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

  // 12. Cloud Auth & Quota-Safe Progress Sync
  function computeTotalXp() {
    return state.challenges.reduce((sum, ch) => {
      return sum + (state.solvedChallenges.has(ch.id) ? (ch.points || 0) : 0);
    }, 0);
  }

  function syncStateToCloud() {
    if (typeof CloudAuth === "undefined" || !CloudAuth.getCurrentUser()) return;
    const ch = state.challenges[state.currentChallengeIndex];
    const drafts = CloudAuth.collectLocalDrafts(state.challenges);
    return CloudAuth.saveProgressToCloud({
      solvedIds: state.solvedChallenges,
      totalXp: state.totalXp,
      drafts: drafts,
      lastChallengeId: ch ? ch.id : null
    });
  }

  function updateAuthUI(user) {
    if (user) {
      elements.googleSigninBtn?.classList.add("hidden");
      elements.userProfileWrapper?.classList.remove("hidden");

      const firstName = (user.displayName || "Student").split(" ")[0];
      if (elements.userAvatar) {
        elements.userAvatar.src = user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firstName)}&background=1e293b&color=38bdf8`;
      }
      if (elements.userShortName) elements.userShortName.textContent = firstName;
      if (elements.userFullName) elements.userFullName.textContent = user.displayName || "ns-3 Learner";
      if (elements.userEmail) elements.userEmail.textContent = user.email || "";

      // Update Home Banner
      elements.homeAuthBanner?.classList.add("signed-in");
      if (elements.homeAuthIcon) elements.homeAuthIcon.innerHTML = `<i class="fa-solid fa-cloud-check"></i>`;
      if (elements.homeAuthTitle) elements.homeAuthTitle.textContent = `Welcome back, ${firstName}!`;
      if (elements.homeAuthSub) elements.homeAuthSub.textContent = `Your solved challenges, XP, and code drafts are synced with ${user.email || "your Google account"}.`;
      if (elements.homeAuthActions) {
        elements.homeAuthActions.innerHTML = `<span class="user-sync-pill"><i class="fa-solid fa-circle-check"></i> Cloud Sync Active</span>`;
      }
    } else {
      elements.googleSigninBtn?.classList.remove("hidden");
      elements.userProfileWrapper?.classList.add("hidden");
      elements.userDropdown?.classList.add("hidden");

      // Restore Guest Home Banner
      elements.homeAuthBanner?.classList.remove("signed-in");
      if (elements.homeAuthIcon) elements.homeAuthIcon.innerHTML = `<i class="fa-brands fa-google"></i>`;
      if (elements.homeAuthTitle) elements.homeAuthTitle.textContent = "Track your ns-3 progress with Gmail (100% Free)";
      if (elements.homeAuthSub) elements.homeAuthSub.textContent = "Sign in with Google to save solved challenges, XP, and C++ code drafts across any device.";
      if (elements.homeAuthActions) {
        elements.homeAuthActions.innerHTML = `
          <button id="home-google-signin-btn" class="btn-google btn-google-lg">
            <i class="fa-brands fa-google"></i>
            <span>Sign in with Google</span>
          </button>
        `;
        document.getElementById("home-google-signin-btn")?.addEventListener("click", () => {
          CloudAuth.signInWithGoogle();
        });
      }
    }
  }

  function updateSyncStatusUI(status, detail) {
    if (elements.syncStatusDot) {
      elements.syncStatusDot.className = `sync-dot ${status}`;
      elements.syncStatusDot.title = detail || status;
    }
    if (elements.userSyncLabel) {
      elements.userSyncLabel.className = `user-sync-pill ${status}`;
      const icon = status === "syncing"
        ? "fa-spinner fa-spin"
        : (status === "synced" ? "fa-cloud-arrow-up" : "fa-cloud-slash");
      elements.userSyncLabel.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${detail || status}</span>`;
    }
  }

  function setupCloudAuth() {
    if (typeof CloudAuth === "undefined") return;

    elements.googleSigninBtn?.addEventListener("click", () => CloudAuth.signInWithGoogle());
    elements.homeGoogleSigninBtn?.addEventListener("click", () => CloudAuth.signInWithGoogle());

    elements.userProfileBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      elements.userDropdown?.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
      if (elements.userProfileWrapper && !elements.userProfileWrapper.contains(e.target)) {
        elements.userDropdown?.classList.add("hidden");
      }
    });

    elements.manualSyncBtn?.addEventListener("click", async () => {
      await syncStateToCloud();
      elements.userDropdown?.classList.add("hidden");
    });

    elements.googleSignoutBtn?.addEventListener("click", async () => {
      elements.userDropdown?.classList.add("hidden");
      await CloudAuth.signOut();
    });

    // Firebase Setup Guide Modal listeners
    const closeSetupModal = () => elements.firebaseSetupModal?.classList.add("hidden");
    elements.closeFirebaseModalBtn?.addEventListener("click", closeSetupModal);
    elements.continueGuestBtn?.addEventListener("click", closeSetupModal);
    elements.copyRulesBtn?.addEventListener("click", () => {
      const rulesText = elements.firestoreRulesCode?.textContent || "";
      navigator.clipboard.writeText(rulesText);
      elements.copyRulesBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied Rules!`;
      setTimeout(() => {
        elements.copyRulesBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy Security Rules`;
      }, 2000);
    });

    CloudAuth.init({
      onAuthChange: (user) => {
        updateAuthUI(user);
      },
      onSyncStatusChange: (status, detail) => {
        updateSyncStatusUI(status, detail);
      },
      onCloudDataLoaded: (cloudData, isNewCloudDoc) => {
        // 1. Merge solved challenges (Union of local guest + cloud)
        const cloudSolved = new Set(cloudData.solvedChallenges || []);
        const localHadExtra = Array.from(state.solvedChallenges).some(id => !cloudSolved.has(id));
        cloudSolved.forEach(id => state.solvedChallenges.add(id));

        // 2. Recalculate XP cleanly from merged solved set (works for any future challenge count)
        state.totalXp = computeTotalXp();

        // 3. Merge code drafts (restore cloud drafts where local has none)
        const cloudDrafts = cloudData.drafts || {};
        const currentCh = state.challenges[state.currentChallengeIndex];
        let restoredCurrentDraft = false;

        Object.entries(cloudDrafts).forEach(([chId, codeStr]) => {
          const localVal = localStorage.getItem(`ns3_code_${chId}`);
          const targetCh = state.challenges.find(c => c.id === chId);
          if (codeStr && (!localVal || (targetCh && localVal === targetCh.starterCode))) {
            localStorage.setItem(`ns3_code_${chId}`, codeStr);
            if (currentCh && currentCh.id === chId) {
              restoredCurrentDraft = true;
            }
          }
        });

        // 4. Refresh UI
        updateProgressStats();
        populateChallengeDropdown();
        if (state.currentView === "home") {
          renderHomeStats();
          renderCurriculumGrid();
        }
        if (restoredCurrentDraft && state.editor && currentCh) {
          state.editor.setValue(localStorage.getItem(`ns3_code_${currentCh.id}`));
          state.editor.refresh();
        }

        // 5. Push merged state back to cloud if local guest had new progress or first login
        if (isNewCloudDoc || localHadExtra || Object.keys(CloudAuth.collectLocalDrafts(state.challenges)).length > Object.keys(cloudDrafts).length) {
          syncStateToCloud();
        }
      },
      onNotConfigured: () => {
        elements.firebaseSetupModal?.classList.remove("hidden");
      },
      onError: (msg) => {
        if (elements.terminalOutput) {
          elements.terminalOutput.textContent += `\n[Cloud Auth] ${msg}`;
        }
      }
    });
  }

  // Initialize
  initEditor();
  TopologyRenderer.init();
  populateChallengeDropdown();
  setupTabs();
  setupResizers();
  setupActions();
  updateProgressStats();
  setupCloudAuth();

  // Load first challenge into workspace
  selectChallenge(0);
});
