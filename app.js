const STORAGE_KEY = "plenerai.state.v1";
const SAMPLE_REQUEST = "I need to get to Nampo Station by 3 PM. I also need to eat lunch at Yeondon Bolkatsu near Kyungsung University at 12 PM, and I need to shower. When should I start getting ready?";
const SAMPLE_REQUEST_KO = "오후 3시까지 남포역에 도착해야 해. 12시에 경성대 근처 연돈볼카츠에서 점심을 먹고 샤워도 해야 해. 언제부터 준비하면 될까?";

const DEFAULT_STATE = {
  language: "ko",
  memory: {
    homeLocation: "",
    showerDuration: "",
    travelMode: "transit",
    bufferMinutes: 10
  },
  savedPlans: []
};

const i18n = {
  ko: {
    brandSubtitle: "음성 우선 일정 계획",
    tabPlan: "계획",
    tabCalendar: "캘린더",
    tabMemory: "기억",
    quickMemory: "기억된 정보",
    today: "오늘",
    conversationTitle: "계획 대화",
    voiceIdle: "대기",
    voiceListening: "듣는 중",
    voiceProcessing: "처리 중",
    voiceUnavailable: "사용 불가",
    voiceFailed: "실패",
    startVoice: "음성 입력 시작",
    requestLabel: "계획 요청",
    placeholder: "예: 오후 3시까지 남포역에 도착해야 해. 12시에 경성대 근처 연돈볼카츠에서 점심을 먹고 샤워도 해야 해. 언제부터 준비하면 될까?",
    useSample: "예시 사용",
    buildPlan: "계획 만들기",
    shortPlan: "단기 계획",
    timelineTitle: "세로 타임라인",
    save: "저장",
    noPlan: "아직 계획이 없습니다.",
    savedPlans: "저장된 계획",
    calendar: "캘린더",
    selectedDay: "선택한 날짜",
    persistent: "저장된 맥락",
    memory: "기억",
    clear: "비우기",
    homeLabel: "집 또는 자주 출발하는 위치",
    homePlaceholder: "부산대 근처",
    prepLabel: "평소 샤워 및 준비 시간",
    travelModeLabel: "선호 이동 수단",
    bufferLabel: "여유 시간(분)",
    updateMemory: "기억 업데이트",
    initialMessage: "무엇을 계획해야 하는지 말해 주세요. 위치, 시간, 이동 수단, 여유 시간이 부족하면 먼저 물어볼게요.",
    checkingAI: "AI 플래너가 계획 정보를 확인하는 중입니다...",
    fallbackSuffix: "AI 플래너를 사용할 수 없어 로컬 플래너로 작성했습니다.",
    donePlan: "시간순 계획을 만들었습니다. 타임라인을 확인한 뒤 캘린더에 저장하세요.",
    aiReady: "AI 계획이 준비되었습니다.",
    timelineReady: "타임라인이 준비되었습니다.",
    memoryUpdated: "기억을 업데이트했습니다. 정보가 불완전하거나 불확실하면 다시 확인할게요.",
    saveDone: "이 계획을 캘린더에 저장했습니다. 이후 대화에서 일정 맥락으로 사용할 수 있습니다.",
    noDayPlans: "이 날짜에는 저장된 계획이 없습니다.",
    answerPrompt: "답변",
    askEachTime: "매번 질문",
    ask: "질문",
    start: "출발",
    prep: "준비",
    travel: "이동",
    calendarMemory: "캘린더",
    savedPlanUnit: "개 저장",
    voiceUnsupported: "이 브라우저에서는 음성 입력을 사용할 수 없습니다. 직접 입력해 주세요.",
    voicePermission: "마이크 권한이 필요합니다. 브라우저 주소창의 권한 설정을 확인해 주세요.",
    voiceNoSpeech: "음성을 인식하지 못했습니다. 다시 시도하거나 직접 입력해 주세요.",
    voiceError: "음성 입력에 실패했습니다. 다시 시도하거나 직접 입력해 주세요.",
    previousMonth: "이전 달",
    nextMonth: "다음 달",
    weekdays: ["일", "월", "화", "수", "목", "금", "토"],
    transport: { transit: "대중교통", walk: "도보", car: "자동차" }
  },
  en: {
    brandSubtitle: "Voice-first schedule planning",
    tabPlan: "Plan",
    tabCalendar: "Calendar",
    tabMemory: "Memory",
    quickMemory: "Remembered Context",
    today: "Today",
    conversationTitle: "Planning Conversation",
    voiceIdle: "Idle",
    voiceListening: "Listening",
    voiceProcessing: "Processing",
    voiceUnavailable: "Unavailable",
    voiceFailed: "Failed",
    startVoice: "Start voice input",
    requestLabel: "Planning request",
    placeholder: "Example: I need to get to Nampo Station by 3 PM. I also need to eat lunch at Yeondon Bolkatsu near Kyungsung University at 12 PM, and I need to shower. When should I start getting ready?",
    useSample: "Use Sample",
    buildPlan: "Build Plan",
    shortPlan: "Short-term plan",
    timelineTitle: "Vertical Timeline",
    save: "Save",
    noPlan: "No plan yet.",
    savedPlans: "Saved plans",
    calendar: "Calendar",
    selectedDay: "Selected Day",
    persistent: "Persistent context",
    memory: "Memory",
    clear: "Clear",
    homeLabel: "Home or usual starting location",
    homePlaceholder: "Busan National University area",
    prepLabel: "Usual shower and getting-ready time",
    travelModeLabel: "Preferred transport",
    bufferLabel: "Buffer minutes",
    updateMemory: "Update Memory",
    initialMessage: "Tell me what you need to plan. I will ask before relying on missing location, timing, travel, or buffer details.",
    checkingAI: "Checking the planning details with the AI planner...",
    fallbackSuffix: "The local planner was used because the AI planner was unavailable.",
    donePlan: "I built the plan in chronological order. Review the timeline, then save it to the calendar if it looks right.",
    aiReady: "The AI plan is ready.",
    timelineReady: "The timeline is ready.",
    memoryUpdated: "I updated memory. I will still ask before using anything that looks incomplete or uncertain.",
    saveDone: "Saved this plan to the calendar. I can use it as schedule context in later planning.",
    noDayPlans: "No saved plans for this day.",
    answerPrompt: "Answer",
    askEachTime: "Ask each time",
    ask: "Ask",
    start: "Start",
    prep: "Prep",
    travel: "Travel",
    calendarMemory: "Calendar",
    savedPlanUnit: " saved",
    voiceUnsupported: "Voice input is not available in this browser. You can type the request here.",
    voicePermission: "Microphone permission is required. Check the permission setting in the browser address bar.",
    voiceNoSpeech: "I could not detect speech. Please try again or type the request.",
    voiceError: "Voice input failed. Please try again or type the request.",
    previousMonth: "Previous month",
    nextMonth: "Next month",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    transport: { transit: "Transit", walk: "Walk", car: "Car" }
  }
};

const travelMatrix = {
  transit: {
    "kyungsung university|nampo station": 28,
    "yeondon bolkatsu|nampo station": 31,
    "busan national university|kyungsung university": 34,
    "busan national university|yeondon bolkatsu": 36,
    "home|kyungsung university": 30,
    "home|yeondon bolkatsu": 32,
    "home|nampo station": 45
  },
  walk: {
    "kyungsung university|yeondon bolkatsu": 7,
    "yeondon bolkatsu|kyungsung university": 7,
    "yeondon bolkatsu|nampo station": 95,
    "kyungsung university|nampo station": 88
  },
  car: {
    "kyungsung university|nampo station": 24,
    "yeondon bolkatsu|nampo station": 26,
    "busan national university|kyungsung university": 28,
    "busan national university|yeondon bolkatsu": 30,
    "home|kyungsung university": 25,
    "home|yeondon bolkatsu": 27,
    "home|nampo station": 38
  }
};

let state = loadState();
let currentPlan = null;
let pendingRequest = null;
let pendingAnswers = {};
let currentMonth = new Date();
let selectedDate = toISODate(new Date());
let recognition = null;
let autoVoiceTimer = null;
let activeClarification = null;

const els = {
  tabs: document.querySelectorAll(".tab-button"),
  views: {
    planner: document.querySelector("#plannerView"),
    calendar: document.querySelector("#calendarView"),
    memory: document.querySelector("#memoryView")
  },
  form: document.querySelector("#plannerForm"),
  languageSelect: document.querySelector("#languageSelect"),
  requestInput: document.querySelector("#requestInput"),
  sampleButton: document.querySelector("#sampleButton"),
  buildPlanButton: document.querySelector("#buildPlanButton"),
  voiceButton: document.querySelector("#voiceButton"),
  voiceStatus: document.querySelector("#voiceStatus"),
  log: document.querySelector("#conversationLog"),
  timelineMeta: document.querySelector("#timelineMeta"),
  timelineList: document.querySelector("#timelineList"),
  savePlanButton: document.querySelector("#savePlanButton"),
  memorySummary: document.querySelector("#memorySummary"),
  memoryForm: document.querySelector("#memoryForm"),
  clearMemoryButton: document.querySelector("#clearMemoryButton"),
  homeLocation: document.querySelector("#homeLocation"),
  showerDuration: document.querySelector("#showerDuration"),
  travelMode: document.querySelector("#travelMode"),
  bufferMinutes: document.querySelector("#bufferMinutes"),
  monthLabel: document.querySelector("#monthLabel"),
  calendarGrid: document.querySelector("#calendarGrid"),
  prevMonth: document.querySelector("#prevMonth"),
  nextMonth: document.querySelector("#nextMonth"),
  selectedDayLabel: document.querySelector("#selectedDayLabel"),
  dayPlans: document.querySelector("#dayPlans")
};

function t(key) {
  return i18n[state.language]?.[key] ?? i18n.en[key] ?? key;
}

init();

function init() {
  bindEvents();
  applyLanguage();
  hydrateMemoryForm();
  renderMemory();
  renderCalendar();
  addMessage("agent", t("initialMessage"));
}

function bindEvents() {
  els.tabs.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  els.languageSelect.addEventListener("change", () => {
    state.language = els.languageSelect.value;
    saveState();
    applyLanguage();
    renderMemory();
    renderCalendar();
  });

  els.sampleButton.addEventListener("click", () => {
    els.requestInput.value = state.language === "ko" ? SAMPLE_REQUEST_KO : SAMPLE_REQUEST;
    els.requestInput.focus();
  });

  els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const inputVal = els.requestInput.value.trim();
    if (!inputVal) return;

    if (activeClarification) {
      const field = activeClarification.field;
      const type = activeClarification.type;
      const draft = activeClarification.draft;
      
      pendingAnswers[field] = inputVal;
      addMessage("user", inputVal);
      cancelAutoVoiceStart();
      activeClarification = null;
      updateComposerUI();

      if (type === "local") {
        handleClarifiedRequest();
      } else {
        finishPlanWithAI(draft || parseRequest(pendingRequest, pendingAnswers), 
          state.language === "ko" ? "답변을 반영해 AI 타임라인을 완성했습니다." : "Thanks. I used that answer to finish the AI timeline.");
      }
    } else {
      pendingAnswers = {};
      handlePlanningRequest(inputVal);
    }
  });

  const cancelBtn = document.getElementById("cancelClarificationButton");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      activeClarification = null;
      pendingAnswers = {};
      pendingRequest = null;
      updateComposerUI();
      addMessage("agent", state.language === "ko" ? "계획 수립이 취소되었습니다. 다시 처음부터 작성해 주세요." : "Planning cancelled. Please start over.");
    });
  }

  els.voiceButton.addEventListener("click", startVoiceInput);
  els.savePlanButton.addEventListener("click", saveCurrentPlan);

  els.memoryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    state.memory = {
      homeLocation: els.homeLocation.value.trim(),
      showerDuration: els.showerDuration.value ? Number(els.showerDuration.value) : "",
      travelMode: els.travelMode.value,
      bufferMinutes: Number(els.bufferMinutes.value || 0)
    };
    saveState();
    renderMemory();
    addMessage("agent", t("memoryUpdated"));
  });

  els.clearMemoryButton.addEventListener("click", () => {
    state.memory = { ...DEFAULT_STATE.memory };
    saveState();
    hydrateMemoryForm();
    renderMemory();
  });

  els.prevMonth.addEventListener("click", () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    renderCalendar();
  });

  els.nextMonth.addEventListener("click", () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    renderCalendar();
  });
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  els.languageSelect.value = state.language;
  setText("#brandSubtitle", t("brandSubtitle"));
  setText("[data-i18n='tabPlan']", t("tabPlan"));
  setText("[data-i18n='tabCalendar']", t("tabCalendar"));
  setText("[data-i18n='tabMemory']", t("tabMemory"));
  setText("#quick-memory-heading", t("quickMemory"));
  setText("#todayLabel", t("today"));
  setText("#conversationTitle", t("conversationTitle"));
  setText("#sampleButton", t("useSample"));
  setText("#buildPlanButton", t("buildPlan"));
  setText("#shortPlanLabel", t("shortPlan"));
  setText("#timelineTitle", t("timelineTitle"));
  setText("#savePlanButton", t("save"));
  setText("#savedPlansLabel", t("savedPlans"));
  setText("#calendarTitle", t("calendar"));
  setText("#persistentLabel", t("persistent"));
  setText("#memoryTitle", t("memory"));
  setText("#clearMemoryButton", t("clear"));
  setText("#homeLocationLabel", t("homeLabel"));
  setText("#showerDurationLabel", t("prepLabel"));
  setText("#travelModeLabel", t("travelModeLabel"));
  setText("#bufferMinutesLabel", t("bufferLabel"));
  setText("#updateMemoryButton", t("updateMemory"));
  els.requestInput.placeholder = t("placeholder");
  els.requestInput.setAttribute("aria-label", t("requestLabel"));
  els.voiceButton.setAttribute("aria-label", t("startVoice"));
  els.voiceButton.title = t("startVoice");
  els.prevMonth.setAttribute("aria-label", t("previousMonth"));
  els.prevMonth.title = t("previousMonth");
  els.nextMonth.setAttribute("aria-label", t("nextMonth"));
  els.nextMonth.title = t("nextMonth");
  els.homeLocation.placeholder = t("homePlaceholder");
  updateTravelModeLabels();
  setVoiceStatus("idle");
  updateComposerUI();
  if (!currentPlan) els.timelineMeta.textContent = t("noPlan");
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function updateTravelModeLabels() {
  [...els.travelMode.options].forEach((option) => {
    option.textContent = t("transport")[option.value] || option.value;
  });
}

function setVoiceStatus(status) {
  const labels = {
    idle: t("voiceIdle"),
    listening: t("voiceListening"),
    processing: t("voiceProcessing"),
    unavailable: t("voiceUnavailable"),
    failed: t("voiceFailed")
  };
  els.voiceStatus.textContent = labels[status] || labels.idle;
  els.voiceButton.classList.toggle("listening", status === "listening");
  els.voiceButton.classList.toggle("failed", status === "failed" || status === "unavailable");
}

async function handlePlanningRequest(request) {
  pendingRequest = request;
  addMessage("user", request);
  const draft = parseRequest(request, pendingAnswers);
  const missing = getMissingDetails(draft);

  if (missing.length) {
    askClarifyingQuestion(missing[0], draft);
    renderTimeline(null);
    return;
  }

  await finishPlanWithAI(draft);
}

function parseRequest(request, answers) {
  const lower = request.toLowerCase();
  const normalizedKo = request.replace(/\s+/g, "");
  const destination = extractDestination(request) || answers.destination || "";
  const arrivalTime = extractTimeAfter(lower, "by") || extractKoreanArrivalTime(request) || answers.arrivalTime || "";
  const mealTime = extractTimeAfter(lower, "at") || extractKoreanMealTime(request) || (lower.includes("lunch") || request.includes("점심") ? "12:00" : "") || answers.mealTime || "";
  const mealPlace = lower.includes("yeondon") || normalizedKo.includes("연돈볼카츠") ? "Yeondon Bolkatsu" : answers.mealPlace || "";
  const mealArea = lower.includes("kyungsung") || normalizedKo.includes("경성대") ? "Kyungsung University" : answers.mealArea || "";
  
  // Try to extract shower duration from the request if it is mentioned there
  let extractedShower = 0;
  const showerDurationMatch = request.match(/(?:샤워|준비)(?:에|은|는)?\s*([가-힣A-Za-z0-9\s]+?)(?:걸려|잡아|해|필요)/);
  if (showerDurationMatch) {
    extractedShower = parseDuration(showerDurationMatch[1]);
  }
  
  const needsShower = lower.includes("shower") || lower.includes("get ready") || request.includes("샤워") || request.includes("준비") || Boolean(answers.showerDuration) || extractedShower > 0;

  return {
    originalRequest: request,
    date: answers.date || toISODate(new Date()),
    currentLocation: answers.currentLocation || state.memory.homeLocation || "",
    destination,
    arrivalTime,
    mealTime,
    mealPlace,
    mealArea,
    needsShower,
    showerDuration: parseDuration(answers.showerDuration || extractedShower || state.memory.showerDuration || 0),
    travelMode: answers.travelMode || state.memory.travelMode || "",
    bufferMinutes: parseDuration(answers.bufferMinutes ?? state.memory.bufferMinutes ?? 0),
    customTravelMinutes: answers.customTravelMinutes ? parseDuration(answers.customTravelMinutes) : ""
  };
}

function getMissingDetails(draft) {
  const missing = [];
  if (!draft.destination) missing.push("destination");
  if (!draft.arrivalTime) missing.push("arrivalTime");
  if (!draft.currentLocation) missing.push("currentLocation");
  if (!draft.travelMode) missing.push("travelMode");
  if (draft.needsShower && !draft.showerDuration) missing.push("showerDuration");

  const keyRoute = routeKey(draft.currentLocation, draft.mealArea || draft.mealPlace || draft.destination);
  const hasKnownFirstLeg = estimateTravel(draft.currentLocation, draft.mealArea || draft.mealPlace || draft.destination, draft.travelMode);
  if (!hasKnownFirstLeg && keyRoute && !draft.customTravelMinutes) missing.push("customTravelMinutes");
  return missing;
}

function askClarifyingQuestion(field, draft) {
  const config = {
    destination: {
      text: state.language === "ko" ? "최종 목적지는 어디인가요?" : "What is the final destination?",
      input: "text",
      placeholder: state.language === "ko" ? "남포역" : "Nampo Station"
    },
    arrivalTime: {
      text: state.language === "ko" ? "몇 시까지 도착해야 하나요?" : "What time do you need to arrive?",
      input: "time"
    },
    currentLocation: {
      text: state.language === "ko" ? "어디에서 출발하나요?" : "Where will you start from?",
      input: "text",
      placeholder: state.language === "ko" ? "집, 부산대, 또는 다른 장소" : "Home, Busan National University, or another place"
    },
    travelMode: {
      text: state.language === "ko" ? "어떤 이동 수단을 선호하나요?" : "How do you prefer to travel?",
      input: "select",
      options: ["transit", "walk", "car"]
    },
    showerDuration: {
      text: state.language === "ko" ? "샤워와 준비에 몇 분을 잡을까요?" : "How many minutes should I reserve for showering and getting ready?",
      input: "number",
      placeholder: "30"
    },
    customTravelMinutes: {
      text: state.language === "ko"
        ? `${draft.currentLocation}에서 ${draft.mealArea || draft.mealPlace || draft.destination}까지의 이동 시간을 확실히 알 수 없습니다. 몇 분으로 계산할까요?`
        : `I do not have a reliable estimate from ${draft.currentLocation} to ${draft.mealArea || draft.mealPlace || draft.destination}. How many travel minutes should I use?`,
      input: "number",
      placeholder: "30"
    }
  }[field];

  const message = addMessage("agent", config.text);
  
  activeClarification = {
    type: "local",
    field,
    question: config.text,
    inputType: config.input,
    options: config.options || null,
    draft
  };

  updateComposerUI();
  speakQuestionAndListen(config.text);
}

async function handleClarifiedRequest() {
  const draft = parseRequest(pendingRequest, pendingAnswers);
  const missing = getMissingDetails(draft);
  if (missing.length) {
    askClarifyingQuestion(missing[0], draft);
    return;
  }
  await finishPlanWithAI(draft, state.language === "ko" ? "답변을 반영해 고정 시간을 기준으로 타임라인을 완성했습니다." : "Thanks. I used those details to finish the timeline and kept fixed-time events as anchors.");
}

async function finishPlanWithAI(draft, fallbackReply = t("donePlan")) {
  addMessage("agent", t("checkingAI"));
  const aiResult = await requestAIPlan();

  if (aiResult && !aiResult._error) {
    if (aiResult.plan && isValidPlan(aiResult.plan)) {
      currentPlan = {
        id: crypto.randomUUID(),
        request: draft.originalRequest,
        createdAt: new Date().toISOString(),
        ...aiResult.plan
      };
      renderTimeline(currentPlan);
      addMessage("agent", aiResult.reply || fallbackReply);
      speak(aiResult.reply || t("aiReady"));
      return;
    }

    if (aiResult.needsClarification && aiResult.clarification) {
      askAIClarifyingQuestion(aiResult.clarification);
      return;
    }
  }

  if (aiResult?._error) {
    console.warn("Falling back to local planner:", aiResult._error);
  }

  currentPlan = buildPlan(draft);
  renderTimeline(currentPlan);
  addMessage("agent", `${fallbackReply} ${t("fallbackSuffix")}`);
  speak(t("timelineReady"));
}

async function requestAIPlan() {
  try {
    const response = await fetch("/api/plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        request: pendingRequest,
        answers: pendingAnswers,
        memory: state.memory,
        language: state.language,
        savedPlans: state.savedPlans.slice(-8)
      })
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      const reason = error.error || response.statusText;
      console.warn("AI planner unavailable:", reason);
      return { _error: reason };
    }

    return response.json();
  } catch (error) {
    console.warn("AI planner network error:", error.message || error);
    return { _error: error.message || "Network request failed" };
  }
}

function askAIClarifyingQuestion(clarification) {
  const message = addMessage("agent", clarification.question);

  activeClarification = {
    type: "ai",
    field: clarification.field,
    question: clarification.question,
    inputType: clarification.inputType,
    options: clarification.options || null,
    draft: null
  };

  updateComposerUI();
  speakQuestionAndListen(clarification.question);
}

function buildPlan(draft) {
  const mealAnchor = draft.mealTime ? toMinutes(draft.mealTime) : null;
  const arrivalAnchor = toMinutes(draft.arrivalTime);
  const buffer = draft.bufferMinutes;
  const lunchDuration = draft.mealPlace ? 45 : 0;
  const prepDuration = draft.needsShower ? draft.showerDuration : 0;
  const firstStop = draft.mealArea || draft.mealPlace || draft.destination;
  const secondStop = draft.destination;
  const firstLeg = draft.customTravelMinutes || estimateTravel(draft.currentLocation, firstStop, draft.travelMode) || 30;
  const secondLeg = draft.mealPlace ? estimateTravel(firstStop, secondStop, draft.travelMode) || 30 : 0;

  const events = [];

  if (draft.mealPlace && mealAnchor !== null) {
    const leaveForMeal = mealAnchor - firstLeg - buffer;
    const prepStart = leaveForMeal - prepDuration;
    if (prepDuration) {
      events.push({
        start: prepStart,
        end: leaveForMeal,
        title: state.language === "ko" ? "샤워 및 출발 준비" : "Shower and get ready",
        detail: state.language === "ko" ? `${draft.currentLocation}에서 출발하기 전 ${prepDuration}분 준비합니다.` : `${prepDuration} minutes before leaving from ${draft.currentLocation}.`
      });
    }
    events.push({
      start: leaveForMeal,
      end: mealAnchor,
      title: state.language === "ko" ? `${draft.mealPlace}로 이동` : `Travel to ${draft.mealPlace}`,
      detail: state.language === "ko" ? `${t("transport")[draft.travelMode] || draft.travelMode} 기준 ${firstLeg}분 이동, 여유 ${buffer}분 포함.` : `${firstLeg} minutes by ${draft.travelMode}, with ${buffer} minutes of buffer.`
    });
    events.push({
      start: mealAnchor,
      end: mealAnchor + lunchDuration,
      title: state.language === "ko" ? `${draft.mealPlace}에서 점심` : `Lunch at ${draft.mealPlace}`,
      detail: state.language === "ko" ? `${draft.mealArea || "요청한 지역"} 근처의 고정 식사 시간입니다.` : `Fixed meal time near ${draft.mealArea || "the requested area"}.`
    });
    const latestLeave = arrivalAnchor - secondLeg - buffer;
    const mealEnd = mealAnchor + lunchDuration;
    events.push({
      start: Math.max(mealEnd, latestLeave),
      end: arrivalAnchor,
      title: state.language === "ko" ? `${draft.destination}로 이동` : `Travel to ${draft.destination}`,
      detail: state.language === "ko" ? `${t("transport")[draft.travelMode] || draft.travelMode} 기준 ${secondLeg}분 이동. 늦어도 ${formatTime(latestLeave)}에는 출발하세요.` : `${secondLeg} minutes by ${draft.travelMode}. Leave no later than ${formatTime(latestLeave)}.`
    });
  } else {
    const leave = arrivalAnchor - firstLeg - buffer;
    const prepStart = leave - prepDuration;
    if (prepDuration) {
      events.push({
        start: prepStart,
        end: leave,
        title: state.language === "ko" ? "출발 전 준비" : "Prepare before departure",
        detail: state.language === "ko" ? `준비 시간 ${prepDuration}분을 확보했습니다.` : `${prepDuration} minutes reserved for getting ready.`
      });
    }
    events.push({
      start: leave,
      end: arrivalAnchor,
      title: state.language === "ko" ? `${draft.destination}로 이동` : `Travel to ${draft.destination}`,
      detail: state.language === "ko" ? `${t("transport")[draft.travelMode] || draft.travelMode} 기준 ${firstLeg}분 이동, 여유 ${buffer}분 포함.` : `${firstLeg} minutes by ${draft.travelMode}, with ${buffer} minutes of buffer.`
    });
  }

  events.push({
    start: arrivalAnchor,
    end: arrivalAnchor,
    title: state.language === "ko" ? `${draft.destination} 도착` : `Arrive at ${draft.destination}`,
    detail: state.language === "ko" ? "고정 마감 시간입니다." : "Fixed deadline anchor."
  });

  events.sort((a, b) => a.start - b.start);

  const warning = events.some((event) => event.start < 0)
    ? state.language === "ko" ? "일부 일정이 자정 전부터 시작됩니다. 날짜를 조정하거나 일정을 줄이세요." : "Some steps begin before midnight. Adjust the date or reduce commitments."
    : "";

  return {
    id: crypto.randomUUID(),
    title: draft.destination ? state.language === "ko" ? `${draft.destination} 계획` : `Plan for ${draft.destination}` : state.language === "ko" ? "제목 없는 계획" : "Untitled plan",
    date: draft.date,
    createdAt: new Date().toISOString(),
    request: draft.originalRequest,
    assumptions: [
      state.language === "ko" ? `이동 수단: ${t("transport")[draft.travelMode] || draft.travelMode}` : `${draft.travelMode} travel mode`,
      state.language === "ko" ? `여유 시간 ${buffer}분` : `${buffer} minute buffer`,
      draft.needsShower ? state.language === "ko" ? `준비 시간 ${prepDuration}분` : `${prepDuration} minute preparation block` : state.language === "ko" ? "요청된 준비 시간 없음" : "No preparation block requested"
    ],
    warning,
    events
  };
}

function isValidPlan(plan) {
  if (!plan || !Array.isArray(plan.events) || !plan.events.length) return false;
  let previousStart = -1;
  return plan.events.every((event) => {
    const validTimes = Number.isInteger(event.start)
      && Number.isInteger(event.end)
      && event.start >= 0
      && event.end >= 0
      && event.start <= event.end
      && event.end <= 1439;
    const chronological = event.start >= previousStart;
    previousStart = event.start;
    return validTimes && chronological && event.title && event.detail;
  });
}

function renderTimeline(plan) {
  els.timelineList.innerHTML = "";
  els.savePlanButton.disabled = !plan;

  if (!plan) {
    els.timelineMeta.textContent = state.language === "ko" ? "신뢰할 수 있는 타임라인을 만들기 위해 질문에 답해 주세요." : "Answer the agent's questions to generate a reliable timeline.";
    return;
  }

  els.timelineMeta.textContent = `${plan.title}. ${plan.assumptions.join("; ")}.${plan.warning ? " " + plan.warning : ""}`;
  plan.events.forEach((event) => {
    const item = document.createElement("li");
    item.className = "timeline-item";
    item.innerHTML = `
      <div class="time-block">${formatTime(event.start)}${event.end !== event.start ? `<br>${formatTime(event.end)}` : ""}</div>
      <div class="event-block">
        <h3>${escapeHTML(event.title)}</h3>
        <p>${escapeHTML(event.detail)}</p>
      </div>
    `;
    els.timelineList.appendChild(item);
  });
}

function saveCurrentPlan() {
  if (!currentPlan) return;
  const saved = { ...currentPlan, id: crypto.randomUUID() };
  state.savedPlans.push(saved);
  saveState();
  renderCalendar();
  renderMemory();
  addMessage("agent", t("saveDone"));
  setView("calendar");
}

function renderCalendar() {
  els.calendarGrid.innerHTML = "";
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  els.monthLabel.textContent = currentMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  t("weekdays").forEach((day) => {
    const header = document.createElement("div");
    header.className = "weekday";
    header.textContent = day;
    els.calendarGrid.appendChild(header);
  });

  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());

  for (let i = 0; i < 42; i += 1) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const iso = toISODate(date);
    const plans = state.savedPlans.filter((plan) => plan.date === iso);
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = `day-cell${date.getMonth() !== month ? " outside" : ""}${iso === selectedDate ? " selected" : ""}`;
    cell.innerHTML = `<span class="day-number">${date.getDate()}</span>`;
    plans.slice(0, 2).forEach((plan) => {
      const dot = document.createElement("span");
      dot.className = "plan-dot";
      dot.textContent = plan.title;
      cell.appendChild(dot);
    });
    cell.addEventListener("click", () => {
      selectedDate = iso;
      renderCalendar();
      renderDayPlans();
    });
    els.calendarGrid.appendChild(cell);
  }

  renderDayPlans();
}

function renderDayPlans() {
  const plans = state.savedPlans.filter((plan) => plan.date === selectedDate);
  els.selectedDayLabel.textContent = new Date(`${selectedDate}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
  els.dayPlans.innerHTML = "";

  if (!plans.length) {
    els.dayPlans.textContent = t("noDayPlans");
    return;
  }

  plans.forEach((plan) => {
    const article = document.createElement("article");
    article.className = "saved-plan";
    article.innerHTML = `
      <h3>${escapeHTML(plan.title)}</h3>
      <p>${state.language === "ko" ? `타임라인 ${plan.events.length}개. 첫 일정: ${formatTime(plan.events[0].start)}.` : `${plan.events.length} timeline items. First step: ${formatTime(plan.events[0].start)}.`}</p>
    `;
    els.dayPlans.appendChild(article);
  });
}

function renderMemory() {
  const { memory } = state;
  const savedCount = state.savedPlans.length;
  els.memorySummary.innerHTML = `
    <div><dt>${t("start")}</dt><dd>${escapeHTML(memory.homeLocation || t("askEachTime"))}</dd></div>
    <div><dt>${t("prep")}</dt><dd>${memory.showerDuration || t("ask")} min</dd></div>
    <div><dt>${t("travel")}</dt><dd>${escapeHTML(t("transport")[memory.travelMode] || memory.travelMode || t("ask"))}</dd></div>
    <div><dt>${t("calendarMemory")}</dt><dd>${savedCount}${state.language === "ko" ? t("savedPlanUnit") : ` saved plan${savedCount === 1 ? "" : "s"}`}</dd></div>
  `;
}

function hydrateMemoryForm() {
  els.homeLocation.value = state.memory.homeLocation || "";
  els.showerDuration.value = state.memory.showerDuration || "";
  els.travelMode.value = state.memory.travelMode || "transit";
  els.bufferMinutes.value = state.memory.bufferMinutes ?? 10;
}

function setView(name) {
  els.tabs.forEach((button) => {
    const active = button.dataset.view === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  Object.entries(els.views).forEach(([key, view]) => {
    view.classList.toggle("active", key === name);
  });
}

function addMessage(role, text) {
  const template = document.querySelector("#messageTemplate");
  const message = template.content.firstElementChild.cloneNode(true);
  message.classList.add(role);
  message.querySelector(".message-role").textContent = role === "user" ? "You" : "PlenerAI";
  
  // Strip asterisks (*) for clean output and text displays
  const cleanedText = text.replace(/\*/g, "");
  message.querySelector(".message-body").textContent = cleanedText;
  
  els.log.appendChild(message);
  els.log.scrollTop = els.log.scrollHeight;
  return message;
}

function startVoiceInput() {
  cancelAutoVoiceStart();
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    setVoiceStatus("unavailable");
    addMessage("agent", t("voiceUnsupported"));
    return;
  }

  if (recognition) {
    recognition.stop();
    recognition = null;
    setVoiceStatus("idle");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.lang = state.language === "ko" ? "ko-KR" : "en-US";
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  try {
    setVoiceStatus("listening");
    recognition.start();
  } catch (startError) {
    console.warn("Voice recognition failed to start:", startError.message || startError);
    recognition = null;
    setVoiceStatus("failed");
    addMessage("agent", t("voiceError"));
  }

  recognition.onresult = (event) => {
    let interimTranscript = "";
    let finalTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript = transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    if (finalTranscript) {
      els.requestInput.value = finalTranscript;
      setVoiceStatus("processing");
      recognition.onresult = null; // Prevent duplicate submissions
      setTimeout(() => {
        submitComposerForm();
      }, 550);
    } else if (interimTranscript) {
      els.requestInput.value = interimTranscript;
      setVoiceStatus("listening");
    }
  };

  recognition.onerror = (event) => {
    setVoiceStatus(event.error === "not-allowed" || event.error === "service-not-allowed" ? "unavailable" : "failed");
    const message = event.error === "not-allowed" || event.error === "service-not-allowed"
      ? t("voicePermission")
      : event.error === "no-speech"
        ? t("voiceNoSpeech")
        : t("voiceError");
    addMessage("agent", message);
  };

  recognition.onend = () => {
    recognition = null;
    if (!els.voiceButton.classList.contains("failed")) setVoiceStatus("idle");
  };
}

function cancelAutoVoiceStart() {
  if (autoVoiceTimer) {
    clearTimeout(autoVoiceTimer);
    autoVoiceTimer = null;
  }
}

function autoStartVoiceInput() {
  cancelAutoVoiceStart();
  autoVoiceTimer = window.setTimeout(() => {
    autoVoiceTimer = null;
    if (!recognition) startVoiceInput();
  }, 350);
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const cleanedText = text
    .replace(/\*/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/\[.*?\]/g, "")
    .replace(/\{.*?\}/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const utterance = new SpeechSynthesisUtterance(cleanedText);
  utterance.lang = state.language === "ko" ? "ko-KR" : "en-US";
  utterance.rate = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function speakQuestionAndListen(text) {
  if (!("speechSynthesis" in window)) {
    autoStartVoiceInput();
    return;
  }

  const cleanedText = text
    .replace(/\*/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/\[.*?\]/g, "")
    .replace(/\{.*?\}/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const utterance = new SpeechSynthesisUtterance(cleanedText);
  utterance.lang = state.language === "ko" ? "ko-KR" : "en-US";
  utterance.rate = 1;
  utterance.onend = () => autoStartVoiceInput();
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function extractDestination(request) {
  const byMatch = request.match(/(?:get to|arrive at|be at)\s+(.+?)\s+by\s+\d/i);
  if (byMatch) return tidyPlace(byMatch[1]);
  const koStationMatch = request.match(/([가-힣A-Za-z0-9]+역)(?:에|으로|로)\s*(?:도착|가야|가기|간다|갈)/);
  if (koStationMatch) return tidyPlace(koStationMatch[1]);
  const koMatch = request.match(/([가-힣A-Za-z0-9\s]+?)(?:에|으로|로)\s*(?:도착|가야|가기|간다|갈)/);
  if (koMatch) return tidyPlace(koMatch[1]);
  if (/nampo/i.test(request)) return "Nampo Station";
  if (request.includes("남포")) return "남포역";
  return "";
}

function extractTimeAfter(lower, cue) {
  const regex = new RegExp(`${cue}\\s+(\\d{1,2})(?::(\\d{2}))?\\s*(am|pm)?`, "i");
  const match = lower.match(regex);
  if (!match) return "";
  let hour = Number(match[1]);
  const minute = Number(match[2] || 0);
  const meridiem = match[3];
  if (meridiem === "pm" && hour < 12) hour += 12;
  if (meridiem === "am" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function extractKoreanArrivalTime(request) {
  const match = request.match(/(?:오전|오후)?\s*\d{1,2}(?::\d{2})?\s*시(?:까지|에)?/);
  return match ? parseKoreanTime(match[0]) : "";
}

function extractKoreanMealTime(request) {
  const match = request.match(/(?:오전|오후)?\s*\d{1,2}(?::\d{2})?\s*시(?:에)?\s*(?:점심|식사|밥|먹)/);
  if (match) return parseKoreanTime(match[0]);
  const mealIndex = request.search(/점심|식사|밥|먹/);
  if (mealIndex === -1) return "";
  const beforeMeal = request.slice(0, mealIndex);
  const matches = beforeMeal.match(/(?:오전|오후)?\s*\d{1,2}(?::\d{2})?\s*시/g);
  return matches?.length ? parseKoreanTime(matches[matches.length - 1]) : "";
}

function parseKoreanTime(text) {
  const match = text.match(/(오전|오후)?\s*(\d{1,2})(?::(\d{2}))?\s*시/);
  if (!match) return "";
  let hour = Number(match[2]);
  const minute = Number(match[3] || 0);
  if (match[1] === "오후" && hour < 12) hour += 12;
  if (match[1] === "오전" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function tidyPlace(value) {
  return value
    .replace(/[,.!?]+$/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function estimateTravel(from, to, mode) {
  const table = travelMatrix[mode] || {};
  const key = routeKey(from, to);
  const reverse = routeKey(to, from);
  return table[key] || table[reverse] || 0;
}

function routeKey(from, to) {
  if (!from || !to) return "";
  return `${normalizePlace(from)}|${normalizePlace(to)}`;
}

function normalizePlace(place) {
  const lower = place.toLowerCase();
  if (lower.includes("nampo")) return "nampo station";
  if (place.includes("남포")) return "nampo station";
  if (lower.includes("yeondon")) return "yeondon bolkatsu";
  if (place.includes("연돈")) return "yeondon bolkatsu";
  if (lower.includes("kyungsung")) return "kyungsung university";
  if (place.includes("경성")) return "kyungsung university";
  if (lower.includes("busan national")) return "busan national university";
  if (place.includes("부산대")) return "busan national university";
  if (lower.includes("home")) return "home";
  if (place.includes("집")) return "home";
  return lower.replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
}

function toMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function formatTime(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hour = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[char]));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      memory: { ...DEFAULT_STATE.memory, ...parsed.memory },
      savedPlans: Array.isArray(parsed.savedPlans) ? parsed.savedPlans : []
    };
  } catch (parseError) {
    console.warn("Failed to load saved state, resetting to defaults:", parseError.message || parseError);
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (storageError) {
    console.warn("Failed to save state to localStorage:", storageError.message || storageError);
  }
}

function updateComposerUI() {
  const banner = document.getElementById("clarificationBanner");
  const qText = document.getElementById("clarificationQuestionText");
  const helper = document.getElementById("clarificationHelperContainer");
  const buildBtn = els.buildPlanButton;
  const sampleBtn = els.sampleButton;

  if (activeClarification) {
    banner.style.display = "flex";
    qText.textContent = activeClarification.question;
    sampleBtn.style.display = "none";
    buildBtn.textContent = state.language === "ko" ? "답변하기" : "Answer";
    els.requestInput.placeholder = activeClarification.question;
    els.requestInput.rows = 2;
    els.requestInput.style.minHeight = "64px";
    els.requestInput.value = "";

    helper.innerHTML = "";
    if (activeClarification.options && activeClarification.options.length) {
      helper.style.display = "flex";
      activeClarification.options.forEach((opt) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "clarification-chip";
        const displayText = activeClarification.field === "travelMode"
          ? (t("transport")[opt] || opt)
          : opt;
        chip.textContent = displayText;
        chip.addEventListener("click", () => {
          els.requestInput.value = opt;
          submitComposerForm();
        });
        helper.appendChild(chip);
      });
    } else if (activeClarification.inputType === "time") {
      helper.style.display = "flex";
      const timeInput = document.createElement("input");
      timeInput.type = "time";
      timeInput.className = "clarification-time-picker";
      timeInput.addEventListener("change", () => {
        els.requestInput.value = timeInput.value;
      });
      helper.appendChild(timeInput);
    } else {
      helper.style.display = "none";
    }
    els.requestInput.focus();
  } else {
    banner.style.display = "none";
    helper.style.display = "none";
    sampleBtn.style.display = "inline-block";
    buildBtn.textContent = t("buildPlan");
    els.requestInput.placeholder = t("placeholder");
    els.requestInput.rows = 4;
    els.requestInput.style.minHeight = "116px";
    els.requestInput.value = "";
  }
}

function submitComposerForm() {
  els.form.dispatchEvent(new Event("submit"));
}

function parseDuration(text) {
  if (text === null || text === undefined) return 0;
  if (typeof text === "number") return Math.round(text);
  const str = String(text).trim().toLowerCase().replace(/\s+/g, "");
  
  if (/^\d+$/.test(str)) {
    return Number(str);
  }
  
  let totalMinutes = 0;
  const koHourMap = {
    "한": 1, "두": 2, "세": 3, "네": 4, "다섯": 5, "여섯": 6, "일곱": 7, "여덟": 8, "아홉": 9, "열": 10
  };
  
  // Parse numeric hours
  const numericHourMatch = str.match(/(\d+(?:\.\d+)?)(?:시간|hour|hr)/);
  if (numericHourMatch) {
    totalMinutes += parseFloat(numericHourMatch[1]) * 60;
  } else {
    // Parse Korean numeral hours
    for (const [word, val] of Object.entries(koHourMap)) {
      if (str.includes(word + "시간")) {
        totalMinutes += val * 60;
        break;
      }
    }
  }
  
  // English hours fallback
  if (str.includes("anhour") || str.includes("ahour") || str.includes("onehour")) {
    totalMinutes += 60;
  } else if (str.includes("twohours")) {
    totalMinutes += 120;
  }
  
  // Parse Minutes
  const minuteMatch = str.match(/(\d+)(?:분|min|m)/);
  if (minuteMatch) {
    totalMinutes += parseInt(minuteMatch[1], 10);
  }
  
  // Parse half (반)
  if (str.includes("시간반") || str.includes("hourandahalf") || str.includes("andahalf")) {
    if (!minuteMatch) {
      totalMinutes += 30;
    }
  }
  
  // Fallback for decimal hours or simple numbers
  if (totalMinutes === 0) {
    const fallbackMatch = str.match(/(\d+(?:\.\d+)?)/);
    if (fallbackMatch) {
      const num = parseFloat(fallbackMatch[1]);
      if (num <= 5 && (str.includes("시간") || str.includes("hour") || str.includes("hr"))) {
        return Math.round(num * 60);
      }
      return Math.round(num);
    }
  }
  
  return Math.round(totalMinutes);
}
