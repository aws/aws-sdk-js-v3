// smithy-typescript generated code
import { BinaryDecisionDiagram } from "@smithy/core/endpoints";

const g="authSchemes",
h="signingRegion";
const a="isSet",
b="PartitionResult",
c={"ref":"Endpoint"},
d={[g]:[{"name":"sigv4",[h]:"us-gov-west-1"}]},
e={[g]:[{"name":"sigv4",[h]:"{PartitionResult#implicitGlobalRegion}"}]},
f=[{"ref":"Region"}];
const _data={
  conditions: [
    [a,[c]],
    [a,f],
    ["aws.partition",f,b],
    ["stringEquals",[{fn:"getAttr",argv:[{ref:b},"name"]},"aws-us-gov"]],
    ["booleanEquals",[{ref:"UseFIPS"},true]]
  ],
  results: [
    [-1],
    [-1,"Invalid Configuration: FIPS and custom endpoint are not supported"],
    [c,{}],
    ["https://coda.us-gov.{PartitionResult#dualStackDnsSuffix}",d],
    ["https://coda-fips.us-gov.{PartitionResult#dualStackDnsSuffix}",d],
    ["https://coda-fips.global.{PartitionResult#dualStackDnsSuffix}",e],
    ["https://coda.global.{PartitionResult#dualStackDnsSuffix}",e],
    [-1,"Invalid Configuration: Missing Region"]
  ]
};

const root = 2;
const r = 100_000_000;
const nodes = new Int32Array([
  -1, 1, -1,
  0, 8, 3,
  1, 4, r + 7,
  2, 5, r + 7,
  3, 7, 6,
  4, r + 5, r + 6,
  4, r + 4, r + 3,
  4, r + 1, r + 2,
]);
export const bdd = BinaryDecisionDiagram.from(
  nodes, root, _data.conditions, _data.results
);
