const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

const {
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
} = require("../lib/app-utils");

describe("parseDuration", () => {
  it("should return 0 for null/undefined", () => {
    assert.equal(parseDuration(null), 0);
    assert.equal(parseDuration(undefined), 0);
  });

  it("should round numbers", () => {
    assert.equal(parseDuration(30), 30);
    assert.equal(parseDuration(30.7), 31);
  });

  it("should parse plain numeric strings", () => {
    assert.equal(parseDuration("45"), 45);
    assert.equal(parseDuration("120"), 120);
  });

  it("should parse Korean hour notation", () => {
    assert.equal(parseDuration("한시간"), 60);
    assert.equal(parseDuration("두시간"), 120);
    assert.equal(parseDuration("열시간"), 600);
  });

  it("should parse Korean half-hour notation", () => {
    assert.equal(parseDuration("한시간반"), 90);
  });

  it("should parse numeric hours (시간)", () => {
    assert.equal(parseDuration("2시간"), 120);
    assert.equal(parseDuration("1.5시간"), 90);
  });

  it("should parse minutes with 분", () => {
    assert.equal(parseDuration("30분"), 30);
    assert.equal(parseDuration("15분"), 15);
  });

  it("should parse combined hours and minutes", () => {
    assert.equal(parseDuration("1시간30분"), 90);
    assert.equal(parseDuration("2시간15분"), 135);
  });

  it("should parse English hour formats", () => {
    assert.equal(parseDuration("1hour"), 60);
    assert.equal(parseDuration("2hr"), 120);
    assert.equal(parseDuration("an hour"), 60);
  });

  it("should parse English minute formats", () => {
    assert.equal(parseDuration("30min"), 30);
    assert.equal(parseDuration("45m"), 45);
  });

  it("should parse hour and a half", () => {
    assert.equal(parseDuration("an hour and a half"), 90);
    assert.equal(parseDuration("two hours"), 120);
  });

  it("should return 0 for empty string", () => {
    assert.equal(parseDuration(""), 0);
  });
});

describe("parseKoreanTime", () => {
  it("should parse 오후 3시 as 15:00", () => {
    assert.equal(parseKoreanTime("오후 3시"), "15:00");
  });

  it("should parse 오전 9시 as 09:00", () => {
    assert.equal(parseKoreanTime("오전 9시"), "09:00");
  });

  it("should parse 12시 without meridiem", () => {
    assert.equal(parseKoreanTime("12시"), "12:00");
  });

  it("should parse 오후 12시 as 12:00 (noon)", () => {
    assert.equal(parseKoreanTime("오후 12시"), "12:00");
  });

  it("should parse 오전 12시 as 00:00 (midnight)", () => {
    assert.equal(parseKoreanTime("오전 12시"), "00:00");
  });

  it("should parse time with minutes (오후 2:30시)", () => {
    assert.equal(parseKoreanTime("오후 2:30시"), "14:30");
  });

  it("should return empty string for no match", () => {
    assert.equal(parseKoreanTime("no time here"), "");
  });
});

describe("extractTimeAfter", () => {
  it("should extract time after 'by'", () => {
    assert.equal(extractTimeAfter("get there by 3 pm", "by"), "15:00");
  });

  it("should extract time with minutes", () => {
    assert.equal(extractTimeAfter("arrive by 2:30 pm", "by"), "14:30");
  });

  it("should handle am times", () => {
    assert.equal(extractTimeAfter("wake up at 7 am", "at"), "07:00");
  });

  it("should handle 12 am as midnight", () => {
    assert.equal(extractTimeAfter("at 12 am", "at"), "00:00");
  });

  it("should handle 12 pm as noon", () => {
    assert.equal(extractTimeAfter("eat at 12 pm", "at"), "12:00");
  });

  it("should handle no meridiem (24h style)", () => {
    assert.equal(extractTimeAfter("by 15:00", "by"), "15:00");
  });

  it("should return empty when no match", () => {
    assert.equal(extractTimeAfter("no time info", "by"), "");
  });
});

describe("extractDestination", () => {
  it("should extract from 'get to X by' pattern", () => {
    assert.equal(extractDestination("I need to get to Nampo Station by 3 PM"), "Nampo Station");
  });

  it("should detect Nampo from keyword", () => {
    assert.equal(extractDestination("going to nampo area"), "Nampo Station");
  });

  it("should detect 남포 in Korean text", () => {
    assert.equal(extractDestination("남포역에 가야 해"), "남포역");
  });

  it("should extract Korean station pattern", () => {
    assert.equal(extractDestination("남포역에 도착해야 해"), "남포역");
  });

  it("should return empty for unrecognizable input", () => {
    assert.equal(extractDestination("hello world"), "");
  });

  it("should handle 'arrive at' pattern", () => {
    assert.equal(extractDestination("I must arrive at Central Park by 5"), "Central Park");
  });
});

describe("extractKoreanArrivalTime", () => {
  it("should extract 오후 3시까지", () => {
    assert.equal(extractKoreanArrivalTime("오후 3시까지 남포역에 도착해야 해"), "15:00");
  });

  it("should extract just 3시", () => {
    assert.equal(extractKoreanArrivalTime("3시까지 도착"), "03:00");
  });

  it("should return empty for no time", () => {
    assert.equal(extractKoreanArrivalTime("도착해야 해"), "");
  });
});

describe("extractKoreanMealTime", () => {
  it("should extract meal time from 12시에 점심", () => {
    assert.equal(extractKoreanMealTime("12시에 점심을 먹고"), "12:00");
  });

  it("should extract 오후 1시 before 식사", () => {
    assert.equal(extractKoreanMealTime("오후 1시에 식사"), "13:00");
  });

  it("should return empty when no meal keyword", () => {
    assert.equal(extractKoreanMealTime("오후 3시까지 도착"), "");
  });
});

describe("tidyPlace", () => {
  it("should capitalize words", () => {
    assert.equal(tidyPlace("nampo station"), "Nampo Station");
  });

  it("should trim and collapse whitespace", () => {
    assert.equal(tidyPlace("  central   park  "), "Central Park");
  });

  it("should remove trailing punctuation", () => {
    assert.equal(tidyPlace("station,"), "Station");
    assert.equal(tidyPlace("park!"), "Park");
  });
});

describe("normalizePlace", () => {
  it("should normalize Nampo variants", () => {
    assert.equal(normalizePlace("Nampo Station"), "nampo station");
    assert.equal(normalizePlace("남포역"), "nampo station");
  });

  it("should normalize Yeondon variants", () => {
    assert.equal(normalizePlace("Yeondon Bolkatsu"), "yeondon bolkatsu");
    assert.equal(normalizePlace("연돈볼카츠"), "yeondon bolkatsu");
  });

  it("should normalize Kyungsung variants", () => {
    assert.equal(normalizePlace("Kyungsung University"), "kyungsung university");
    assert.equal(normalizePlace("경성대"), "kyungsung university");
  });

  it("should normalize Busan National University", () => {
    assert.equal(normalizePlace("Busan National University"), "busan national university");
    assert.equal(normalizePlace("부산대"), "busan national university");
  });

  it("should normalize home", () => {
    assert.equal(normalizePlace("Home"), "home");
    assert.equal(normalizePlace("집"), "home");
  });

  it("should strip non-alphanumeric for unknown places", () => {
    assert.equal(normalizePlace("Some-Place!"), "someplace");
  });
});

describe("routeKey", () => {
  it("should create normalized key", () => {
    assert.equal(routeKey("Home", "Nampo Station"), "home|nampo station");
  });

  it("should return empty for missing from or to", () => {
    assert.equal(routeKey("", "Nampo"), "");
    assert.equal(routeKey("Home", ""), "");
  });
});

describe("estimateTravel", () => {
  it("should find known transit route", () => {
    assert.equal(estimateTravel("Home", "Nampo Station", "transit"), 45);
  });

  it("should find reverse route", () => {
    assert.equal(estimateTravel("Nampo Station", "Home", "transit"), 45);
  });

  it("should return 0 for unknown route", () => {
    assert.equal(estimateTravel("Unknown Place", "Nowhere", "transit"), 0);
  });

  it("should work with different modes", () => {
    assert.equal(estimateTravel("Kyungsung University", "Nampo Station", "walk"), 88);
    assert.equal(estimateTravel("Kyungsung University", "Nampo Station", "car"), 24);
  });

  it("should return 0 for unknown mode", () => {
    assert.equal(estimateTravel("Home", "Nampo Station", "bike"), 0);
  });
});

describe("toMinutes", () => {
  it("should convert HH:MM to minutes", () => {
    assert.equal(toMinutes("00:00"), 0);
    assert.equal(toMinutes("01:00"), 60);
    assert.equal(toMinutes("12:30"), 750);
    assert.equal(toMinutes("23:59"), 1439);
  });

  it("should handle 15:00", () => {
    assert.equal(toMinutes("15:00"), 900);
  });
});

describe("toISODate", () => {
  it("should format date as YYYY-MM-DD", () => {
    assert.equal(toISODate(new Date(2025, 0, 5)), "2025-01-05");
    assert.equal(toISODate(new Date(2025, 11, 25)), "2025-12-25");
  });

  it("should pad single-digit months and days", () => {
    assert.equal(toISODate(new Date(2025, 2, 3)), "2025-03-03");
  });
});

describe("escapeHTML", () => {
  it("should escape ampersand", () => {
    assert.equal(escapeHTML("a & b"), "a &amp; b");
  });

  it("should escape angle brackets", () => {
    assert.equal(escapeHTML("<div>"), "&lt;div&gt;");
  });

  it("should escape quotes", () => {
    assert.equal(escapeHTML('"hello"'), "&quot;hello&quot;");
    assert.equal(escapeHTML("it's"), "it&#039;s");
  });

  it("should handle combined escaping", () => {
    assert.equal(escapeHTML('<a href="x">&</a>'), '&lt;a href=&quot;x&quot;&gt;&amp;&lt;/a&gt;');
  });

  it("should convert non-string to string", () => {
    assert.equal(escapeHTML(123), "123");
    assert.equal(escapeHTML(null), "null");
  });
});

describe("isValidPlan", () => {
  it("should return false for null/undefined", () => {
    assert.equal(isValidPlan(null), false);
    assert.equal(isValidPlan(undefined), false);
  });

  it("should return false for empty events", () => {
    assert.equal(isValidPlan({ events: [] }), false);
  });

  it("should return false for non-array events", () => {
    assert.equal(isValidPlan({ events: "not array" }), false);
  });

  it("should validate a correct plan", () => {
    const plan = {
      events: [
        { start: 0, end: 60, title: "Prep", detail: "Get ready" },
        { start: 60, end: 120, title: "Travel", detail: "Go there" }
      ]
    };
    assert.equal(isValidPlan(plan), true);
  });

  it("should reject event where start > end", () => {
    const plan = {
      events: [
        { start: 120, end: 60, title: "Bad", detail: "Reversed" }
      ]
    };
    assert.equal(isValidPlan(plan), false);
  });

  it("should reject non-chronological events", () => {
    const plan = {
      events: [
        { start: 200, end: 300, title: "Second", detail: "detail" },
        { start: 100, end: 150, title: "First", detail: "detail" }
      ]
    };
    assert.equal(isValidPlan(plan), false);
  });

  it("should reject events exceeding 1439", () => {
    const plan = {
      events: [
        { start: 0, end: 1440, title: "Full day", detail: "detail" }
      ]
    };
    assert.equal(isValidPlan(plan), false);
  });

  it("should reject events missing title or detail", () => {
    assert.equal(isValidPlan({ events: [{ start: 0, end: 60, title: "", detail: "x" }] }), false);
    assert.equal(isValidPlan({ events: [{ start: 0, end: 60, title: "x", detail: "" }] }), false);
  });
});

describe("getMissingDetails", () => {
  it("should report all missing fields for empty draft", () => {
    const draft = {
      destination: "",
      arrivalTime: "",
      currentLocation: "",
      travelMode: "",
      needsShower: false,
      showerDuration: 0,
      mealArea: "",
      mealPlace: "",
      customTravelMinutes: ""
    };
    const missing = getMissingDetails(draft);
    assert.ok(missing.includes("destination"));
    assert.ok(missing.includes("arrivalTime"));
    assert.ok(missing.includes("currentLocation"));
    assert.ok(missing.includes("travelMode"));
  });

  it("should not report showerDuration when needsShower is false", () => {
    const draft = {
      destination: "Nampo Station",
      arrivalTime: "15:00",
      currentLocation: "Home",
      travelMode: "transit",
      needsShower: false,
      showerDuration: 0,
      mealArea: "",
      mealPlace: "",
      customTravelMinutes: ""
    };
    const missing = getMissingDetails(draft);
    assert.ok(!missing.includes("showerDuration"));
  });

  it("should report showerDuration when needsShower is true but duration is 0", () => {
    const draft = {
      destination: "Nampo Station",
      arrivalTime: "15:00",
      currentLocation: "Home",
      travelMode: "transit",
      needsShower: true,
      showerDuration: 0,
      mealArea: "",
      mealPlace: "",
      customTravelMinutes: ""
    };
    const missing = getMissingDetails(draft);
    assert.ok(missing.includes("showerDuration"));
  });

  it("should not report customTravelMinutes for known routes", () => {
    const draft = {
      destination: "Nampo Station",
      arrivalTime: "15:00",
      currentLocation: "Home",
      travelMode: "transit",
      needsShower: false,
      showerDuration: 0,
      mealArea: "",
      mealPlace: "",
      customTravelMinutes: ""
    };
    const missing = getMissingDetails(draft);
    assert.ok(!missing.includes("customTravelMinutes"));
  });

  it("should report customTravelMinutes for unknown routes", () => {
    const draft = {
      destination: "Nampo Station",
      arrivalTime: "15:00",
      currentLocation: "Unknown Place",
      travelMode: "transit",
      needsShower: false,
      showerDuration: 0,
      mealArea: "",
      mealPlace: "",
      customTravelMinutes: ""
    };
    const missing = getMissingDetails(draft);
    assert.ok(missing.includes("customTravelMinutes"));
  });
});

describe("buildPlan", () => {
  it("should build a simple plan without meal", () => {
    const draft = {
      originalRequest: "Get to Nampo Station by 3pm",
      date: "2025-06-01",
      currentLocation: "Home",
      destination: "Nampo Station",
      arrivalTime: "15:00",
      mealTime: "",
      mealPlace: "",
      mealArea: "",
      needsShower: false,
      showerDuration: 0,
      travelMode: "transit",
      bufferMinutes: 10,
      customTravelMinutes: ""
    };
    const plan = buildPlan(draft, "en", { transit: "Transit", walk: "Walk", car: "Car" });
    assert.ok(plan.events.length >= 2);
    assert.equal(plan.title, "Plan for Nampo Station");
    assert.equal(plan.date, "2025-06-01");
    assert.equal(plan.warning, "");

    const arrival = plan.events[plan.events.length - 1];
    assert.equal(arrival.start, 900);
    assert.equal(arrival.title, "Arrive at Nampo Station");
  });

  it("should include preparation block when shower is needed", () => {
    const draft = {
      originalRequest: "Get ready and go",
      date: "2025-06-01",
      currentLocation: "Home",
      destination: "Nampo Station",
      arrivalTime: "15:00",
      mealTime: "",
      mealPlace: "",
      mealArea: "",
      needsShower: true,
      showerDuration: 30,
      travelMode: "transit",
      bufferMinutes: 10,
      customTravelMinutes: ""
    };
    const plan = buildPlan(draft, "en", { transit: "Transit" });
    const prepEvent = plan.events.find((e) => e.title.includes("Prepare"));
    assert.ok(prepEvent);
    assert.equal(prepEvent.end - prepEvent.start, 30);
  });

  it("should build plan with meal stop", () => {
    const draft = {
      originalRequest: "Lunch then Nampo",
      date: "2025-06-01",
      currentLocation: "Home",
      destination: "Nampo Station",
      arrivalTime: "15:00",
      mealTime: "12:00",
      mealPlace: "Yeondon Bolkatsu",
      mealArea: "Kyungsung University",
      needsShower: true,
      showerDuration: 30,
      travelMode: "transit",
      bufferMinutes: 10,
      customTravelMinutes: ""
    };
    const plan = buildPlan(draft, "en", { transit: "Transit" });
    const lunchEvent = plan.events.find((e) => e.title.includes("Lunch"));
    assert.ok(lunchEvent);
    assert.equal(lunchEvent.start, 720);
    assert.equal(lunchEvent.end, 765);
  });

  it("should produce warning when events start before midnight", () => {
    const draft = {
      originalRequest: "Early arrival",
      date: "2025-06-01",
      currentLocation: "Home",
      destination: "Nampo Station",
      arrivalTime: "00:30",
      mealTime: "",
      mealPlace: "",
      mealArea: "",
      needsShower: true,
      showerDuration: 60,
      travelMode: "transit",
      bufferMinutes: 10,
      customTravelMinutes: ""
    };
    const plan = buildPlan(draft, "en", { transit: "Transit" });
    assert.ok(plan.warning.length > 0);
  });

  it("should produce Korean labels when language is ko", () => {
    const draft = {
      originalRequest: "남포역 가자",
      date: "2025-06-01",
      currentLocation: "집",
      destination: "남포역",
      arrivalTime: "15:00",
      mealTime: "",
      mealPlace: "",
      mealArea: "",
      needsShower: false,
      showerDuration: 0,
      travelMode: "transit",
      bufferMinutes: 10,
      customTravelMinutes: ""
    };
    const plan = buildPlan(draft, "ko", { transit: "대중교통" });
    assert.ok(plan.title.includes("계획"));
    const arrival = plan.events[plan.events.length - 1];
    assert.ok(arrival.title.includes("도착"));
  });
});
