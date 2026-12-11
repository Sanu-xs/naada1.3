import { describe, expect, it } from "vitest";
import { nextIndex, previousIndex } from "@/lib/queue";

const base = { length: 4, shuffle: false, repeat: "off" as const, ended: true };

describe("queue order", () => {
  it("moves to the following song", () => {
    expect(nextIndex({ ...base, index: 1 })).toBe(2);
  });

  it("stops after the last song when repeat is off", () => {
    expect(nextIndex({ ...base, index: 3 })).toBeNull();
  });

  it("wraps to the first song when the listener presses Next on the last one", () => {
    expect(nextIndex({ ...base, index: 3, ended: false })).toBe(0);
  });

  it("starts over when repeat all is on", () => {
    expect(nextIndex({ ...base, index: 3, repeat: "all" })).toBe(0);
  });

  it("replays the same song on repeat one, but Next still skips", () => {
    expect(nextIndex({ ...base, index: 2, repeat: "one" })).toBe(2);
    expect(nextIndex({ ...base, index: 2, repeat: "one", ended: false })).toBe(3);
  });

  it("shuffle never picks the song that just played", () => {
    for (const r of [0, 0.34, 0.67, 0.999]) {
      expect(nextIndex({ ...base, index: 2, shuffle: true, random: () => r })).not.toBe(2);
    }
  });

  it("Previous on the first song goes to the last", () => {
    expect(previousIndex(0, 4)).toBe(3);
    expect(previousIndex(2, 4)).toBe(1);
  });
});
