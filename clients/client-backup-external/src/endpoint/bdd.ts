// smithy-typescript generated code
import { BinaryDecisionDiagram } from "@smithy/core/endpoints";

const a="isSet",
b="PartitionResult",
c={"ref":"Endpoint"},
d=[{"ref":"Region"}];
const _data={
  conditions: [
    [a,[c]],
    [a,d],
    ["aws.partition",d,b],
    ["booleanEquals",[{ref:"UseFIPS"},true]],
    ["stringEquals",[{fn:"getAttr",argv:[{ref:b},"name"]},"aws"]]
  ],
  results: [
    [-1],
    [-1,"Invalid Configuration: FIPS and custom endpoint are not supported"],
    [c,{}],
    ["https://backup-external.{Region}.{PartitionResult#dualStackDnsSuffix}",{}],
    ["https://backup-external-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",{}],
    [-1,"Invalid Configuration: Missing Region"]
  ]
};

const root = 2;
const r = 100_000_000;
const nodes = new Int32Array([
  -1, 1, -1,
  0, 7, 3,
  1, 4, r + 5,
  2, 5, r + 5,
  3, 6, r + 3,
  4, r + 3, r + 4,
  3, r + 1, r + 2,
]);
export const bdd = BinaryDecisionDiagram.from(
  nodes, root, _data.conditions, _data.results
);
