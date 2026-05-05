import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");

const requiredText = [
  "MoveHome Service",
  "Квартирный переезд без стресса и лишних хлопот",
  "Что входит в услуги",
  "Тарифы",
  "Преимущества",
  "Как проходит переезд",
  "География работы",
  "Дополнительные услуги",
  "Рассчитать стоимость",
  "Отзывы",
  "Вопросы и ответы",
  "Контакты",
  "Демонстрационный проект для портфолио",
];

for (const text of requiredText) {
  assert.match(html, new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}

const requiredFields = [
  "name",
  "phone",
  "from",
  "to",
  "date",
  "rooms",
  "elevator",
  "movers",
  "comment",
];

for (const fieldName of requiredFields) {
  assert.match(html, new RegExp(`name="${fieldName}"`));
}

console.log("Site structure smoke test passed.");
