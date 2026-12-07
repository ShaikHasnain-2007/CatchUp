/**
 * CatchUp: Campus Transit Recovery Copilot
 * Main Application Logic & Privacy-Protected Interactive Controller
 */

function bootApp() {
  const data = window.CATCHUP_DATA;
  const engine = new window.TransitRecoveryEngine(data);

  // Hash of the Admin Console passcode (not stored in plaintext)
  const ADMIN_PASSCODE_HASH = "e5bcb629c38ae";

  function hashPasscode(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  // App State
  const state = {
    activeStudentIndex: -1,
    pendingStudentIndex: -1,
    isAuthenticated: false,
    isAdmin: false,
    simulatedTime: "07:28 AM",
    soundEnabled: true,
    viewMode: (typeof window !== "undefined" && window.innerWidth >= 768) ? "laptop" : "phone",
    currentView: "login",
    recoveryPlan: null,
    isOriginalScheduleOpen: false,
    isFallbackDrawerOpen: false,
    isCustomDetailsOpen: false,
    audioCtx: null,
    parentActiveTab: "radar",
    fleetCorridor: "All",
    fleetQuery: "",
    parentAlertFired: false
  };

  // ================= AUDIO FEEDBACK (Web Audio API) =================
  function initAudio() {
    if (!state.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        state.audioCtx = new AudioContext();
      }
    }
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      state.audioCtx.resume();
    }
  }

  function playTone(freq, type = "sine", duration = 0.12, gainVal = 0.06) {
    if (!state.soundEnabled) return;
    try {
      initAudio();
      if (!state.audioCtx) return;
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, state.audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      osc.stop(state.audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio error:", e);
    }
  }

  function playPanicSound() {
    playTone(320, "triangle", 0.16, 0.08);
    setTimeout(() => playTone(260, "triangle", 0.2, 0.08), 140);
  }

  function playRadarPing() {
    playTone(680, "sine", 0.06, 0.05);
  }

  function playSuccessChime() {
    playTone(523.25, "sine", 0.12, 0.06);
    setTimeout(() => playTone(659.25, "sine", 0.12, 0.06), 80);
    setTimeout(() => playTone(783.99, "sine", 0.18, 0.07), 160);
  }

  function playClick() {
    playTone(440, "sine", 0.025, 0.035);
  }

  function refreshIcons() {
    if (window.renderAllIcons) {
      window.renderAllIcons();
    } else if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function getStudentInitials(name) {
    if (!name) return "ST";
    if (name.includes("Hasnain")) return "SH";
    if (name.includes("Akshaya")) return "AT";
    if (name.includes("Deepak")) return "SD";
    if (name.includes("Anshika")) return "AK";
    if (name.includes("Rajesh")) return "SR";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getCorridorMeta(routeId) {
    if (routeId && routeId.startsWith("V-")) {
      return {
        stripeClass: "corridor-stripe-vijayawada",
        color: "#0f766e",
        dotClass: "bg-teal-600",
        label: "Vijayawada"
      };
    }
    if (routeId && routeId.startsWith("TN-")) {
      return {
        stripeClass: "corridor-stripe-tenali",
        color: "#b45309",
        dotClass: "bg-amber-600",
        label: "Tenali"
      };
    }
    return {
      stripeClass: "corridor-stripe-guntur",
      color: "#1d4ed8",
      dotClass: "bg-blue-700",
      label: "Guntur"
    };
  }

  function getStopCity(stopId, fallbackCity) {
    if (stopId && stopId.startsWith("BZA_")) return "Vijayawada";
    if (stopId && stopId.startsWith("TNL_")) return "Tenali";
    if (stopId && stopId.startsWith("GNT_")) return "Guntur";
    return fallbackCity || "Guntur";
  }

  function buildStopMapsQuery(stopId, stopName, fallbackCity) {
    const stopObj = data.stops[stopId];
    const city = getStopCity(stopId, (stopObj && stopObj.city) || fallbackCity);
    if (stopObj && stopObj.mapsQuery) {
      return stopObj.mapsQuery;
    }
    const cleanName = (stopObj ? stopObj.name : stopName || "").replace(/\s*\([^)]*\)\s*/g, " ").trim();
    return `${cleanName}, ${city}, Andhra Pradesh`;
  }

  // ================= DOM CACHE =================
  const el = {
    privacyModePill: document.getElementById("privacyModePill"),
    adminPersonasGroup: document.getElementById("adminPersonasGroup"),
    adminAccessBtn: document.getElementById("adminAccessBtn"),
    adminAccessBtnText: document.getElementById("adminAccessBtnText"),
    toggleViewModeBtn: document.getElementById("toggleViewModeBtn"),
    viewModeIcon: document.getElementById("viewModeIcon"),
    viewModeText: document.getElementById("viewModeText"),
    toggleSoundBtn: document.getElementById("toggleSoundBtn"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),
    profileChipsContainer: document.getElementById("profileChipsContainer"),
    simulatedTimeInput: document.getElementById("simulatedTimeInput"),
    applyTimeBtn: document.getElementById("applyTimeBtn"),
    appDeviceShell: document.getElementById("appDeviceShell"),
    phoneClockDisplay: document.getElementById("phoneClockDisplay"),
    appScrollContainer: document.getElementById("appScrollContainer"),
    headerGateCountdown: document.getElementById("headerGateCountdown"),

    // Screen Views
    loginView: document.getElementById("loginView"),
    activeStatusView: document.getElementById("activeStatusView"),
    reroutingSimulationView: document.getElementById("reroutingSimulationView"),
    recoveryDecisionView: document.getElementById("recoveryDecisionView"),

    // Login Elements
    loginRegNoInput: document.getElementById("loginRegNoInput"),
    clearLoginInputBtn: document.getElementById("clearLoginInputBtn"),
    loginIdlePrompt: document.getElementById("loginIdlePrompt"),
    loginErrorCard: document.getElementById("loginErrorCard"),
    loginMatchCard: document.getElementById("loginMatchCard"),
    previewRouteBadge: document.getElementById("previewRouteBadge"),
    previewStudentName: document.getElementById("previewStudentName"),
    previewStudentDept: document.getElementById("previewStudentDept"),
    previewBoarding: document.getElementById("previewBoarding"),
    previewPickup: document.getElementById("previewPickup"),
    submitLoginBtn: document.getElementById("submitLoginBtn"),
    toggleCustomDetailsBtn: document.getElementById("toggleCustomDetailsBtn"),
    customDetailsContent: document.getElementById("customDetailsContent"),
    customDetailsArrow: document.getElementById("customDetailsArrow"),
    customNameInput: document.getElementById("customNameInput"),
    customCorridorSelect: document.getElementById("customCorridorSelect"),
    customRouteSelect: document.getElementById("customRouteSelect"),
    customStopSelect: document.getElementById("customStopSelect"),
    customClassInput: document.getElementById("customClassInput"),
    customCutoffSelect: document.getElementById("customCutoffSelect"),
    applyCustomDetailsBtn: document.getElementById("applyCustomDetailsBtn"),

    // Public vs Admin Right Column
    publicPrivacyOverview: document.getElementById("publicPrivacyOverview"),
    openAdminPanelBtn: document.getElementById("openAdminPanelBtn"),
    adminDirectoryCard: document.getElementById("adminDirectoryCard"),
    adminLogoutBtn: document.getElementById("adminLogoutBtn"),
    adminSearchInput: document.getElementById("adminSearchInput"),
    adminDirectoryResults: document.getElementById("adminDirectoryResults"),
    quickLoginList: document.getElementById("quickLoginList"),

    // Admin Auth Modal
    adminModal: document.getElementById("adminModal"),
    closeAdminModalBtn: document.getElementById("closeAdminModalBtn"),
    adminPasscodeInput: document.getElementById("adminPasscodeInput"),
    adminPasscodeError: document.getElementById("adminPasscodeError"),
    adminPasscodeSubmitBtn: document.getElementById("adminPasscodeSubmitBtn"),

    // Active Status Elements
    headerSwitchStudentBtn: document.getElementById("headerSwitchStudentBtn"),
    studentCityHeader: document.getElementById("studentCityHeader"),
    studentPassCard: document.getElementById("studentPassCard"),
    studentAvatarContainer: document.getElementById("studentAvatarContainer"),
    studentInitials: document.getElementById("studentInitials"),
    studentName: document.getElementById("studentName"),
    studentRegNo: document.getElementById("studentRegNo"),
    studentDept: document.getElementById("studentDept"),
    routeBadge: document.getElementById("routeBadge"),
    boardingPointName: document.getElementById("boardingPointName"),
    scheduledTimeDisplay: document.getElementById("scheduledTimeDisplay"),
    labTimeBadge: document.getElementById("labTimeBadge"),
    labSubjectName: document.getElementById("labSubjectName"),
    attendanceWarningText: document.getElementById("attendanceWarningText"),
    busStatusPill: document.getElementById("busStatusPill"),
    passedTimeLabel: document.getElementById("passedTimeLabel"),
    currentTimeDisplayHero: document.getElementById("currentTimeDisplayHero"),
    departureNoticeText: document.getElementById("departureNoticeText"),
    panicButton: document.getElementById("panicButton"),
    toggleOriginalScheduleBtn: document.getElementById("toggleOriginalScheduleBtn"),
    origSchedTitle: document.getElementById("origSchedTitle"),
    origSchedArrow: document.getElementById("origSchedArrow"),
    originalScheduleContent: document.getElementById("originalScheduleContent"),
    activeCorridorMapCanvas: document.getElementById("activeCorridorMapCanvas"),

    // Simulation Elements
    simScanStatusText: document.getElementById("simScanStatusText"),
    simProgressBar: document.getElementById("simProgressBar"),
    scanLog1: document.getElementById("scanLog1"),
    scanLog2: document.getElementById("scanLog2"),
    scanLog3: document.getElementById("scanLog3"),
    scanLog4: document.getElementById("scanLog4"),

    // Decision Elements
    aiConfidenceBadge: document.getElementById("aiConfidenceBadge"),
    targetBusTitle: document.getElementById("targetBusTitle"),
    targetDriverMeta: document.getElementById("targetDriverMeta"),
    metricWalkDist: document.getElementById("metricWalkDist"),
    metricWalkTime: document.getElementById("metricWalkTime"),
    metricBusEta: document.getElementById("metricBusEta"),
    metricSafetyBuffer: document.getElementById("metricSafetyBuffer"),
    campusGateEtaText: document.getElementById("campusGateEtaText"),
    copilotRationaleText: document.getElementById("copilotRationaleText"),
    transitMapCanvas: document.getElementById("transitMapCanvas"),
    stepDirectivesContainer: document.getElementById("stepDirectivesContainer"),
    openWalkingNavBtn: document.getElementById("openWalkingNavBtn"),
    openAdvisorModalBtn: document.getElementById("openAdvisorModalBtn"),
    toggleFallbackDrawerBtn: document.getElementById("toggleFallbackDrawerBtn"),
    fallbackDrawerContent: document.getElementById("fallbackDrawerContent"),
    fallbackCount: document.getElementById("fallbackCount"),
    fallbackArrow: document.getElementById("fallbackArrow"),

    // Modals
    walkingNavModal: document.getElementById("walkingNavModal"),
    closeWalkingNavBtn: document.getElementById("closeWalkingNavBtn"),
    closeNavModalSecondaryBtn: document.getElementById("closeNavModalSecondaryBtn"),
    navHeadingSub: document.getElementById("navHeadingSub"),
    navNextDirective: document.getElementById("navNextDirective"),
    navDistRem: document.getElementById("navDistRem"),
    navTimeRem: document.getElementById("navTimeRem"),
    navBusArrival: document.getElementById("navBusArrival"),
    navTargetAddress: document.getElementById("navTargetAddress"),
    googleMapsExternalBtn: document.getElementById("googleMapsExternalBtn"),

    advisorModal: document.getElementById("advisorModal"),
    closeAdvisorModalBtn: document.getElementById("closeAdvisorModalBtn"),
    memoAdvisorName: document.getElementById("memoAdvisorName"),
    memoStudentName: document.getElementById("memoStudentName"),
    memoRegNo: document.getElementById("memoRegNo"),
    memoLabClass: document.getElementById("memoLabClass"),
    memoMissedRoute: document.getElementById("memoMissedRoute"),
    memoBackupRoute: document.getElementById("memoBackupRoute"),
    memoEtaArrival: document.getElementById("memoEtaArrival"),
    copyMemoBtn: document.getElementById("copyMemoBtn"),
    copyMemoBtnText: document.getElementById("copyMemoBtnText"),
    whatsappMemoBtn: document.getElementById("whatsappMemoBtn"),

    helplineModal: document.getElementById("helplineModal"),
    openHelplineBtn: document.getElementById("openHelplineBtn"),
    closeHelplineBtn: document.getElementById("closeHelplineBtn"),
    helplineDriverName: document.getElementById("helplineDriverName"),
    helplineDriverCallBtn: document.getElementById("helplineDriverCallBtn"),

    // Parent Portal & Radar
    openParentPortalBtn: document.getElementById("openParentPortalBtn"),
    openParentPortalActiveBtn: document.getElementById("openParentPortalActiveBtn"),
    sendParentPingBtn: document.getElementById("sendParentPingBtn"),
    activeParentName: document.getElementById("activeParentName"),
    activeParentPhone: document.getElementById("activeParentPhone"),

    parentIncidentAlertCard: document.getElementById("parentIncidentAlertCard"),
    parentAlertStatusDesc: document.getElementById("parentAlertStatusDesc"),
    notifiedParentName: document.getElementById("notifiedParentName"),
    notifiedParentPhone: document.getElementById("notifiedParentPhone"),
    viewParentAlertDetailsBtn: document.getElementById("viewParentAlertDetailsBtn"),

    parentAlertToast: document.getElementById("parentAlertToast"),
    parentToastTime: document.getElementById("parentToastTime"),
    parentToastText: document.getElementById("parentToastText"),
    toastOpenParentPortalBtn: document.getElementById("toastOpenParentPortalBtn"),
    toastDismissBtn: document.getElementById("toastDismissBtn"),

    parentPortalModal: document.getElementById("parentPortalModal"),
    closeParentPortalBtn: document.getElementById("closeParentPortalBtn"),
    closeParentPortalFooterBtn: document.getElementById("closeParentPortalFooterBtn"),
    parentTabAlertsBtn: document.getElementById("parentTabAlertsBtn"),
    parentTabRadarBtn: document.getElementById("parentTabRadarBtn"),
    parentTabAlertsContent: document.getElementById("parentTabAlertsContent"),
    parentTabRadarContent: document.getElementById("parentTabRadarContent"),
    parentAlertsLockedNotice: document.getElementById("parentAlertsLockedNotice"),
    parentAlertsBody: document.getElementById("parentAlertsBody"),

    parentModalIncidentPill: document.getElementById("parentModalIncidentPill"),
    parentModalIncidentDesc: document.getElementById("parentModalIncidentDesc"),
    portalParentName: document.getElementById("portalParentName"),
    portalParentPhone: document.getElementById("portalParentPhone"),
    portalSendWhatsAppBtn: document.getElementById("portalSendWhatsAppBtn"),
    portalSendSmsBtn: document.getElementById("portalSendSmsBtn"),
    portalCopyLinkBtn: document.getElementById("portalCopyLinkBtn"),
    portalCopyLinkText: document.getElementById("portalCopyLinkText"),
    portalBubbleTime: document.getElementById("portalBubbleTime"),
    waParentGreeting: document.getElementById("waParentGreeting"),
    waStudentName: document.getElementById("waStudentName"),
    waStudentReg: document.getElementById("waStudentReg"),
    waMissedRoute: document.getElementById("waMissedRoute"),
    waMissedStop: document.getElementById("waMissedStop"),
    waMissedTime: document.getElementById("waMissedTime"),
    waTargetBus: document.getElementById("waTargetBus"),
    waTargetStop: document.getElementById("waTargetStop"),
    waDriverContact: document.getElementById("waDriverContact"),
    waEtaArrival: document.getElementById("waEtaArrival"),
    waTrackingUrl: document.getElementById("waTrackingUrl"),

    fleetCorridorFilterPills: document.getElementById("fleetCorridorFilterPills"),
    fleetSearchInput: document.getElementById("fleetSearchInput"),
    fleetRadarCanvas: document.getElementById("fleetRadarCanvas"),
    fleetTotalCount: document.getElementById("fleetTotalCount"),
    fleetActiveCount: document.getElementById("fleetActiveCount"),
    fleetBusListContainer: document.getElementById("fleetBusListContainer"),

    // Bottom Navigation
    navLoginBtn: document.getElementById("navLoginBtn"),
    navHomeBtn: document.getElementById("navHomeBtn"),
    navRecoveryBtn: document.getElementById("navRecoveryBtn"),
    navParentBtn: document.getElementById("navParentBtn"),
    navHelplineBtn: document.getElementById("navHelplineBtn")
  };

  // ================= DIRECTORY RESOLUTION HELPER =================
  function resolveDirectoryStudent(dirMatch) {
    const existingIdx = data.students.findIndex(
      (s) => s.regNo.toLowerCase() === dirMatch.regNo.toLowerCase()
    );
    if (existingIdx !== -1) return existingIdx;

    const routeObj = data.routes.find((r) => r.routeId === dirMatch.route);
    let resolvedStopId = "GNT_MILITARY_CANTEEN";
    let resolvedStopName = dirMatch.stop || "Designated Stop";
    let resolvedTime = "07:30 AM";

    if (routeObj && routeObj.stops && routeObj.stops.length > 0) {
      const stopNameLower = (dirMatch.stop || "").trim().toLowerCase();
      const matchedStop = routeObj.stops.find((st) => {
        const stObj = data.stops[st.stopId];
        const candidateName = (st.stopName || (stObj && stObj.name) || "").toLowerCase();
        return stopNameLower && stopNameLower !== "designated stop" && (
          candidateName.includes(stopNameLower) || stopNameLower.includes(candidateName)
        );
      });
      const chosenStop = matchedStop || routeObj.stops[Math.min(1, routeObj.stops.length - 1)];
      const stopObj = data.stops[chosenStop.stopId];
      resolvedStopId = chosenStop.stopId;
      resolvedStopName = (stopObj && stopObj.name) || chosenStop.stopName || dirMatch.stop;
      resolvedTime = chosenStop.time || "07:30 AM";
    }

    const ephemStudent = {
      regNo: dirMatch.regNo,
      name: dirMatch.name,
      dept: dirMatch.dept || "SRM University AP",
      phone: "On File (Student Portal)",
      photo: "",
      defaultRoute: dirMatch.route,
      boardingPointId: resolvedStopId,
      boardingPointName: resolvedStopName,
      scheduledPickupTime: resolvedTime,
      morningClass: "Morning Academic Session",
      classLocation: "Main Academic Block",
      classTime: "08:30 AM",
      advisorName: "Class Advisor",
      advisorEmail: "advisor@srmap.edu.in",
      advisorPhone: "+91 863 234 3000",
      parentName: "Registered Guardian",
      parentPhone: "On File (University Portal)",
      attendanceStatus: "Active Student Record",
      city: dirMatch.city || getStopCity(resolvedStopId, "Guntur")
    };
    data.students.push(ephemStudent);
    return data.students.length - 1;
  }

  // ================= ADMIN-ONLY RENDERING =================
  function renderProfileChips() {
    if (!state.isAdmin) {
      el.profileChipsContainer.innerHTML = "";
      return;
    }
    el.profileChipsContainer.innerHTML = "";
    data.students.slice(0, 6).forEach((student, index) => {
      const isSelected = state.isAuthenticated && index === state.activeStudentIndex;
      const meta = getCorridorMeta(student.defaultRoute);
      const chip = document.createElement("button");
      chip.className = `px-2.5 py-1 rounded-lg font-medium text-[11px] pressable flex items-center gap-1.5 ${
        isSelected
          ? "bg-blue-700 text-white"
          : "bg-zinc-100 hover:bg-zinc-200/70 text-zinc-700 border border-zinc-200"
      }`;

      let displayName = student.name.split(" ")[0];
      if (student.name.includes("Hasnain")) displayName = "Hasnain";
      else if (student.name.includes("Akshaya")) displayName = "Akshaya";
      else if (student.name.includes("Deepak")) displayName = "Deepak";
      else if (student.name.includes("Anshika")) displayName = "Anshika";
      else if (student.name.includes("Rajesh")) displayName = "Rajesh";
      else if (student.name.includes("Pranathi")) displayName = "Pranathi";

      chip.innerHTML = `
        <span class="w-1.5 h-1.5 rounded-full ${isSelected ? "bg-emerald-300" : meta.dotClass}"></span>
        <span>${displayName}</span>
        <span class="font-mono opacity-75">${student.defaultRoute}</span>
      `;
      chip.addEventListener("click", () => {
        playClick();
        selectStudent(index, true);
        switchToView("activeStatus");
      });
      el.profileChipsContainer.appendChild(chip);
    });
  }

  function renderQuickLoginList() {
    if (!state.isAdmin) {
      el.quickLoginList.innerHTML = "";
      return;
    }
    el.quickLoginList.innerHTML = "";
    data.students.slice(0, 5).forEach((student, index) => {
      const isSelected = state.isAuthenticated && index === state.activeStudentIndex;
      const meta = getCorridorMeta(student.defaultRoute);
      const card = document.createElement("div");
      card.className = `p-3 rounded-xl border ${meta.stripeClass} transition-colors flex items-center justify-between gap-3 cursor-pointer pressable ${
        isSelected
          ? "bg-blue-50/50 border-blue-300"
          : "bg-white border-zinc-200 hover:bg-stone-50 hover:border-zinc-300"
      }`;

      const initials = getStudentInitials(student.name);

      card.innerHTML = `
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-700 to-teal-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
            ${initials}
          </div>
          <div class="min-w-0">
            <h4 class="text-xs font-bold leading-tight text-zinc-900 truncate">${student.name}</h4>
            <p class="text-[11px] text-zinc-500 font-mono mt-0.5">${student.regNo} • ${student.city}</p>
            <p class="text-[11px] text-zinc-600 truncate">${student.boardingPointName}</p>
          </div>
        </div>
        <div class="text-right shrink-0">
          <span class="badge-pill badge-neutral font-mono">${student.defaultRoute}</span>
          <p class="text-[11px] font-mono text-zinc-800 font-semibold mt-1">${student.scheduledPickupTime}</p>
        </div>
      `;

      card.addEventListener("click", () => {
        playClick();
        selectStudent(index, true);
        el.loginRegNoInput.value = student.regNo;
        updateLoginMatchPreview(student);
        setTimeout(() => {
          playSuccessChime();
          switchToView("activeStatus");
        }, 120);
      });

      el.quickLoginList.appendChild(card);
    });
  }

  function renderAdminDirectorySearch(query) {
    if (!state.isAdmin || !el.adminDirectoryResults) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      el.adminDirectoryResults.classList.add("hidden");
      el.adminDirectoryResults.innerHTML = "";
      return;
    }

    el.adminDirectoryResults.classList.remove("hidden");
    const matches = (data.directory || []).filter(
      (d) =>
        d.regNo.toLowerCase().includes(q) ||
        d.name.toLowerCase().includes(q) ||
        d.route.toLowerCase().includes(q) ||
        (d.stop && d.stop.toLowerCase().includes(q))
    ).slice(0, 20);

    if (matches.length === 0) {
      el.adminDirectoryResults.innerHTML = `<p class="text-xs text-zinc-500 py-2">No directory records matching "${query}".</p>`;
      return;
    }

    el.adminDirectoryResults.innerHTML = "";
    matches.forEach((entry) => {
      const meta = getCorridorMeta(entry.route);
      const row = document.createElement("div");
      row.className = `p-2.5 rounded-lg border border-zinc-200 ${meta.stripeClass} bg-zinc-50 hover:bg-blue-50/40 flex items-center justify-between gap-2 cursor-pointer text-xs pressable`;
      row.innerHTML = `
        <div class="min-w-0">
          <p class="font-semibold text-zinc-900 truncate">${entry.name} <span class="font-mono text-blue-700 font-medium">(${entry.regNo})</span></p>
          <p class="text-[11px] text-zinc-500 truncate">${entry.stop} • ${entry.dept}</p>
        </div>
        <span class="badge-pill badge-neutral font-mono shrink-0">${entry.route}</span>
      `;
      row.addEventListener("click", () => {
        playClick();
        const idx = resolveDirectoryStudent(entry);
        selectStudent(idx, true);
        el.loginRegNoInput.value = entry.regNo;
        updateLoginMatchPreview(data.students[idx]);
        playSuccessChime();
        switchToView("activeStatus");
      });
      el.adminDirectoryResults.appendChild(row);
    });
  }

  function unlockAdminMode() {
    state.isAdmin = true;
    if (el.privacyModePill) {
      el.privacyModePill.className = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold";
      el.privacyModePill.innerHTML = `<i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-700"></i><span>Admin Mode</span>`;
    }
    if (el.adminAccessBtnText) el.adminAccessBtnText.textContent = "Lock Admin";
    if (el.adminPersonasGroup) el.adminPersonasGroup.classList.remove("hidden");
    if (el.publicPrivacyOverview) el.publicPrivacyOverview.classList.add("hidden");
    if (el.adminDirectoryCard) el.adminDirectoryCard.classList.remove("hidden");
    renderProfileChips();
    renderQuickLoginList();
    updateParentSafeguardInfo();
    refreshIcons();
  }

  function lockAdminMode() {
    state.isAdmin = false;
    if (el.privacyModePill) {
      el.privacyModePill.className = "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-[11px] font-semibold";
      el.privacyModePill.innerHTML = `<i data-lucide="shield-check" class="w-3.5 h-3.5 text-blue-700"></i><span>Private Student Access</span>`;
    }
    if (el.adminAccessBtnText) el.adminAccessBtnText.textContent = "Admin";
    if (el.adminPersonasGroup) el.adminPersonasGroup.classList.add("hidden");
    if (el.publicPrivacyOverview) el.publicPrivacyOverview.classList.remove("hidden");
    if (el.adminDirectoryCard) el.adminDirectoryCard.classList.add("hidden");
    if (el.adminSearchInput) el.adminSearchInput.value = "";
    if (el.adminDirectoryResults) {
      el.adminDirectoryResults.innerHTML = "";
      el.adminDirectoryResults.classList.add("hidden");
    }
    el.profileChipsContainer.innerHTML = "";
    el.quickLoginList.innerHTML = "";
    signOutSession();
    refreshIcons();
  }

  // ================= EXACT PRIVATE LOGIN LOOKUP =================
  function setClassFlag(elem, cls, active) {
    if (!elem) return;
    if (active) elem.classList.add(cls);
    else elem.classList.remove(cls);
  }

  function setSubmitEnabled(enabled) {
    if (!el.submitLoginBtn) return;
    el.submitLoginBtn.disabled = !enabled;
    setClassFlag(el.submitLoginBtn, "opacity-50", !enabled);
    setClassFlag(el.submitLoginBtn, "cursor-not-allowed", !enabled);
  }

  function updateLoginMatchPreview(student) {
    if (!student) {
      el.loginMatchCard.classList.add("hidden");
      setSubmitEnabled(false);
      return;
    }
    el.loginIdlePrompt.classList.add("hidden");
    el.loginErrorCard.classList.add("hidden");
    el.loginMatchCard.classList.remove("hidden");
    el.previewRouteBadge.textContent = `Route ${student.defaultRoute}`;
    el.previewStudentName.textContent = student.name;
    el.previewStudentDept.textContent = student.dept;
    el.previewBoarding.textContent = student.boardingPointName;
    el.previewPickup.textContent = student.scheduledPickupTime;
    setSubmitEnabled(true);
  }

  function handleLoginInputSearch(val, showNotFoundOnShort = false) {
    const q = val.trim().toLowerCase();
    state.pendingStudentIndex = -1;

    if (!q) {
      el.clearLoginInputBtn.classList.add("hidden");
      el.loginMatchCard.classList.add("hidden");
      el.loginErrorCard.classList.add("hidden");
      el.loginIdlePrompt.classList.remove("hidden");
      setSubmitEnabled(false);
      return;
    }

    el.clearLoginInputBtn.classList.remove("hidden");

    // STRICT EXACT MATCH ONLY (no partial substring leaks!)
    const exactStudentIdx = data.students.findIndex(
      (s) => s.regNo.trim().toLowerCase() === q
    );

    if (exactStudentIdx !== -1) {
      state.pendingStudentIndex = exactStudentIdx;
      updateLoginMatchPreview(data.students[exactStudentIdx]);
      return;
    }

    if (data.directory) {
      const exactDirMatch = data.directory.find(
        (d) => d.regNo.trim().toLowerCase() === q
      );
      if (exactDirMatch) {
        const idx = resolveDirectoryStudent(exactDirMatch);
        state.pendingStudentIndex = idx;
        updateLoginMatchPreview(data.students[idx]);
        return;
      }
    }

    // No exact match yet
    el.loginMatchCard.classList.add("hidden");
    setSubmitEnabled(false);

    if (showNotFoundOnShort || q.length >= 13) {
      el.loginIdlePrompt.classList.add("hidden");
      el.loginErrorCard.classList.remove("hidden");
    } else {
      el.loginErrorCard.classList.add("hidden");
      el.loginIdlePrompt.classList.remove("hidden");
    }
  }

  function signOutSession() {
    state.activeStudentIndex = -1;
    state.pendingStudentIndex = -1;
    state.isAuthenticated = false;
    state.recoveryPlan = null;
    state.parentAlertFired = false;

    if (el.loginRegNoInput) {
      el.loginRegNoInput.value = "";
      handleLoginInputSearch("");
    }
    if (el.headerGateCountdown) el.headerGateCountdown.classList.add("hidden");
    if (el.studentCityHeader) el.studentCityHeader.textContent = "Campus Transit Recovery • Private Portal";

    // Clear sensitive DOM fields
    ["studentName", "studentRegNo", "studentDept", "boardingPointName", "scheduledTimeDisplay",
     "activeParentName", "activeParentPhone", "portalParentName", "portalParentPhone",
     "notifiedParentName", "notifiedParentPhone"].forEach((id) => {
      if (el[id]) el[id].textContent = "—";
    });
    document.querySelectorAll("[data-driver-name]").forEach((n) => {
      n.textContent = "Sign in to view your bus driver";
    });
    document.querySelectorAll("[data-driver-call]").forEach((n) => {
      n.href = "tel:+918632343000";
    });

    updateParentSafeguardInfo();
    switchToView("login");
  }

  // ================= CUSTOM DROPDOWNS =================
  function populateCustomDropdowns() {
    const selectedCorridor = el.customCorridorSelect.value;
    el.customRouteSelect.innerHTML = "";

    const filteredRoutes = data.routes.filter((r) => {
      if (selectedCorridor === "Guntur") return r.routeId.startsWith("G-");
      if (selectedCorridor === "Vijayawada") return r.routeId.startsWith("V-");
      if (selectedCorridor === "Tenali") return r.routeId.startsWith("TN-");
      return true;
    });

    filteredRoutes.forEach((route) => {
      const opt = document.createElement("option");
      opt.value = route.routeId;
      opt.textContent = `Route ${route.routeId} (${route.name})`;
      el.customRouteSelect.appendChild(opt);
    });

    updateCustomStopsDropdown();
  }

  function updateCustomStopsDropdown() {
    const routeId = el.customRouteSelect.value;
    const route = data.routes.find((r) => r.routeId === routeId);
    el.customStopSelect.innerHTML = "";

    if (!route || !route.stops) return;

    route.stops.forEach((stop) => {
      const opt = document.createElement("option");
      opt.value = stop.stopId;
      opt.dataset.time = stop.time;
      opt.textContent = `${stop.stopName} (${stop.time})`;
      el.customStopSelect.appendChild(opt);
    });
  }

  // ================= STUDENT STATE & DISPLAY =================
  function selectStudent(index, autoAdvanceTime = true) {
    if (index < 0 || !data.students[index]) return;
    state.activeStudentIndex = index;
    state.isAuthenticated = true;
    state.recoveryPlan = null;
    const student = data.students[index];

    if (autoAdvanceTime && student) {
      const schedMins = engine.timeToMinutes(student.scheduledPickupTime);
      const simulatedMins = schedMins + 3;
      state.simulatedTime = engine.minutesToTime(simulatedMins);
      el.simulatedTimeInput.value = state.simulatedTime;
    }

    renderProfileChips();
    renderQuickLoginList();
    updateStudentDisplay();
  }

  function updateStudentDisplay() {
    const student = state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
    if (!student) return;

    const schedMins = engine.timeToMinutes(student.scheduledPickupTime);
    const currMins = engine.timeToMinutes(state.simulatedTime);
    const diff = currMins - schedMins;
    const cutoffMins = engine.timeToMinutes(student.classTime || "08:30 AM");
    const minsToGate = cutoffMins - currMins;
    const corridorMeta = getCorridorMeta(student.defaultRoute);

    if (el.headerGateCountdown) {
      el.headerGateCountdown.classList.remove("hidden");
      if (minsToGate > 0) {
        el.headerGateCountdown.textContent = `${minsToGate}m to ${student.classTime || "08:30 AM"} gate`;
        el.headerGateCountdown.className = "hidden md:inline-flex items-center gap-1 text-[11px] font-mono font-medium text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md";
      } else {
        el.headerGateCountdown.textContent = "Gate cutoff reached";
        el.headerGateCountdown.className = "hidden md:inline-flex items-center gap-1 text-[11px] font-mono font-medium text-red-800 bg-red-50 border border-red-200 px-2 py-0.5 rounded-md";
      }
    }

    if (el.phoneClockDisplay) {
      el.phoneClockDisplay.textContent = state.simulatedTime.replace(" AM", "").replace(" PM", "");
    }
    el.studentCityHeader.textContent = `${student.city} Transit Corridor`;

    if (el.studentPassCard) {
      el.studentPassCard.className = `transit-card ${corridorMeta.stripeClass} p-4 sm:p-5`;
    }

    el.studentInitials.textContent = getStudentInitials(student.name);
    el.studentName.textContent = student.name;
    el.studentRegNo.textContent = student.regNo;
    el.studentDept.textContent = student.dept;
    el.routeBadge.textContent = `Route ${student.defaultRoute}`;
    el.boardingPointName.textContent = student.boardingPointName;
    el.scheduledTimeDisplay.textContent = student.scheduledPickupTime;

    el.labTimeBadge.textContent = `${student.classTime} Cutoff`;
    el.labSubjectName.textContent = student.morningClass;
    el.attendanceWarningText.textContent = `Attendance: ${student.attendanceStatus}`;

    if (el.passedTimeLabel) el.passedTimeLabel.textContent = student.scheduledPickupTime;
    if (el.currentTimeDisplayHero) el.currentTimeDisplayHero.textContent = state.simulatedTime;

    if (diff > 0) {
      el.busStatusPill.className = "badge-pill badge-board-rose font-mono";
      el.busStatusPill.textContent = `Departed ${diff} min${diff > 1 ? "s" : ""} ago`;
      el.departureNoticeText.innerHTML = `Your assigned bus <span class="font-semibold text-white font-mono">Route ${student.defaultRoute}</span> departed <span class="font-semibold text-white">${student.boardingPointName}</span> at <span class="font-mono font-semibold text-red-300">${student.scheduledPickupTime}</span>.`;
    } else if (diff === 0) {
      el.busStatusPill.className = "badge-pill badge-board-amber font-mono";
      el.busStatusPill.textContent = "Departing now";
      el.departureNoticeText.innerHTML = `Bus <span class="font-semibold text-white font-mono">Route ${student.defaultRoute}</span> is departing <span class="font-semibold text-white">${student.boardingPointName}</span> right now.`;
    } else {
      const wait = Math.abs(diff);
      el.busStatusPill.className = "badge-pill badge-board-emerald font-mono";
      el.busStatusPill.textContent = `Departs in ${wait} min${wait > 1 ? "s" : ""}`;
      el.departureNoticeText.innerHTML = `Bus <span class="font-semibold text-white font-mono">Route ${student.defaultRoute}</span> is scheduled at <span class="font-mono font-semibold text-emerald-300">${student.scheduledPickupTime}</span>.`;
    }

    const routeObj = data.routes.find((r) => r.routeId === student.defaultRoute);
    if (routeObj) {
      const driverLabel = `${routeObj.driverName} (${routeObj.routeId} • ${routeObj.busNumber})`;
      const driverTel = `tel:${routeObj.driverPhone.replace(/\s+/g, "")}`;
      document.querySelectorAll("[data-driver-name]").forEach((node) => {
        node.textContent = driverLabel;
      });
      document.querySelectorAll("[data-driver-call]").forEach((node) => {
        node.href = driverTel;
      });
    }

    if (el.activeParentName) el.activeParentName.textContent = student.parentName || "Registered Guardian";
    if (el.activeParentPhone) el.activeParentPhone.textContent = student.parentPhone || "On File";
    updateParentSafeguardInfo();
    renderOriginalTimetable(student.defaultRoute);

    if (state.currentView === "activeStatus") {
      setTimeout(drawActiveCorridorMap, 30);
    }
  }

  function renderOriginalTimetable(routeId) {
    const route = data.routes.find((r) => r.routeId === routeId);
    if (!route) {
      el.originalScheduleContent.innerHTML = `<p class="text-zinc-500 text-xs">Route timetable not available.</p>`;
      return;
    }

    const student = state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
    el.origSchedTitle.textContent = `Route ${routeId} timetable (${route.stops.length} stops)`;

    let html = `<div class="text-[11px] text-zinc-500 pb-1.5 flex justify-between"><span>Bus: <strong class="font-mono text-zinc-800">${route.busNumber}</strong></span><span>Driver: ${route.driverName}</span></div>`;
    html += `<div class="space-y-1">`;
    route.stops.forEach((s) => {
      const stopObj = data.stops[s.stopId];
      const stopName = stopObj ? stopObj.name : s.stopName || s.stopId;
      const isAssigned = student && stopObj && stopObj.id === student.boardingPointId;
      html += `
        <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs ${
          isAssigned
            ? "bg-blue-50 text-blue-900 border border-blue-200 font-semibold"
            : "bg-zinc-50 text-zinc-600 border border-zinc-200/60"
        }">
          <span class="truncate pr-2">${stopName}${isAssigned ? " · Your stop" : ""}</span>
          <span class="font-mono text-[11px] shrink-0">${s.time}</span>
        </div>
      `;
    });
    html += `
      <div class="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-xs">
        <span>SRM AP Neerukonda Campus</span>
        <span class="font-mono text-[11px]">${route.campusArrival}</span>
      </div>
    </div>`;
    el.originalScheduleContent.innerHTML = html;
  }

  // ================= VIEW NAVIGATION =================
  function switchToView(viewName) {
    if ((viewName === "activeStatus" || viewName === "recoveryDecision" || viewName === "rerouting") && !state.isAuthenticated) {
      viewName = "login";
    }

    state.currentView = viewName;
    el.loginView.classList.add("hidden");
    el.activeStatusView.classList.add("hidden");
    el.reroutingSimulationView.classList.add("hidden");
    el.recoveryDecisionView.classList.add("hidden");

    const inactiveNav = "flex flex-col items-center gap-0.5 text-zinc-500 hover:text-zinc-900 pressable";
    const activeNav = "flex flex-col items-center gap-0.5 text-blue-700 font-semibold pressable";

    el.navLoginBtn.className = inactiveNav;
    el.navHomeBtn.className = inactiveNav;
    el.navRecoveryBtn.className = inactiveNav;

    if (viewName === "login") {
      el.loginView.classList.remove("hidden");
      el.navLoginBtn.className = activeNav;
    } else if (viewName === "activeStatus") {
      el.activeStatusView.classList.remove("hidden");
      el.navHomeBtn.className = activeNav;
      el.appScrollContainer.scrollTop = 0;
      setTimeout(drawActiveCorridorMap, 40);
    } else if (viewName === "rerouting") {
      el.reroutingSimulationView.classList.remove("hidden");
    } else if (viewName === "recoveryDecision") {
      el.recoveryDecisionView.classList.remove("hidden");
      el.navRecoveryBtn.className = activeNav;
      el.appScrollContainer.scrollTop = 0;
      setTimeout(drawInteractiveCanvasMap, 40);
    }

    refreshIcons();
  }

  // ================= RECOVERY SIMULATION =================
  function triggerRecoverySimulation() {
    if (!state.isAuthenticated || state.activeStudentIndex < 0) {
      switchToView("login");
      return;
    }

    initAudio();
    playPanicSound();
    switchToView("rerouting");

    const student = data.students[state.activeStudentIndex];
    const currentStopId = student.boardingPointId;
    const missedRouteId = student.defaultRoute;
    const missedTime = state.simulatedTime;

    el.simProgressBar.style.width = "12%";
    el.simScanStatusText.textContent = "Locking boarding stop & departure delta...";
    el.scanLog1.className = "text-zinc-900 flex items-center gap-2";
    el.scanLog1.innerHTML = `<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-blue-700"></i><span>[0.1s] Mapped stop: ${student.boardingPointName}</span>`;

    el.scanLog2.className = "text-zinc-600 flex items-center gap-2";
    el.scanLog2.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin text-blue-700"></i><span>[0.4s] Scanning ${data.routes.length} routes across corridors...</span>`;

    el.scanLog3.className = "text-zinc-400 flex items-center gap-2";
    el.scanLog3.innerHTML = `<i data-lucide="circle" class="w-3.5 h-3.5"></i><span>[0.7s] Computing walking intercepts @ 80 m/min</span>`;

    el.scanLog4.className = "text-zinc-400 flex items-center gap-2";
    el.scanLog4.innerHTML = `<i data-lucide="circle" class="w-3.5 h-3.5"></i><span>[1.0s] Verifying 08:30 AM campus gate margin</span>`;

    refreshIcons();

    setTimeout(() => {
      playRadarPing();
      el.simProgressBar.style.width = "45%";
      el.simScanStatusText.textContent = "Checking nearby intersections within 1,100m...";
      el.scanLog2.className = "text-zinc-900 flex items-center gap-2";
      el.scanLog2.innerHTML = `<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-blue-700"></i><span>[0.4s] Adjacent corridors indexed</span>`;
      el.scanLog3.className = "text-zinc-700 flex items-center gap-2";
      el.scanLog3.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin text-blue-700"></i><span>[0.7s] Calculating walk times &amp; catch buffers...</span>`;
      refreshIcons();
    }, 320);

    setTimeout(() => {
      playRadarPing();
      el.simProgressBar.style.width = "78%";
      el.simScanStatusText.textContent = "Verifying campus arrival before 08:30 AM...";
      el.scanLog3.className = "text-zinc-900 flex items-center gap-2";
      el.scanLog3.innerHTML = `<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-700"></i><span>[0.7s] Intercept stop selected</span>`;
      el.scanLog4.className = "text-zinc-700 flex items-center gap-2";
      el.scanLog4.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin text-blue-700"></i><span>[1.0s] Preparing fallback routes...</span>`;
      refreshIcons();
    }, 680);

    setTimeout(() => {
      el.simProgressBar.style.width = "100%";
      el.scanLog4.className = "text-zinc-900 flex items-center gap-2";
      el.scanLog4.innerHTML = `<i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-emerald-700"></i><span>[1.0s] Recovery plan ready</span>`;
      refreshIcons();

      const recoveryPlan = engine.computeRecoveryPlan({
        currentStopId,
        missedRouteId,
        missedTimeStr: missedTime,
        studentProfile: student
      });

      state.recoveryPlan = recoveryPlan;
      playSuccessChime();
      populateDecisionCard(recoveryPlan);
      switchToView("recoveryDecision");
      triggerParentIncidentAlert();
    }, 1050);
  }

  // ================= DECISION SCREEN POPULATION =================
  function populateDecisionCard(plan) {
    const primary = plan.primary;
    const student = data.students[state.activeStudentIndex];

    if (!primary) {
      el.aiConfidenceBadge.textContent = "Fallback Mode";
      el.targetBusTitle.textContent = "No University Bus Within Walking Range";
      el.targetDriverMeta.textContent = "Use Emergency Campus Auto Pool or Transport Desk";
      el.metricWalkDist.textContent = "--";
      el.metricWalkTime.textContent = "--";
      el.metricBusEta.textContent = "--";
      el.metricSafetyBuffer.textContent = "Auto Pool";
      el.campusGateEtaText.textContent = "08:25 AM (Shared Pool)";
      el.copilotRationaleText.textContent = plan.copilotRationale;
      renderStepDirectives([]);
      renderFallbackDrawer(plan);
      return;
    }

    el.aiConfidenceBadge.textContent = `${primary.score}% Feasibility`;
    el.targetBusTitle.textContent = `Catch Route ${primary.routeId} at ${primary.targetStopName}`;
    el.targetDriverMeta.innerHTML = `
      <span class="font-mono text-zinc-200">Bus #${primary.busNumber}</span>
      <span class="text-zinc-500">•</span>
      <span>Driver: ${primary.driverName}</span>
      <span class="text-zinc-500">•</span>
      <a href="tel:${primary.driverPhone.replace(/\s+/g, "")}" class="text-blue-300 hover:underline font-mono inline-flex items-center gap-1">
        <i data-lucide="phone" class="w-3 h-3"></i> ${primary.driverPhone}
      </a>
    `;

    el.metricWalkDist.textContent = primary.isSameStop ? "0m" : `${primary.walkingDistanceM}m`;
    el.metricWalkTime.textContent = primary.isSameStop
      ? "0 min"
      : `${primary.walkingTimeMin} min${primary.walkingTimeMin > 1 ? "s" : ""}`;
    el.metricBusEta.textContent = primary.busScheduledTime;

    if (primary.bufferMins >= 4) {
      el.metricSafetyBuffer.textContent = `+${primary.bufferMins} mins`;
      el.metricSafetyBuffer.className = "text-base sm:text-lg font-bold text-emerald-300 mt-0.5";
    } else if (primary.bufferMins >= 1) {
      el.metricSafetyBuffer.textContent = `+${primary.bufferMins} min${primary.bufferMins > 1 ? "s" : ""}`;
      el.metricSafetyBuffer.className = "text-base sm:text-lg font-bold text-amber-300 mt-0.5";
    } else {
      el.metricSafetyBuffer.textContent = `${primary.bufferMins} mins`;
      el.metricSafetyBuffer.className = "text-base sm:text-lg font-bold text-red-300 mt-0.5";
    }

    el.campusGateEtaText.textContent = `${primary.campusArrival} (${primary.minutesBeforeLab}m before ${student.classTime} cutoff)`;
    el.copilotRationaleText.textContent = plan.copilotRationale;

    renderStepDirectives(plan.stepDirectives);
    renderFallbackDrawer(plan);
    updateModalsWithPlan(plan);
    refreshIcons();
  }

  function renderStepDirectives(directives) {
    el.stepDirectivesContainer.innerHTML = "";
    if (!directives || directives.length === 0) return;

    directives.forEach((dir, idx) => {
      const stepDiv = document.createElement("div");
      stepDiv.className = "flex items-start gap-3 relative z-10";

      const isLast = idx === directives.length - 1;
      const badgeCls = isLast
        ? "bg-emerald-700 text-white border-emerald-800"
        : "bg-blue-700 text-white border-blue-800";

      stepDiv.innerHTML = `
        <div class="w-7 h-7 rounded-full border ${badgeCls} flex items-center justify-center shrink-0 text-xs font-bold font-mono mt-0.5">
          ${dir.stepNumber}
        </div>
        <div class="flex-1 transit-well p-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <h4 class="text-xs font-bold text-zinc-900">${dir.title}</h4>
            <span class="badge-pill badge-blue font-mono">${dir.badge}</span>
          </div>
          <p class="text-[11px] text-zinc-600 mt-1 leading-relaxed">${dir.description}</p>
        </div>
      `;
      el.stepDirectivesContainer.appendChild(stepDiv);
    });
  }

  function renderFallbackDrawer(plan) {
    const totalFallbacks = (plan.fallbacks ? plan.fallbacks.length : 0) + (plan.emergencyPool ? 1 : 0);
    el.fallbackCount.textContent = totalFallbacks;
    el.fallbackDrawerContent.innerHTML = "";

    if (totalFallbacks === 0) {
      el.fallbackDrawerContent.innerHTML = `<p class="text-xs text-zinc-500">No alternative options available.</p>`;
      return;
    }

    if (plan.fallbacks && plan.fallbacks.length > 0) {
      plan.fallbacks.forEach((fb) => {
        const meta = getCorridorMeta(fb.routeId);
        const item = document.createElement("div");
        item.className = `bg-stone-50/70 hover:bg-stone-100/80 border border-zinc-200 ${meta.stripeClass} rounded-xl p-3 text-xs transition-colors cursor-pointer pressable`;
        item.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-2 h-2 rounded-full shrink-0 ${fb.isFeasible ? "bg-emerald-600" : "bg-red-600"}"></span>
              <span class="font-bold text-zinc-900 truncate">Route ${fb.routeId} at ${fb.targetStopName}</span>
            </div>
            <span class="font-mono text-[11px] text-zinc-900 font-bold shrink-0">${fb.busScheduledTime}</span>
          </div>
          <div class="mt-1.5 flex items-center justify-between text-[11px] text-zinc-600 font-mono">
            <span>Walk: ${fb.isSameStop ? "0m" : `${fb.walkingDistanceM}m (${fb.walkingTimeMin}m)`}</span>
            <span>Buffer: <strong class="${fb.bufferMins >= 2 ? "text-emerald-700" : "text-amber-700"}">+${fb.bufferMins}m</strong></span>
            <span>Campus: <strong class="text-zinc-900">${fb.campusArrival}</strong></span>
          </div>
          <p class="text-[11px] text-zinc-500 mt-1">Bus #${fb.busNumber} • Driver: ${fb.driverName}</p>
        `;
        item.addEventListener("click", () => {
          playClick();
          selectAlternativeOption(fb, plan);
          drawInteractiveCanvasMap();
        });
        el.fallbackDrawerContent.appendChild(item);
      });
    }

    if (plan.emergencyPool) {
      const pool = plan.emergencyPool;
      const poolItem = document.createElement("div");
      poolItem.className = "well-amber p-3 text-xs space-y-1";
      poolItem.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <i data-lucide="car" class="w-3.5 h-3.5 text-amber-700"></i>
            <span class="font-bold text-zinc-900">${pool.name}</span>
          </div>
          <span class="badge-pill badge-amber font-mono">${pool.fareEstimate}</span>
        </div>
        <p class="text-[11px] text-zinc-700">${pool.type} (${pool.vehicle}) • Departs: ${pool.departureFreq}</p>
        <div class="flex items-center justify-between text-[11px] text-zinc-500 pt-1.5 border-t border-amber-200/60 font-mono">
          <span>Hub: ${pool.nearestHub}</span>
          <span>Campus ETA: ~${pool.etaCampusMin} mins</span>
        </div>
      `;
      el.fallbackDrawerContent.appendChild(poolItem);
    }
  }

  function selectAlternativeOption(selectedOption, plan) {
    const updatedPlan = { ...plan, primary: selectedOption };
    state.recoveryPlan = updatedPlan;
    populateDecisionCard(updatedPlan);
  }

  // ================= CARTOGRAPHIC GIS MAPS =================
  function setupCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    ctx.fillStyle = "#FAF9F6";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(191, 219, 254, 0.65)";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(w * 0.52, -10);
    ctx.quadraticCurveTo(w * 0.72, h * 0.25, w * 1.05, h * 0.22);
    ctx.stroke();

    ctx.strokeStyle = "rgba(24, 24, 27, 0.045)";
    ctx.lineWidth = 1;
    for (let x = 28; x < w; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 24; y < h; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(24, 24, 27, 0.06)";
    ctx.beginPath();
    ctx.arc(w - 20, 20, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#52525b";
    ctx.font = "700 8px JetBrains Mono";
    ctx.textAlign = "center";
    ctx.fillText("N", w - 20, 23);

    return { ctx, w, h };
  }

  function drawCanvasPill(ctx, text, x, y, bgColor, textColor) {
    ctx.font = "600 9px JetBrains Mono";
    const padX = 6;
    const metrics = ctx.measureText(text);
    const pw = metrics.width + padX * 2;
    const ph = 16;
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.roundRect(x - pw / 2, y - ph / 2, pw, ph, 4);
    ctx.fill();
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.fillText(text, x, y + 3);
  }

  function drawActiveCorridorMap() {
    const setup = setupCanvas(el.activeCorridorMapCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;
    const student = state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
    if (!student) return;

    const meta = getCorridorMeta(student.defaultRoute);
    const startPos = { x: w * 0.18, y: h * 0.64 };
    const midPos = { x: w * 0.50, y: h * 0.44 };
    const campusPos = { x: w * 0.84, y: h * 0.36 };

    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(startPos.x, startPos.y);
    ctx.bezierCurveTo(w * 0.34, h * 0.56, w * 0.62, h * 0.34, campusPos.x, campusPos.y);
    ctx.stroke();

    ctx.strokeStyle = meta.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(startPos.x, startPos.y);
    ctx.bezierCurveTo(w * 0.34, h * 0.56, w * 0.62, h * 0.34, campusPos.x, campusPos.y);
    ctx.stroke();

    drawCanvasPill(ctx, `Route ${student.defaultRoute}`, midPos.x, midPos.y - 16, meta.color, "#FFFFFF");

    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = meta.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(midPos.x, midPos.y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(220, 38, 38, 0.14)";
    ctx.beginPath();
    ctx.arc(startPos.x, startPos.y, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#DC2626";
    ctx.beginPath();
    ctx.arc(startPos.x, startPos.y, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.font = "700 10px Plus Jakarta Sans";
    ctx.textAlign = "center";
    ctx.fillText(student.boardingPointName.split(" (")[0], startPos.x, startPos.y + 21);
    ctx.fillStyle = "#71717A";
    ctx.font = "500 9px JetBrains Mono";
    ctx.fillText(student.scheduledPickupTime, startPos.x, startPos.y + 33);

    ctx.fillStyle = "rgba(24, 24, 27, 0.1)";
    ctx.beginPath();
    ctx.arc(campusPos.x, campusPos.y, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.beginPath();
    ctx.arc(campusPos.x, campusPos.y, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.font = "700 10px Plus Jakarta Sans";
    ctx.fillText("SRM AP Gate", campusPos.x, campusPos.y - 14);
    ctx.fillStyle = "#71717A";
    ctx.font = "500 9px JetBrains Mono";
    ctx.fillText(`Cutoff ${student.classTime}`, campusPos.x, campusPos.y + 20);
  }

  function drawInteractiveCanvasMap() {
    const setup = setupCanvas(el.transitMapCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;

    const plan = state.recoveryPlan;
    if (!plan || !plan.primary) return;
    const primary = plan.primary;
    const meta = getCorridorMeta(primary.routeId);

    const missedPos = { x: w * 0.18, y: h * 0.62 };
    const catchupPos = primary.isSameStop ? { x: w * 0.18, y: h * 0.62 } : { x: w * 0.48, y: h * 0.34 };
    const campusPos = { x: w * 0.84, y: h * 0.44 };

    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 7.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(catchupPos.x, catchupPos.y);
    ctx.bezierCurveTo(
      (catchupPos.x + campusPos.x) / 2,
      catchupPos.y - 24,
      (catchupPos.x + campusPos.x) / 2,
      campusPos.y + 18,
      campusPos.x,
      campusPos.y
    );
    ctx.stroke();

    ctx.strokeStyle = meta.color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(catchupPos.x, catchupPos.y);
    ctx.bezierCurveTo(
      (catchupPos.x + campusPos.x) / 2,
      catchupPos.y - 24,
      (catchupPos.x + campusPos.x) / 2,
      campusPos.y + 18,
      campusPos.x,
      campusPos.y
    );
    ctx.stroke();

    if (!primary.isSameStop) {
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#1D4ED8";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(missedPos.x, missedPos.y);
      ctx.lineTo(catchupPos.x, catchupPos.y);
      ctx.stroke();
      ctx.setLineDash([]);

      const midX = (missedPos.x + catchupPos.x) / 2;
      const midY = (missedPos.y + catchupPos.y) / 2 - 12;
      drawCanvasPill(ctx, `${primary.walkingDistanceM}m · ${primary.walkingTimeMin}m walk`, midX, midY, "#1D4ED8", "#FFFFFF");
    }

    ctx.fillStyle = "rgba(220, 38, 38, 0.14)";
    ctx.beginPath();
    ctx.arc(missedPos.x, missedPos.y, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#DC2626";
    ctx.beginPath();
    ctx.arc(missedPos.x, missedPos.y, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#991B1B";
    ctx.font = "700 10px Plus Jakarta Sans";
    ctx.textAlign = "center";
    ctx.fillText("Missed Stop", missedPos.x, missedPos.y + 21);

    if (!primary.isSameStop) {
      ctx.fillStyle = "rgba(21, 128, 61, 0.15)";
      ctx.beginPath();
      ctx.arc(catchupPos.x, catchupPos.y, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#15803D";
      ctx.beginPath();
      ctx.arc(catchupPos.x, catchupPos.y, 5.5, 0, Math.PI * 2);
      ctx.fill();

      drawCanvasPill(ctx, `Catch ${primary.routeId}`, catchupPos.x, catchupPos.y - 18, "#15803D", "#FFFFFF");
      ctx.fillStyle = "#52525B";
      ctx.font = "600 9px JetBrains Mono";
      ctx.fillText(primary.busScheduledTime, catchupPos.x, catchupPos.y + 21);
    }

    ctx.fillStyle = "rgba(24, 24, 27, 0.1)";
    ctx.beginPath();
    ctx.arc(campusPos.x, campusPos.y, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.beginPath();
    ctx.arc(campusPos.x, campusPos.y, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.font = "700 10px Plus Jakarta Sans";
    ctx.textAlign = "center";
    ctx.fillText("SRM AP Campus", campusPos.x, campusPos.y - 14);
    ctx.fillStyle = "#52525B";
    ctx.font = "600 9px JetBrains Mono";
    ctx.fillText(primary.campusArrival, campusPos.x, campusPos.y + 20);
  }

  // ================= MODALS =================
  function updateModalsWithPlan(plan) {
    const student = state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
    const primary = plan.primary;
    if (!primary || !student) return;

    el.navHeadingSub.textContent = `Pace: 80 m/min • Intercept: ${primary.targetStopName}`;
    el.navNextDirective.textContent = primary.walkingDirections || `Proceed toward ${primary.targetStopName} shelter.`;
    el.navDistRem.textContent = primary.isSameStop ? "0m" : `${primary.walkingDistanceM}m`;
    el.navTimeRem.textContent = primary.isSameStop ? "0 mins" : `${primary.walkingTimeMin} mins`;
    el.navBusArrival.textContent = primary.busScheduledTime;

    const targetStopObj = data.stops[primary.targetStopId];
    const destQuery = buildStopMapsQuery(primary.targetStopId, primary.targetStopName, primary.city);
    if (el.navTargetAddress) {
      el.navTargetAddress.textContent = targetStopObj && targetStopObj.landmark
        ? `${primary.targetStopName} • ${targetStopObj.landmark}`
        : destQuery;
    }
    el.googleMapsExternalBtn.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destQuery)}&travelmode=walking`;

    el.memoAdvisorName.textContent = `${student.advisorName} (Class Advisor)`;
    el.memoStudentName.textContent = student.name;
    el.memoRegNo.textContent = student.regNo;
    el.memoLabClass.textContent = `${student.morningClass} (${student.classLocation})`;
    el.memoMissedRoute.textContent = student.defaultRoute;
    el.memoBackupRoute.textContent = primary.routeId;
    el.memoEtaArrival.textContent = `${primary.campusArrival} (Ahead of ${student.classTime} cutoff)`;

    const waText = encodeURIComponent(
      `OFFICIAL TRANSIT REROUTE NOTICE - SRM UNIVERSITY AP\n\n` +
      `Respected ${student.advisorName},\n` +
      `Student: ${student.name} (${student.regNo})\n` +
      `Class/Lab: ${student.morningClass}\n\n` +
      `Incident: Missed scheduled Route ${student.defaultRoute} at ${student.boardingPointName}.\n` +
      `Action: Rerouted via Route ${primary.routeId} at ${primary.targetStopName} (Pickup: ${primary.busScheduledTime}).\n` +
      `Estimated Campus Arrival: ${primary.campusArrival} (Before ${student.classTime} cutoff).\n\n` +
      `Verified via CatchUp Transit Recovery System.`
    );
    el.whatsappMemoBtn.href = `https://wa.me/?text=${waText}`;
  }

  function closeAllModals() {
    [el.adminModal, el.walkingNavModal, el.advisorModal, el.helplineModal, el.parentPortalModal].forEach((modal) => {
      if (modal) modal.classList.add("hidden");
    });
  }

  [el.adminModal, el.walkingNavModal, el.advisorModal, el.helplineModal, el.parentPortalModal].forEach((modal) => {
    if (!modal) return;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        playClick();
        modal.classList.add("hidden");
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      if (el.parentAlertToast) el.parentAlertToast.classList.remove("toast-visible");
    }
  });

  // ================= ADMIN AUTH HANDLERS =================
  function openAdminModal() {
    playClick();
    if (el.adminPasscodeInput) el.adminPasscodeInput.value = "";
    if (el.adminPasscodeError) el.adminPasscodeError.classList.add("hidden");
    if (el.adminModal) el.adminModal.classList.remove("hidden");
    if (el.adminPasscodeInput) setTimeout(() => el.adminPasscodeInput.focus(), 50);
  }

  function submitAdminPasscode() {
    const val = (el.adminPasscodeInput ? el.adminPasscodeInput.value : "").trim();
    if (hashPasscode(val) === ADMIN_PASSCODE_HASH) {
      playSuccessChime();
      if (el.adminModal) el.adminModal.classList.add("hidden");
      unlockAdminMode();
    } else {
      playPanicSound();
      if (el.adminPasscodeError) el.adminPasscodeError.classList.remove("hidden");
    }
  }

  if (el.adminAccessBtn) {
    el.adminAccessBtn.addEventListener("click", () => {
      if (state.isAdmin) {
        playClick();
        lockAdminMode();
      } else {
        openAdminModal();
      }
    });
  }
  if (el.openAdminPanelBtn) {
    el.openAdminPanelBtn.addEventListener("click", openAdminModal);
  }
  if (el.adminLogoutBtn) {
    el.adminLogoutBtn.addEventListener("click", () => {
      playClick();
      lockAdminMode();
    });
  }
  if (el.closeAdminModalBtn) {
    el.closeAdminModalBtn.addEventListener("click", () => {
      playClick();
      el.adminModal.classList.add("hidden");
    });
  }
  if (el.adminPasscodeSubmitBtn) {
    el.adminPasscodeSubmitBtn.addEventListener("click", submitAdminPasscode);
  }
  if (el.adminPasscodeInput) {
    el.adminPasscodeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitAdminPasscode();
      }
    });
  }
  if (el.adminSearchInput) {
    el.adminSearchInput.addEventListener("input", (e) => {
      renderAdminDirectorySearch(e.target.value);
    });
  }

  // ================= EVENT LISTENERS =================
  el.loginRegNoInput.addEventListener("input", (e) => {
    handleLoginInputSearch(e.target.value, false);
  });

  el.loginRegNoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleLoginInputSearch(el.loginRegNoInput.value, true);
      if (state.pendingStudentIndex >= 0) {
        selectStudent(state.pendingStudentIndex, true);
        playSuccessChime();
        switchToView("activeStatus");
      }
    }
  });

  el.clearLoginInputBtn.addEventListener("click", () => {
    el.loginRegNoInput.value = "";
    handleLoginInputSearch("", false);
  });

  el.submitLoginBtn.addEventListener("click", () => {
    handleLoginInputSearch(el.loginRegNoInput.value, true);
    if (state.pendingStudentIndex >= 0) {
      selectStudent(state.pendingStudentIndex, true);
      playSuccessChime();
      switchToView("activeStatus");
    }
  });

  el.headerSwitchStudentBtn.addEventListener("click", () => {
    playClick();
    switchToView("login");
  });

  el.navLoginBtn.addEventListener("click", () => {
    playClick();
    switchToView("login");
  });

  el.toggleCustomDetailsBtn.addEventListener("click", () => {
    playClick();
    state.isCustomDetailsOpen = !state.isCustomDetailsOpen;
    if (state.isCustomDetailsOpen) {
      el.customDetailsContent.classList.remove("hidden");
      el.customDetailsArrow.classList.add("rotate-180");
    } else {
      el.customDetailsContent.classList.add("hidden");
      el.customDetailsArrow.classList.remove("rotate-180");
    }
  });

  el.customCorridorSelect.addEventListener("change", populateCustomDropdowns);
  el.customRouteSelect.addEventListener("change", updateCustomStopsDropdown);

  el.applyCustomDetailsBtn.addEventListener("click", () => {
    playClick();
    const name = el.customNameInput.value.trim() || "Day Scholar";
    const routeId = el.customRouteSelect.value;
    const stopId = el.customStopSelect.value;
    const selectedStopOpt = el.customStopSelect.selectedOptions[0];
    const stopName = selectedStopOpt ? selectedStopOpt.textContent.split(" (")[0] : stopId;
    const pickupTime = selectedStopOpt && selectedStopOpt.dataset.time ? selectedStopOpt.dataset.time : "07:30 AM";
    const morningClass = el.customClassInput.value.trim() || "Morning Academic Practical";
    const cutoffTime = el.customCutoffSelect.value;
    const corridor = el.customCorridorSelect.value;

    const customStudent = {
      regNo: "CUSTOM-" + Math.floor(1000 + Math.random() * 9000),
      name: name,
      dept: "SRM AP • Custom Route",
      phone: "Custom Session",
      photo: "",
      defaultRoute: routeId,
      boardingPointId: stopId,
      boardingPointName: stopName,
      scheduledPickupTime: pickupTime,
      morningClass: morningClass,
      classLocation: "Academic Complex",
      classTime: cutoffTime,
      advisorName: "Class Advisor",
      advisorEmail: "advisor@srmap.edu.in",
      advisorPhone: "+91 863 234 3000",
      parentName: "Registered Guardian",
      parentPhone: "Custom Session",
      attendanceStatus: "Active",
      city: corridor
    };

    data.students.push(customStudent);
    selectStudent(data.students.length - 1, true);
    playSuccessChime();
    switchToView("activeStatus");
  });

  el.panicButton.addEventListener("click", triggerRecoverySimulation);

  function setViewMode(mode) {
    state.viewMode = mode;
    if (mode === "laptop") {
      el.appDeviceShell.className = "app-container mode-laptop";
      if (el.viewModeText) el.viewModeText.textContent = "Laptop";
      if (el.viewModeIcon) el.viewModeIcon.setAttribute("data-lucide", "laptop");
    } else {
      el.appDeviceShell.className = "app-container mode-phone";
      if (el.viewModeText) el.viewModeText.textContent = "Phone";
      if (el.viewModeIcon) el.viewModeIcon.setAttribute("data-lucide", "smartphone");
    }
    refreshIcons();
    if (state.currentView === "activeStatus") {
      setTimeout(drawActiveCorridorMap, 50);
    }
    if (state.currentView === "recoveryDecision") {
      setTimeout(drawInteractiveCanvasMap, 50);
    }
  }

  if (el.toggleViewModeBtn) {
    el.toggleViewModeBtn.addEventListener("click", () => {
      playClick();
      setViewMode(state.viewMode === "laptop" ? "phone" : "laptop");
    });
  }

  el.toggleSoundBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    playClick();
    if (state.soundEnabled) {
      el.toggleSoundBtn.innerHTML = `<i data-lucide="volume-2" class="w-3.5 h-3.5 text-emerald-700"></i><span>Sound On</span>`;
    } else {
      el.toggleSoundBtn.innerHTML = `<i data-lucide="volume-x" class="w-3.5 h-3.5 text-zinc-400"></i><span>Sound Off</span>`;
    }
    refreshIcons();
  });

  el.resetDemoBtn.addEventListener("click", () => {
    playClick();
    closeAllModals();
    if (el.parentAlertToast) el.parentAlertToast.classList.remove("toast-visible");
    signOutSession();
  });

  el.applyTimeBtn.addEventListener("click", () => {
    playClick();
    const val = el.simulatedTimeInput.value.trim();
    if (val) {
      state.simulatedTime = val;
      if (state.isAuthenticated) {
        updateStudentDisplay();
        if (state.currentView === "recoveryDecision") {
          triggerRecoverySimulation();
        }
      }
    }
  });

  document.querySelectorAll(".quick-time-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      playClick();
      const addMins = parseInt(btn.dataset.mins, 10);
      const student = state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
      const baseTime = student ? student.scheduledPickupTime : state.simulatedTime;
      const newMins = engine.timeToMinutes(baseTime) + addMins;
      state.simulatedTime = engine.minutesToTime(newMins);
      el.simulatedTimeInput.value = state.simulatedTime;
      if (state.isAuthenticated) {
        updateStudentDisplay();
        if (state.currentView === "recoveryDecision") {
          triggerRecoverySimulation();
        }
      }
    });
  });

  el.toggleOriginalScheduleBtn.addEventListener("click", () => {
    playClick();
    state.isOriginalScheduleOpen = !state.isOriginalScheduleOpen;
    setClassFlag(el.originalScheduleContent, "hidden", !state.isOriginalScheduleOpen);
    setClassFlag(el.origSchedArrow, "rotate-180", state.isOriginalScheduleOpen);
  });

  el.toggleFallbackDrawerBtn.addEventListener("click", () => {
    playClick();
    state.isFallbackDrawerOpen = !state.isFallbackDrawerOpen;
    setClassFlag(el.fallbackDrawerContent, "hidden", !state.isFallbackDrawerOpen);
    setClassFlag(el.fallbackArrow, "rotate-180", state.isFallbackDrawerOpen);
  });

  el.openWalkingNavBtn.addEventListener("click", () => {
    playClick();
    el.walkingNavModal.classList.remove("hidden");
  });
  el.closeWalkingNavBtn.addEventListener("click", () => {
    playClick();
    el.walkingNavModal.classList.add("hidden");
  });
  el.closeNavModalSecondaryBtn.addEventListener("click", () => {
    playClick();
    el.walkingNavModal.classList.add("hidden");
  });

  el.openAdvisorModalBtn.addEventListener("click", () => {
    playClick();
    el.advisorModal.classList.remove("hidden");
  });
  el.closeAdvisorModalBtn.addEventListener("click", () => {
    playClick();
    el.advisorModal.classList.add("hidden");
  });

  el.copyMemoBtn.addEventListener("click", () => {
    playClick();
    const memoText =
      `OFFICIAL TRANSIT REROUTE NOTICE - SRM UNIVERSITY AP\n` +
      `Student: ${el.memoStudentName.textContent} (${el.memoRegNo.textContent})\n` +
      `Class/Lab: ${el.memoLabClass.textContent}\n` +
      `Status: Missed Route ${el.memoMissedRoute.textContent} -> Rerouted via Route ${el.memoBackupRoute.textContent}\n` +
      `Expected Arrival at Campus Gate: ${el.memoEtaArrival.textContent}\n` +
      `Verified via CatchUp Copilot.`;

    navigator.clipboard.writeText(memoText).then(() => {
      el.copyMemoBtnText.textContent = "Copied!";
      setTimeout(() => {
        el.copyMemoBtnText.textContent = "Copy Official Memo";
      }, 2000);
    });
  });

  el.openHelplineBtn.addEventListener("click", () => {
    playClick();
    el.helplineModal.classList.remove("hidden");
  });
  el.closeHelplineBtn.addEventListener("click", () => {
    playClick();
    el.helplineModal.classList.add("hidden");
  });

  el.navHomeBtn.addEventListener("click", () => {
    playClick();
    if (!state.isAuthenticated) {
      switchToView("login");
      if (el.loginRegNoInput) el.loginRegNoInput.focus();
      return;
    }
    switchToView("activeStatus");
  });
  el.navRecoveryBtn.addEventListener("click", () => {
    playClick();
    if (!state.isAuthenticated) {
      switchToView("login");
      if (el.loginRegNoInput) el.loginRegNoInput.focus();
      return;
    }
    if (state.recoveryPlan) {
      switchToView("recoveryDecision");
    } else {
      triggerRecoverySimulation();
    }
  });
  el.navHelplineBtn.addEventListener("click", () => {
    playClick();
    el.helplineModal.classList.remove("hidden");
  });

  // ================= PARENT SAFEGUARD & FLEET RADAR =================
  let toastTimer = null;

  function showParentAlertToast(title, message) {
    if (!el.parentAlertToast) return;
    if (toastTimer) clearTimeout(toastTimer);

    if (el.parentToastText) el.parentToastText.textContent = message;
    if (el.parentToastTime) el.parentToastTime.textContent = state.simulatedTime;

    el.parentAlertToast.classList.add("toast-visible");
    playSuccessChime();

    toastTimer = setTimeout(() => {
      if (el.parentAlertToast) el.parentAlertToast.classList.remove("toast-visible");
    }, 6000);
  }

  function updateParentSafeguardInfo() {
    const canViewGuardian = state.isAuthenticated && state.activeStudentIndex >= 0;
    if (el.parentAlertsLockedNotice && el.parentAlertsBody) {
      setClassFlag(el.parentAlertsLockedNotice, "hidden", canViewGuardian);
      setClassFlag(el.parentAlertsBody, "hidden", !canViewGuardian);
    }

    if (!canViewGuardian) return;

    const student = data.students[state.activeStudentIndex];
    if (!student) return;

    const parentName = student.parentName || "Registered Guardian";
    const parentPhone = student.parentPhone || "On File";
    const phoneClean = parentPhone.replace(/\D/g, "");

    if (el.portalParentName) el.portalParentName.textContent = parentName;
    if (el.portalParentPhone) el.portalParentPhone.textContent = parentPhone;
    if (el.activeParentName) el.activeParentName.textContent = parentName;
    if (el.activeParentPhone) el.activeParentPhone.textContent = parentPhone;
    if (el.notifiedParentName) el.notifiedParentName.textContent = parentName;
    if (el.notifiedParentPhone) el.notifiedParentPhone.textContent = parentPhone;
    if (el.waParentGreeting) el.waParentGreeting.textContent = parentName;
    if (el.waStudentName) el.waStudentName.textContent = student.name;
    if (el.waStudentReg) el.waStudentReg.textContent = student.regNo;
    if (el.waMissedRoute) el.waMissedRoute.textContent = student.defaultRoute;
    if (el.waMissedStop) el.waMissedStop.textContent = student.boardingPointName;
    if (el.waMissedTime) el.waMissedTime.textContent = student.scheduledPickupTime;
    if (el.portalBubbleTime) el.portalBubbleTime.textContent = state.simulatedTime;

    if (el.parentModalIncidentPill) {
      el.parentModalIncidentPill.textContent = `Missed Route ${student.defaultRoute}`;
    }

    let targetBusStr = "Route G-4 (AP39 UJ 0164)";
    let targetStopStr = "Military Canteen (07:45 AM)";
    let driverContactStr = "Mr. G Manoj (+91 93982 53693)";
    let etaArrivalStr = "08:22 AM";
    let trackingRoute = student.defaultRoute || "G-4";

    if (state.recoveryPlan && state.recoveryPlan.primary) {
      const p = state.recoveryPlan.primary;
      targetBusStr = `Route ${p.routeId} (${p.busNumber})`;
      targetStopStr = `${p.targetStopName} (${p.busScheduledTime})`;
      driverContactStr = `${p.driverName} (${p.driverPhone})`;
      etaArrivalStr = p.campusArrivalEta;
      trackingRoute = p.routeId;
    }

    if (el.waTargetBus) el.waTargetBus.textContent = targetBusStr;
    if (el.waTargetStop) el.waTargetStop.textContent = targetStopStr;
    if (el.waDriverContact) el.waDriverContact.textContent = driverContactStr;
    if (el.waEtaArrival) el.waEtaArrival.textContent = etaArrivalStr;

    const trackingUrl = `https://catchup.srmap.edu.in/track?student=${student.regNo}&bus=${trackingRoute}`;
    if (el.waTrackingUrl) el.waTrackingUrl.textContent = trackingUrl;

    const waMessage =
      `[SRM University AP - Campus Transit Safeguard]\n\n` +
      `Dear ${parentName},\n` +
      `Your ward ${student.name} (${student.regNo}) missed scheduled Route ${student.defaultRoute} at ${student.boardingPointName} (${student.scheduledPickupTime}).\n\n` +
      `Recovery Plan Engaged:\n` +
      `Rerouted to ${targetBusStr} at ${targetStopStr}.\n` +
      `Driver: ${driverContactStr}\n` +
      `Estimated Campus Gate Arrival: ${etaArrivalStr} (Before 08:30 AM cutoff)\n\n` +
      `Live Tracking:\n${trackingUrl}\n\n` +
      `Transport Desk: +91 863 234 3000`;

    if (el.portalSendWhatsAppBtn) {
      el.portalSendWhatsAppBtn.href = `https://wa.me/${phoneClean}?text=${encodeURIComponent(waMessage)}`;
    }

    if (el.parentModalIncidentDesc) {
      el.parentModalIncidentDesc.innerHTML = `Your ward <strong>${student.name}</strong> missed scheduled Route ${student.defaultRoute} at ${student.boardingPointName}. The recovery engine assigned <strong>${targetBusStr}</strong> at ${targetStopStr}. Campus gate arrival is projected at <strong>${etaArrivalStr}</strong> (before the 08:30 AM cutoff).`;
    }
  }

  function triggerParentIncidentAlert() {
    if (!state.isAuthenticated || state.activeStudentIndex < 0) return;
    const student = data.students[state.activeStudentIndex];
    if (!student) return;

    state.parentAlertFired = true;
    updateParentSafeguardInfo();

    const parentName = student.parentName || "Registered Guardian";
    const parentPhone = student.parentPhone || "On File";
    const targetRoute = state.recoveryPlan && state.recoveryPlan.primary ? state.recoveryPlan.primary.routeId : "G-4";

    const toastMsg = `Alert sent to ${parentName} (${parentPhone}): Missed ${student.defaultRoute}, rerouted to ${targetRoute}.`;
    showParentAlertToast("Parent Alert Sent", toastMsg);

    if (el.parentAlertStatusDesc) {
      el.parentAlertStatusDesc.innerHTML = `Incident alert dispatched to <strong class="text-zinc-900">${parentName}</strong> (<span class="font-mono text-zinc-800">${parentPhone}</span>) via SMS &amp; WhatsApp for Route ${targetRoute}.`;
    }
  }

  function openParentPortal(tab = "radar") {
    playClick();
    updateParentSafeguardInfo();
    if (el.parentPortalModal) {
      el.parentPortalModal.classList.remove("hidden");
    }
    switchParentTab(tab);
  }

  function closeParentPortal() {
    playClick();
    if (el.parentPortalModal) {
      el.parentPortalModal.classList.add("hidden");
    }
  }

  function switchParentTab(tab) {
    state.parentActiveTab = tab;
    playClick();

    const activeTabCls = "py-2.5 text-xs font-semibold flex items-center gap-2 border-b-2 border-blue-700 text-zinc-900 transition-colors";
    const inactiveTabCls = "py-2.5 text-xs font-medium text-zinc-500 hover:text-zinc-800 flex items-center gap-2 border-b-2 border-transparent transition-colors";

    if (tab === "alerts") {
      if (el.parentTabAlertsBtn) el.parentTabAlertsBtn.className = activeTabCls;
      if (el.parentTabRadarBtn) el.parentTabRadarBtn.className = inactiveTabCls;
      if (el.parentTabAlertsContent) el.parentTabAlertsContent.classList.remove("hidden");
      if (el.parentTabRadarContent) el.parentTabRadarContent.classList.add("hidden");
      updateParentSafeguardInfo();
    } else {
      if (el.parentTabRadarBtn) el.parentTabRadarBtn.className = activeTabCls;
      if (el.parentTabAlertsBtn) el.parentTabAlertsBtn.className = inactiveTabCls;
      if (el.parentTabAlertsContent) el.parentTabAlertsContent.classList.add("hidden");
      if (el.parentTabRadarContent) el.parentTabRadarContent.classList.remove("hidden");
      renderFleetRadarList();
      setTimeout(drawFleetRadarCanvas, 40);
    }

    refreshIcons();
  }

  function renderFleetRadarList() {
    if (!el.fleetBusListContainer) return;
    el.fleetBusListContainer.innerHTML = "";

    const student = state.isAuthenticated && state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
    const activeStudentRoute = student ? student.defaultRoute : null;
    const primaryRecoveryRoute = state.recoveryPlan && state.recoveryPlan.primary ? state.recoveryPlan.primary.routeId : null;

    const buses = engine.getAllBusesTelemetry(state.simulatedTime, state.fleetCorridor, state.fleetQuery);

    if (el.fleetTotalCount) el.fleetTotalCount.textContent = `${buses.length} Buses`;
    if (el.fleetActiveCount) el.fleetActiveCount.textContent = `${buses.length} Active`;

    if (buses.length === 0) {
      el.fleetBusListContainer.innerHTML = `
        <div class="p-8 text-center text-zinc-500">
          <i data-lucide="bus" class="w-7 h-7 mx-auto mb-2 text-zinc-400"></i>
          <p class="text-xs font-semibold text-zinc-800">No buses matching "${state.fleetQuery}"</p>
          <p class="text-[11px] text-zinc-500 mt-1">Try searching by route (G-4, V-10, TN-1), plate, or stop.</p>
        </div>
      `;
      refreshIcons();
      return;
    }

    buses.forEach((b) => {
      const meta = getCorridorMeta(b.routeId);
      const isTargetCompanion = primaryRecoveryRoute && b.routeId === primaryRecoveryRoute;
      const isAssignedRoute = activeStudentRoute && b.routeId === activeStudentRoute;
      const isHighlighted = isTargetCompanion || isAssignedRoute;

      const card = document.createElement("div");
      card.className = `fleet-card ${meta.stripeClass} space-y-2.5 ${isHighlighted ? "is-sister-route" : ""}`;

      let statusBadge = "";
      if (b.progressPct >= 100) {
        statusBadge = `<span class="badge-pill badge-emerald">At Campus</span>`;
      } else if (b.progressPct === 0) {
        statusBadge = `<span class="badge-pill badge-neutral font-mono">At Origin</span>`;
      } else {
        statusBadge = `<span class="badge-pill badge-emerald font-mono">En Route • ${b.speedKmh} km/h</span>`;
      }

      card.innerHTML = `
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="badge-pill ${isTargetCompanion ? "badge-blue" : "badge-neutral"} font-mono">
              Route ${b.routeId}
            </span>
            ${isTargetCompanion ? '<span class="badge-pill badge-blue">Recovery Target</span>' : ""}
            ${isAssignedRoute && !isTargetCompanion ? '<span class="badge-pill badge-amber">Assigned Route</span>' : ""}
            <span class="text-xs font-mono font-semibold text-zinc-900">${b.busNumber}</span>
            <span class="text-zinc-300">•</span>
            <span class="text-[11px] text-zinc-500">${b.city}</span>
          </div>
          <div>${statusBadge}</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div>
            <span class="text-[10px] text-zinc-500 block">Current Location</span>
            <span class="font-medium text-zinc-900 block truncate">${b.currentLocation}</span>
          </div>
          <div>
            <span class="text-[10px] text-zinc-500 block">Next Stop &amp; ETA</span>
            <span class="font-medium text-zinc-900 block truncate">${b.nextStop} <span class="text-zinc-600 font-mono">(${b.nextStopEta})</span></span>
          </div>
          <div>
            <span class="text-[10px] text-zinc-500 block">Campus Gate ETA</span>
            <span class="font-semibold text-emerald-700 font-mono block">${b.campusArrival} <span class="text-[10px] text-zinc-500 font-normal">(${b.distanceToCampusKm} km)</span></span>
          </div>
        </div>

        <div class="space-y-1">
          <div class="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
            <span>Route progress</span>
            <span class="text-zinc-800 font-semibold">${b.progressPct}%</span>
          </div>
          <div class="telemetry-progress-track">
            <div class="telemetry-progress-fill" style="width: ${b.progressPct}%"></div>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1.5 border-t border-zinc-100 text-xs">
          <div class="flex items-center gap-2">
            <span class="text-zinc-500 text-[11px]">Driver: <strong class="text-zinc-900 font-medium">${b.driverName}</strong></span>
            <a href="tel:${b.driverPhone.replace(/\s+/g, "")}" class="px-2 py-0.5 rounded bg-zinc-100 hover:bg-zinc-200/70 text-zinc-800 font-mono text-[11px] font-medium inline-flex items-center gap-1 transition-colors">
              <i data-lucide="phone" class="w-3 h-3"></i>
              <span>${b.driverPhone}</span>
            </a>
          </div>

          <div class="flex items-center gap-2">
            <button class="share-bus-link-btn px-2.5 py-1 rounded-lg btn-secondary text-[11px] flex items-center gap-1" data-route="${b.routeId}">
              <i data-lucide="share-2" class="w-3 h-3 text-zinc-500"></i>
              <span>Share Link</span>
            </button>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              b.progressPct >= 100
                ? "SRM University AP, Neerukonda, Andhra Pradesh"
                : `${b.nextStop}, ${b.city}, Andhra Pradesh`
            )}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg btn-secondary text-[11px] flex items-center gap-1">
              <i data-lucide="map-pin" class="w-3 h-3 text-zinc-500"></i>
              <span>GPS Pin</span>
            </a>
          </div>
        </div>
      `;

      const shareBtn = card.querySelector(".share-bus-link-btn");
      if (shareBtn) {
        shareBtn.addEventListener("click", () => {
          playClick();
          const busUrl = `https://catchup.srmap.edu.in/track?bus=${b.routeId}`;
          navigator.clipboard.writeText(busUrl).then(() => {
            shareBtn.innerHTML = `<i data-lucide="check" class="w-3 h-3 text-emerald-700"></i> Copied`;
            setTimeout(() => {
              shareBtn.innerHTML = `<i data-lucide="share-2" class="w-3 h-3 text-zinc-500"></i> Share Link`;
              refreshIcons();
            }, 1800);
          });
        });
      }

      el.fleetBusListContainer.appendChild(card);
    });

    refreshIcons();
  }

  function drawFleetRadarCanvas() {
    const setup = setupCanvas(el.fleetRadarCanvas);
    if (!setup) return;
    const { ctx, w, h } = setup;

    const campusX = w * 0.78;
    const campusY = h * 0.52;

    ctx.strokeStyle = "rgba(24, 24, 27, 0.06)";
    ctx.lineWidth = 1;
    [40, 80, 140, 200, 280].forEach((r) => {
      ctx.beginPath();
      ctx.arc(campusX, campusY, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.strokeStyle = "rgba(29, 78, 216, 0.35)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.08, h * 0.65);
    ctx.bezierCurveTo(w * 0.35, h * 0.72, w * 0.55, h * 0.62, campusX, campusY);
    ctx.stroke();

    ctx.strokeStyle = "rgba(15, 118, 110, 0.35)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.16);
    ctx.bezierCurveTo(w * 0.45, h * 0.22, w * 0.65, h * 0.35, campusX, campusY);
    ctx.stroke();

    ctx.strokeStyle = "rgba(180, 83, 9, 0.32)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.15, h * 0.88);
    ctx.bezierCurveTo(w * 0.42, h * 0.85, w * 0.62, h * 0.75, campusX, campusY);
    ctx.stroke();

    ctx.font = "600 9px JetBrains Mono";
    ctx.textAlign = "left";
    ctx.fillStyle = "#1D4ED8";
    ctx.fillText("Guntur", w * 0.08, h * 0.58);

    ctx.fillStyle = "#0F766E";
    ctx.fillText("Vijayawada", w * 0.24, h * 0.22);

    ctx.fillStyle = "#B45309";
    ctx.fillText("Tenali", w * 0.15, h * 0.81);

    ctx.fillStyle = "rgba(24, 24, 27, 0.1)";
    ctx.beginPath();
    ctx.arc(campusX, campusY, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.beginPath();
    ctx.arc(campusX, campusY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#18181B";
    ctx.font = "700 10px Plus Jakarta Sans";
    ctx.textAlign = "center";
    ctx.fillText("SRM AP Campus", campusX, campusY - 14);

    const student = state.isAuthenticated && state.activeStudentIndex >= 0 ? data.students[state.activeStudentIndex] : null;
    const activeStudentRoute = student ? student.defaultRoute : null;
    const primaryRecoveryRoute = state.recoveryPlan && state.recoveryPlan.primary ? state.recoveryPlan.primary.routeId : null;

    const telemetryBuses = engine.getAllBusesTelemetry(state.simulatedTime, state.fleetCorridor, state.fleetQuery);
    telemetryBuses.slice(0, 24).forEach((b, idx) => {
      let bx = 0;
      let by = 0;
      const progress = b.progressPct / 100;

      if (b.routeId.startsWith("G-")) {
        const startX = w * 0.08 + (idx % 4) * 8;
        const startY = h * 0.65;
        bx = startX + (campusX - startX) * progress;
        by = startY + (campusY - startY) * progress + Math.sin(idx + progress * 5) * 4;
      } else if (b.routeId.startsWith("V-")) {
        const startX = w * 0.22 + (idx % 4) * 6;
        const startY = h * 0.16;
        bx = startX + (campusX - startX) * progress;
        by = startY + (campusY - startY) * progress + Math.cos(idx + progress * 5) * 4;
      } else {
        const startX = w * 0.15 + (idx % 3) * 6;
        const startY = h * 0.88;
        bx = startX + (campusX - startX) * progress;
        by = startY + (campusY - startY) * progress;
      }

      const isPriority = (primaryRecoveryRoute && b.routeId === primaryRecoveryRoute) ||
                         (activeStudentRoute && b.routeId === activeStudentRoute);

      ctx.fillStyle = isPriority ? "rgba(29, 78, 216, 0.18)" : "rgba(21, 128, 61, 0.18)";
      ctx.beginPath();
      ctx.arc(bx, by, isPriority ? 7 : 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isPriority ? "#1D4ED8" : "#15803D";
      ctx.beginPath();
      ctx.arc(bx, by, isPriority ? 3.5 : 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (isPriority || idx < 5) {
        ctx.fillStyle = isPriority ? "#1E3A8A" : "#52525B";
        ctx.font = isPriority ? "700 9px JetBrains Mono" : "500 8px JetBrains Mono";
        ctx.fillText(b.routeId, bx, by - 7);
      }
    });
  }

  // Parent Portal Listeners
  if (el.openParentPortalBtn) {
    el.openParentPortalBtn.addEventListener("click", () => openParentPortal("radar"));
  }
  if (el.navParentBtn) {
    el.navParentBtn.addEventListener("click", () => openParentPortal("radar"));
  }
  if (el.openParentPortalActiveBtn) {
    el.openParentPortalActiveBtn.addEventListener("click", () => openParentPortal("radar"));
  }
  if (el.sendParentPingBtn) {
    el.sendParentPingBtn.addEventListener("click", () => triggerParentIncidentAlert());
  }
  if (el.viewParentAlertDetailsBtn) {
    el.viewParentAlertDetailsBtn.addEventListener("click", () => openParentPortal("alerts"));
  }
  if (el.closeParentPortalBtn) {
    el.closeParentPortalBtn.addEventListener("click", closeParentPortal);
  }
  if (el.closeParentPortalFooterBtn) {
    el.closeParentPortalFooterBtn.addEventListener("click", closeParentPortal);
  }
  if (el.parentTabAlertsBtn) {
    el.parentTabAlertsBtn.addEventListener("click", () => switchParentTab("alerts"));
  }
  if (el.parentTabRadarBtn) {
    el.parentTabRadarBtn.addEventListener("click", () => switchParentTab("radar"));
  }
  if (el.toastOpenParentPortalBtn) {
    el.toastOpenParentPortalBtn.addEventListener("click", () => {
      openParentPortal("alerts");
      if (el.parentAlertToast) el.parentAlertToast.classList.remove("toast-visible");
    });
  }
  if (el.toastDismissBtn) {
    el.toastDismissBtn.addEventListener("click", () => {
      if (el.parentAlertToast) el.parentAlertToast.classList.remove("toast-visible");
    });
  }

  const filterBtns = document.querySelectorAll("#fleetCorridorFilterPills .fleet-filter-btn");
  if (filterBtns && filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        playClick();
        state.fleetCorridor = btn.dataset.corridor;
        filterBtns.forEach((b) => {
          b.className = "fleet-filter-btn px-3 py-1.5 rounded-lg text-xs font-medium btn-secondary";
        });
        btn.className = "fleet-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-700 text-white pressable";
        renderFleetRadarList();
        drawFleetRadarCanvas();
      });
    });
  }

  if (el.fleetSearchInput) {
    el.fleetSearchInput.addEventListener("input", () => {
      state.fleetQuery = el.fleetSearchInput.value.trim();
      renderFleetRadarList();
      drawFleetRadarCanvas();
    });
  }

  if (el.portalSendSmsBtn) {
    el.portalSendSmsBtn.addEventListener("click", () => {
      if (!state.isAuthenticated || state.activeStudentIndex < 0) return;
      playClick();
      const student = data.students[state.activeStudentIndex];
      const targetRoute = state.recoveryPlan && state.recoveryPlan.primary ? state.recoveryPlan.primary.routeId : "G-4";
      showParentAlertToast("SMS Dispatched", `Test SMS delivered to ${student.parentName} (${student.parentPhone}) for Route ${targetRoute}.`);
    });
  }

  if (el.portalCopyLinkBtn) {
    el.portalCopyLinkBtn.addEventListener("click", () => {
      if (!state.isAuthenticated || state.activeStudentIndex < 0) return;
      playClick();
      const student = data.students[state.activeStudentIndex];
      const targetRoute = state.recoveryPlan && state.recoveryPlan.primary ? state.recoveryPlan.primary.routeId : "G-4";
      const trackingUrl = `https://catchup.srmap.edu.in/track?student=${student.regNo}&bus=${targetRoute}`;
      navigator.clipboard.writeText(trackingUrl).then(() => {
        if (el.portalCopyLinkText) el.portalCopyLinkText.textContent = "Copied!";
        setTimeout(() => {
          if (el.portalCopyLinkText) el.portalCopyLinkText.textContent = "Copy Link";
        }, 2000);
      });
    });
  }

  window.addEventListener("resize", () => {
    if (state.currentView === "activeStatus") {
      drawActiveCorridorMap();
    }
    if (state.currentView === "recoveryDecision") {
      drawInteractiveCanvasMap();
    }
    if (state.parentActiveTab === "radar" && el.parentPortalModal && !el.parentPortalModal.classList.contains("hidden")) {
      drawFleetRadarCanvas();
    }
  });

  // ================= INITIAL BOOT (STRICT PRIVATE DEFAULT) =================
  if (el.fleetSearchInput) el.fleetSearchInput.value = "";
  state.fleetQuery = "";
  state.fleetCorridor = "All";
  populateCustomDropdowns();
  signOutSession();
  setViewMode((typeof window !== "undefined" && window.innerWidth >= 768) ? "laptop" : "phone");
  refreshIcons();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootApp);
} else {
  bootApp();
}
