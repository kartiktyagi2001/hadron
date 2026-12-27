import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { CELL, bmsBoards, boardImage, boardPhotos, boards } from "./boards.ts";
import { type FilterName, filterBoards, filterOptions, readFilters } from "./filterBoards.ts";

const none = { voltage: "", current: "", chemistry: "" };
const slugs = (filters: Partial<typeof none>) =>
  filterBoards(boards, { ...none, ...filters }).map((board) => board.slug);

test("addresses are unique and unchanged from the original site", () => {
  assert.deepEqual(boards.map((b) => b.slug).sort(), [
    "bms-12v-20a",
    "bms-36v-40a",
    "bms-48v-50a",
    "bms-51v-100a",
    "bms-60v-100a",
    "bms-60v-50a",
    "dev-board",
  ]);
});

test("every product has its card image and photos", () => {
  for (const board of boards) {
    assert.ok(board.photos > 0);
    for (const file of [boardImage(board.slug, "sm"), ...boardPhotos(board)])
      assert.ok(existsSync(new URL(`../../public${file}`, import.meta.url)), file);
  }
});

test("the voltage and current in each title match its rating", () => {
  for (const { title, rating } of bmsBoards)
    assert.ok(title.startsWith(`${rating.voltage}V ${rating.current}A `), title);
});

test("the cell count is the closest fit for the rated voltage", () => {
  for (const { title, rating } of bmsBoards) {
    const expected = Math.round(rating.voltage / CELL[rating.chemistry].nominal);
    assert.ok(rating.cells.includes(expected), `${title} should have ${expected} cells`);
  }
});

test("no filters shows everything, including the development board", () => {
  assert.equal(slugs({}).length, boards.length);
});

test("filters narrow the list and combine", () => {
  assert.deepEqual(slugs({ voltage: "60" }), ["bms-60v-50a", "bms-60v-100a"]);
  assert.deepEqual(slugs({ voltage: "60", current: "100" }), ["bms-60v-100a"]);
  assert.deepEqual(slugs({ chemistry: "LiFePO4" }), ["bms-51v-100a"]);
  assert.deepEqual(slugs({ voltage: "12", current: "100" }), []);
});

test("current means at least this much", () => {
  assert.deepEqual(slugs({ current: "50" }), [
    "bms-48v-50a",
    "bms-51v-100a",
    "bms-60v-50a",
    "bms-60v-100a",
  ]);
});

test("every option on its own finds at least one board", () => {
  for (const name of Object.keys(filterOptions) as FilterName[])
    for (const value of filterOptions[name]) assert.ok(slugs({ [name]: value }).length, value);
});

test("unknown values in the address bar are ignored", () => {
  const filters = readFilters(new URLSearchParams("voltage=999&current=50&chemistry=lead"));
  assert.deepEqual(filters, { ...none, current: "50" });
});
