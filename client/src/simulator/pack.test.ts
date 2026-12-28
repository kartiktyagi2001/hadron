import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CELL_COUNT,
  CURRENT_LIMIT,
  MAX_LOAD,
  SHORT_CURRENT,
  STEP,
  SURGE_TIME,
  TRACE_LENGTH,
  cellVoltages,
  createPack,
  current,
  isSettled,
  reducer,
  spread,
  status,
  type Action,
  type Pack,
} from "./pack.ts";

const run = (pack: Pack, ...actions: Action[]) => actions.reduce(reducer, pack);
const wait = (pack: Pack, seconds: number) =>
  run(pack, ...Array<Action>(Math.round(seconds / STEP)).fill({ type: "tick" }));

test("starts level, within limits and at rest", () => {
  const pack = createPack();
  assert.equal(pack.offsets.length, CELL_COUNT);
  assert.equal(status(pack), "normal");
  assert.ok(isSettled(pack));
});

test("holds the limit forever, but not one step above it", () => {
  const atLimit = wait(run(createPack(), { type: "load", amps: CURRENT_LIMIT }), 60);
  assert.equal(atLimit.fault, null);
  const above = wait(run(createPack(), { type: "load", amps: CURRENT_LIMIT + 5 }), 60);
  assert.equal(above.fault, "overload");
});

test("allows a surge shorter than the delay", () => {
  let pack = run(createPack(), { type: "load", amps: 80 });
  pack = wait(pack, SURGE_TIME - 0.2);
  assert.equal(status(pack), "over-limit");
  pack = wait(run(pack, { type: "load", amps: 20 }), 5);
  assert.equal(pack.fault, null);
  assert.equal(pack.overLimitFor, 0);
});

test("overload cuts the current", () => {
  const pack = wait(run(createPack(), { type: "load", amps: 80 }), SURGE_TIME + 0.1);
  assert.equal(status(pack), "overload");
  assert.equal(current(pack), 0);
});

test("reconnecting while still overloaded trips again", () => {
  let pack = wait(run(createPack(), { type: "load", amps: 80 }), 3);
  pack = run(pack, { type: "reconnect" });
  assert.equal(status(pack), "over-limit");
  assert.equal(wait(pack, 3).fault, "overload");
});

test("short circuit cuts off at once, shows its peak, and reconnects", () => {
  let pack = run(createPack(), { type: "short" });
  assert.equal(status(pack), "short");
  assert.equal(current(pack), 0);
  assert.equal(pack.trace.at(-1), SHORT_CURRENT);
  assert.equal(run(pack, { type: "short" }), pack);
  pack = run(pack, { type: "reconnect" });
  assert.equal(status(pack), "normal");
  assert.equal(current(pack), 20);
});

test("balancing levels every cell and then stops", () => {
  let pack = run(createPack(), { type: "unbalance" });
  assert.equal(status(pack), "balancing");
  const before = spread(pack);
  pack = wait(pack, 2);
  assert.ok(spread(pack) < before && spread(pack) > 0);
  pack = wait(pack, 8);
  assert.equal(spread(pack), 0);
  assert.equal(status(pack), "normal");
});

test("cells sag under load and recover when cut off", () => {
  const [rest] = cellVoltages(createPack(0));
  const [loaded] = cellVoltages(createPack(50));
  assert.ok(loaded < rest);
  assert.equal(cellVoltages(run(createPack(50), { type: "short" }))[0], rest);
});

test("load is clamped and the trace keeps its length", () => {
  assert.equal(run(createPack(), { type: "load", amps: 999 }).load, MAX_LOAD);
  assert.equal(run(createPack(), { type: "load", amps: -5 }).load, 0);
  assert.equal(wait(run(createPack(), { type: "short" }), 3).trace.length, TRACE_LENGTH);
});

test("always settles again after a fault", () => {
  const pack = wait(run(createPack(), { type: "unbalance" }, { type: "short" }), 15);
  assert.ok(isSettled(pack));
});
