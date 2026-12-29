import type { StaticStructureSchema, StaticUnionSchema } from "@smithy/types";
import { describe, test as it } from "vitest";

describe("xml test schemas", () => {
  it("placeholder", () => {});
});

export const s3List = [
  3,
  "",
  "ListBucketResult",
  0,
  ["Name", "IsTruncated", "Contents", "CommonPrefixes", "KeyCount"],
  [
    0,
    2,
    [
      [
        1,
        "",
        "ObjectList",
        0,
        [
          3,
          "",
          "Object",
          0,
          ["Key", "LastModified", "ETag", "Size", "StorageClass", "ChecksumAlgorithm", "Owner"],
          [
            0,
            5,
            0,
            1,
            0,
            [[1, "", "ChecksumAlgorithmList", 0, 0], { xmlFlattened: 1 }],
            [3, "", "Owner", 0, ["ID", "DisplayName"], [0, 0]],
          ],
        ],
      ],
      { xmlFlattened: 1 },
    ],
    [[1, "", "CommonPrefixList", 0, [3, "", "CommonPrefix", 0, ["Prefix"], [0]]], { xmlFlattened: 1 }],
    1,
  ],
] satisfies StaticStructureSchema;

export const attributes = [
  3,
  "",
  "Attributes",
  0,
  ["id", "name", "nested"],
  [
    [0, { xmlAttribute: 1 }],
    [0, { xmlName: "Name" }],
    [[3, "", "Nested", 0, ["flag", "value"], [[2, { xmlAttribute: 1 }], 0]], 0],
  ],
] satisfies StaticStructureSchema;

export const nested = [
  3,
  "",
  "Nested",
  0,
  ["listOfLists", "mapOfLists", "mapOfStructs", "flatMap", "renamed"],
  [
    [[1, "", "ListOfLists", 0, [1, "", "Inner", { xmlName: "item" }, 0]], 0],
    [[2, "", "MapOfLists", 0, 0, [1, "", "Inner", 0, 0]], 0],
    [[2, "", "MapOfStructs", 0, 0, [3, "", "Struct", 0, ["a"], [0]]], 0],
    [[2, "", "FlatMap", 0, 0, 1], { xmlFlattened: 1, xmlName: "Tag" }],
    [[1, "", "Renamed", 0, [3, "", "Item", { xmlName: "Elem" }, ["x"], [1]]], { xmlName: "Things" }],
  ],
] satisfies StaticStructureSchema;

export const union = [
  3,
  "",
  "Holder",
  0,
  ["union"],
  [[[4, "", "Union", 0, ["a", "b"], [0, [3, "", "B", 0, ["v"], [1]]]] satisfies StaticUnionSchema, 0]],
] satisfies StaticStructureSchema;
