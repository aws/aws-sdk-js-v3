// smithy-typescript generated code
import { BinaryDecisionDiagram } from "@smithy/core/endpoints";

const a=-1,
b="isSet",
c="PartitionResult",
d="stringEquals",
e={"ref":"Endpoint"},
f={"ref":"Region"},
g=[f];
const _data={
  conditions: [
    [b,[e]],
    [b,g],
    ["aws.partition",g,c],
    [d,[{fn:"getAttr",argv:[{ref:c},"name"]},"aws-eusc"]],
    ["booleanEquals",[{ref:"UseDualStack"},true]],
    [d,[f,"us-east-1"]],
    [d,[f,"eu-central-1"]]
  ],
  results: [
    [a],
    [a,"Invalid Configuration: Dualstack and custom endpoint are not supported"],
    [e,{}],
    [a,"Kiro Admin is not available in the aws-eusc partition"],
    ["https://dualstack.management.{Region}.kiro.dev",{}],
    [a,"DualStack is enabled but is not supported in this Region"],
    ["https://management.{Region}.kiro.dev",{}],
    [a,"Invalid Configuration: Missing Region"]
  ]
};

const root = 2;
const r = 100_000_000;
const nodes = new Int32Array([
  -1, 1, -1,
  0, 9, 3,
  1, 4, r + 7,
  2, 5, 6,
  3, r + 3, 6,
  4, 7, r + 6,
  5, r + 4, 8,
  6, r + 4, r + 5,
  4, r + 1, r + 2,
]);
export const bdd = BinaryDecisionDiagram.from(
  nodes, root, _data.conditions, _data.results
);
