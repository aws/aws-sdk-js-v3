import { describe, expect, test as it } from "vitest";

import { search } from "./jmespath";

describe("search", () => {
  const data = {
    Table: { TableStatus: "ACTIVE", Items: [{ a: 1 }, { a: 2 }, { b: 3 }] },
    Reservations: [
      { Instances: [{ State: { Name: "running" } }, { State: { Name: "pending" } }] },
      { Instances: [{ State: { Name: "running" } }] },
    ],
    Groups: [
      { Instances: [{ Lifecycle: "InService" }, { Lifecycle: "Pending" }], MinSize: 1 },
      { Instances: [{ Lifecycle: "InService" }], MinSize: 2 },
    ],
    Services: [
      { name: "x", runningCount: 1, desiredCount: 1, deployments: [1] },
      { name: "y", runningCount: 0, desiredCount: 1, deployments: [1, 2] },
    ],
    Empty: [],
    Zero: 0,
    Flag: false,
    Map: { k1: { v: 1 }, k2: { v: 2 } },
  };

  it("reads fields and returns null for a missing value", () => {
    expect(search("Table.TableStatus", data)).toBe("ACTIVE");
    expect(search("Table.Missing.Deeper", data)).toBeNull();
    expect(search("Table.TableStatus.Deeper", data)).toBeNull();
    expect(search("constructor", data)).toBeNull();
  });

  it("indexes from either end", () => {
    expect(search("Table.Items[0].a", data)).toBe(1);
    expect(search("Table.Items[-1].b", data)).toBe(3);
    expect(search("Table.Items[9]", data)).toBeNull();
  });

  it("projects and drops null results", () => {
    expect(search("Table.Items[*].a", data)).toEqual([1, 2]);
    expect(search("Table.TableStatus[*].a", data)).toBeNull();
  });

  it("flattens nested projections", () => {
    expect(search("Reservations[].Instances[].State.Name", data)).toEqual(["running", "pending", "running"]);
    expect(search("Reservations[].Instances", data)).toEqual([
      [{ State: { Name: "running" } }, { State: { Name: "pending" } }],
      [{ State: { Name: "running" } }],
    ]);
  });

  it("projects over object values", () => {
    expect(search("Map.*.v", data)).toEqual([1, 2]);
  });

  it("filters with comparators, logic, and functions", () => {
    expect(search("Groups[0].Instances[?Lifecycle=='InService']", data)).toEqual([{ Lifecycle: "InService" }]);
    expect(search("length(Services[?!(length(deployments) == `1` && runningCount == desiredCount)])", data)).toBe(1);
    expect(search("Services[?runningCount < desiredCount].name", data)).toEqual(["y"]);
  });

  it("supports multiselect lists, pipes, and contains", () => {
    expect(search("contains(Groups[].[length(Instances[?Lifecycle=='InService']) >= MinSize][], `false`)", data)).toBe(
      true
    );
    expect(search("Table.Items[*].a | [1]", data)).toBe(2);
    expect(search("contains(`[1, 2]`, `2`)", data)).toBe(true);
    expect(search("contains('abc', 'b')", data)).toBe(true);
  });

  it("applies JMESPath truthiness to logical operators", () => {
    expect(search("Empty || Table.TableStatus", data)).toBe("ACTIVE");
    expect(search("Table.TableStatus || Empty", data)).toBe("ACTIVE");
    expect(search("Zero && Table.TableStatus", data)).toBe("ACTIVE");
    expect(search("Flag && Zero", data)).toBe(false);
    expect(search("!Empty", data)).toBe(true);
    expect(search("!Zero", data)).toBe(false);
  });

  it("compares by value, and orders only numbers", () => {
    expect(search('Table.Items[0] == `{"a": 1}`', data)).toBe(true);
    expect(search("Table.TableStatus != 'ACTIVE'", data)).toBe(false);
    expect(search("Table.TableStatus < 'b'", data)).toBeNull();
    expect(search("length(Empty) == `0`", data)).toBe(true);
  });

  it("rejects syntax that the waiter code generator does not support", () => {
    expect(() => search("Table.Items[0:1]", data)).toThrow(/slices/);
    expect(() => search("keys(Table)", data)).toThrow(/keys/);
    expect(() => search("Table.{a: TableStatus}", data)).toThrow(SyntaxError);
    expect(() => search("sort_by(Table.Items, &a)", data)).toThrow(SyntaxError);
    expect(() => search("Table.", data)).toThrow(SyntaxError);
  });

  it("throws when a function gets the wrong type", () => {
    expect(() => search("length(Zero)", data)).toThrow(TypeError);
    expect(() => search("contains(Zero, `1`)", data)).toThrow(TypeError);
  });
});
