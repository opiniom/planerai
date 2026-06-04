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

  const numericHourMatch = str.match(/(\d+(?:\.\d+)?)(?:시간|hour|hr)/);
  if (numericHourMatch) {
    totalMinutes += parseFloat(numericHourMatch[1]) * 60;
  } else {
    for (const [word, val] of Object.entries(koHourMap)) {
      if (str.includes(word + "시간")) {
        totalMinutes += val * 60;
        break;
      }
    }
  }

  if (str.includes("anhour") || str.includes("ahour") || str.includes("onehour")) {
    totalMinutes += 60;
  } else if (str.includes("twohours")) {
    totalMinutes += 120;
  }

  const minuteMatch = str.match(/(\d+)(?:분|min|m)/);
  if (minuteMatch) {
    totalMinutes += parseInt(minuteMatch[1], 10);
  }

  if (str.includes("시간반") || str.includes("hourandahalf") || str.includes("andahalf")) {
    if (!minuteMatch) {
      totalMinutes += 30;
    }
  }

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

function parseKoreanTime(text) {
  const match = text.match(/(오전|오후)?\s*(\d{1,2})(?::(\d{2}))?\s*시/);
  if (!match) return "";
  let hour = Number(match[2]);
  const minute = Number(match[3] || 0);
  if (match[1] === "오후" && hour < 12) hour += 12;
  if (match[1] === "오전" && hour === 12) hour = 0;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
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

function tidyPlace(value) {
  return value
    .replace(/[,.!?]+$/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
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

function routeKey(from, to) {
  if (!from || !to) return "";
  return `${normalizePlace(from)}|${normalizePlace(to)}`;
}

function estimateTravel(from, to, mode) {
  const table = travelMatrix[mode] || {};
  const key = routeKey(from, to);
  const reverse = routeKey(to, from);
  return table[key] || table[reverse] || 0;
}

function toMinutes(time) {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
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

function buildPlan(draft, language, transportLabels) {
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
  const ko = language === "ko";
  const modeLabel = (transportLabels && transportLabels[draft.travelMode]) || draft.travelMode;

  if (draft.mealPlace && mealAnchor !== null) {
    const leaveForMeal = mealAnchor - firstLeg - buffer;
    const prepStart = leaveForMeal - prepDuration;
    if (prepDuration) {
      events.push({
        start: prepStart,
        end: leaveForMeal,
        title: ko ? "샤워 및 출발 준비" : "Shower and get ready",
        detail: ko ? `${draft.currentLocation}에서 출발하기 전 ${prepDuration}분 준비합니다.` : `${prepDuration} minutes before leaving from ${draft.currentLocation}.`
      });
    }
    events.push({
      start: leaveForMeal,
      end: mealAnchor,
      title: ko ? `${draft.mealPlace}로 이동` : `Travel to ${draft.mealPlace}`,
      detail: ko ? `${modeLabel} 기준 ${firstLeg}분 이동, 여유 ${buffer}분 포함.` : `${firstLeg} minutes by ${draft.travelMode}, with ${buffer} minutes of buffer.`
    });
    events.push({
      start: mealAnchor,
      end: mealAnchor + lunchDuration,
      title: ko ? `${draft.mealPlace}에서 점심` : `Lunch at ${draft.mealPlace}`,
      detail: ko ? `${draft.mealArea || "요청한 지역"} 근처의 고정 식사 시간입니다.` : `Fixed meal time near ${draft.mealArea || "the requested area"}.`
    });
    const latestLeave = arrivalAnchor - secondLeg - buffer;
    const mealEnd = mealAnchor + lunchDuration;
    events.push({
      start: Math.max(mealEnd, latestLeave),
      end: arrivalAnchor,
      title: ko ? `${draft.destination}로 이동` : `Travel to ${draft.destination}`,
      detail: ko ? `${modeLabel} 기준 ${secondLeg}분 이동.` : `${secondLeg} minutes by ${draft.travelMode}.`
    });
  } else {
    const leave = arrivalAnchor - firstLeg - buffer;
    const prepStart = leave - prepDuration;
    if (prepDuration) {
      events.push({
        start: prepStart,
        end: leave,
        title: ko ? "출발 전 준비" : "Prepare before departure",
        detail: ko ? `준비 시간 ${prepDuration}분을 확보했습니다.` : `${prepDuration} minutes reserved for getting ready.`
      });
    }
    events.push({
      start: leave,
      end: arrivalAnchor,
      title: ko ? `${draft.destination}로 이동` : `Travel to ${draft.destination}`,
      detail: ko ? `${modeLabel} 기준 ${firstLeg}분 이동, 여유 ${buffer}분 포함.` : `${firstLeg} minutes by ${draft.travelMode}, with ${buffer} minutes of buffer.`
    });
  }

  events.push({
    start: arrivalAnchor,
    end: arrivalAnchor,
    title: ko ? `${draft.destination} 도착` : `Arrive at ${draft.destination}`,
    detail: ko ? "고정 마감 시간입니다." : "Fixed deadline anchor."
  });

  events.sort((a, b) => a.start - b.start);

  const warning = events.some((event) => event.start < 0)
    ? ko ? "일부 일정이 자정 전부터 시작됩니다. 날짜를 조정하거나 일정을 줄이세요." : "Some steps begin before midnight. Adjust the date or reduce commitments."
    : "";

  return {
    title: draft.destination ? (ko ? `${draft.destination} 계획` : `Plan for ${draft.destination}`) : (ko ? "제목 없는 계획" : "Untitled plan"),
    date: draft.date,
    request: draft.originalRequest,
    assumptions: [
      ko ? `이동 수단: ${modeLabel}` : `${draft.travelMode} travel mode`,
      ko ? `여유 시간 ${buffer}분` : `${buffer} minute buffer`,
      draft.needsShower ? (ko ? `준비 시간 ${prepDuration}분` : `${prepDuration} minute preparation block`) : (ko ? "요청된 준비 시간 없음" : "No preparation block requested")
    ],
    warning,
    events
  };
}

module.exports = {
  travelMatrix,
  parseDuration,
  parseKoreanTime,
  extractTimeAfter,
  extractDestination,
  extractKoreanArrivalTime,
  extractKoreanMealTime,
  tidyPlace,
  normalizePlace,
  routeKey,
  estimateTravel,
  toMinutes,
  toISODate,
  escapeHTML,
  isValidPlan,
  getMissingDetails,
  buildPlan
};
