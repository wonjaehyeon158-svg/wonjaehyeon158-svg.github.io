// 삶의 비서실 — 오늘의 브리핑 위젯 (미니멀 블랙)
// Scriptable(무료 앱)에 붙여넣는 스크립트야.
// 데이터는 매일 아침 갱신되는 briefing.json에서 가져와.
// 작은 위젯: 날짜·기온·오늘 일정·다음 마감
// 중간 위젯: 날짜·기온·오늘 일정 크게·시간+비 확률·다음 마감
// 위젯을 누르면 삶의 비서실 앱이 열려.

const FEED = "https://wonjaehyeon158-svg.github.io/oneul-yeongu-peulraen/briefing.json";
const APP_URL = "https://wonjaehyeon158-svg.github.io/oneul-yeongu-peulraen/";

const data = await new Request(FEED).loadJSON();

const BG = new Color("#111111");
const WHITE = Color.white();
const GRAY = new Color("#9CA3AF");
const LIGHT_GRAY = new Color("#D1D5DB");

const schedule = (data.schedule && data.schedule.length > 0)
  ? data.schedule[0]
  : { time: "", title: "오늘 일정 없어" };
const deadline = data.next_deadline || null;
const weather = data.weather || {};
const temp = (weather.temp_now != null) ? weather.temp_now + "°" : "";
const rain = (weather.rain_probability != null) ? "비 " + weather.rain_probability + "%" : "";
const dateLabel = data.date_label_en || data.date_label_ko || "";

const widget = new ListWidget();
widget.backgroundColor = BG;
widget.url = APP_URL;

const family = (typeof config !== "undefined" && config.widgetFamily) ? config.widgetFamily : "medium";

if (family === "small") {
  widget.setPadding(14, 16, 14, 16);
  const d = widget.addText(dateLabel);
  d.font = Font.boldSystemFont(11);
  d.textColor = GRAY;
  widget.addSpacer(6);
  const t = widget.addText(temp);
  t.font = Font.boldSystemFont(34);
  t.textColor = WHITE;
  widget.addSpacer(4);
  const s = widget.addText(schedule.title);
  s.font = Font.boldSystemFont(14);
  s.textColor = WHITE;
  s.lineLimit = 1;
  s.minimumScaleFactor = 0.7;
  widget.addSpacer(4);
  if (deadline) {
    const n = widget.addText(deadline.title + " D-" + deadline.d_day);
    n.font = Font.systemFont(11);
    n.textColor = GRAY;
    n.lineLimit = 1;
  }
} else {
  widget.setPadding(14, 16, 14, 16);
  const top = widget.addStack();
  top.layoutHorizontally();
  const d = top.addText(dateLabel);
  d.font = Font.boldSystemFont(11);
  d.textColor = GRAY;
  top.addSpacer();
  const t = top.addText(temp);
  t.font = Font.boldSystemFont(13);
  t.textColor = WHITE;
  widget.addSpacer(8);
  const s = widget.addText(schedule.title);
  s.font = Font.boldSystemFont(26);
  s.textColor = WHITE;
  s.lineLimit = 1;
  s.minimumScaleFactor = 0.7;
  widget.addSpacer(4);
  const parts = [];
  if (schedule.time) parts.push(schedule.time);
  if (rain) parts.push(rain);
  if (weather.condition) parts.push(weather.condition);
  const sub = widget.addText(parts.join(" · "));
  sub.font = Font.systemFont(12);
  sub.textColor = LIGHT_GRAY;
  sub.lineLimit = 1;
  widget.addSpacer(6);
  if (data.one_liner) {
    const one = widget.addText(data.one_liner);
    one.font = Font.systemFont(12);
    one.textColor = LIGHT_GRAY;
    one.lineLimit = 2;
    one.minimumScaleFactor = 0.8;
    widget.addSpacer(6);
  }
  if (deadline) {
    const n = widget.addText("NEXT · " + deadline.title + " D-" + deadline.d_day);
    n.font = Font.systemFont(11);
    n.textColor = GRAY;
    n.lineLimit = 1;
  }
}

Script.setWidget(widget);
Script.complete();
