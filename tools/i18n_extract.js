/*
   i18n_extract.js - prints every piece of English text the site shows, as
   JSON rows of { key, section, en }.

   tools/build_translations.py runs this to keep the English column of
   data/translations.xlsx in step with the site. it reads two places:
     - the page text in assets/js/i18n.js
     - the sensor, measurement, setting and survey text that build.py
       writes into the config blocks at the top of assets/js/main.js

   the keys here are the ones i18n.js looks translations up by, so the two
   files must agree on the data.* key shapes.

   when two sensors share a measurement or setting but describe it
   differently, the first description gets the plain key and each different
   one gets the same key plus "@<sensor id>".
*/

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");

function loadEnglish() {
  const ctx = { self: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/i18n.js"), "utf8"), ctx);
  return ctx.self.NodeFlowI18n.english;
}

function loadConfigBlocks() {
  const src = fs.readFileSync(path.join(ROOT, "assets/js/main.js"), "utf8");
  const end = src.indexOf("const TEMPLATES");
  if (end < 0) throw new Error("could not find the TEMPLATES block in main.js");
  const ctx = {};
  vm.runInNewContext(
    src.slice(0, end) +
      "\nthis.out = { SENSOR_TYPES, PORT_TIPS, VIZ_OPTIONS, SURVEY_QUESTIONS };",
    ctx,
  );
  return ctx.out;
}

const SECTIONS = {
  page: "Page",
  logo: "Page",
  lang: "Page",
  info: "Summary & instructions",
  form: "Form",
  tip: "Tooltips",
  saved: "Saved setups",
  dialog: "Download dialog",
  result: "Results",
  msg: "Messages",
  foot: "Footer",
  bar: "Status bars",
  terms: "Terms page",
  privacy: "Privacy page",
  next: "Thank-you page",
  nf404: "Not-found page",
};

function main() {
  const rows = [];
  const seen = new Map();

  function add(key, section, text, sensor) {
    if (text === undefined || text === null || !String(text).trim()) return;
    text = String(text);
    if (seen.has(key)) {
      if (seen.get(key) === text) return;
      const variant = `${key}@${sensor}`;
      if (seen.has(variant)) return;
      key = variant;
    }
    seen.set(key, text);
    rows.push({ key, section, en: text });
  }

  const en = loadEnglish();
  for (const [key, text] of Object.entries(en)) {
    add(key, SECTIONS[key.split(".")[0]] || "Page", text);
  }

  const b = loadConfigBlocks();
  for (const [id, s] of Object.entries(b.SENSOR_TYPES)) {
    add(`data.sensor.${id}.name`, "Sensor list", s.label);
  }
  for (const [id, s] of Object.entries(b.SENSOR_TYPES)) {
    for (const o of s.outputs) {
      const v = o.value.trim();
      add(`data.output.${v}.name`, "Measurements", o.display || o.value, id);
      add(`data.output.${v}.tip`, "Measurements", o.tip, id);
    }
  }
  for (const v of b.VIZ_OPTIONS) {
    add(`data.viz.${v.value}.name`, "Visualizations", v.label);
    add(`data.viz.${v.value}.tip`, "Visualizations", v.tip);
  }
  for (const [id, s] of Object.entries(b.SENSOR_TYPES)) {
    for (const p of s.params || []) {
      add(`data.param.${p.name}.name`, "Settings", p.display || p.name, id);
      add(`data.param.${p.name}.tip`, "Settings", p.label, id);
      String(p.choices || "")
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean)
        .forEach((c) => add(`data.param.${p.name}.choice.${c}`, "Settings", c, id));
    }
  }
  for (const q of b.SURVEY_QUESTIONS) {
    add(`data.survey.${q.key}.name`, "Download form", q.label);
    add(`data.survey.${q.key}.placeholder`, "Download form", q.placeholder);
  }
  for (const [port, tip] of Object.entries(b.PORT_TIPS)) {
    add(`data.port.${port}.tip`, "Ports", tip);
  }

  process.stdout.write(JSON.stringify(rows, null, 1));
}

main();
