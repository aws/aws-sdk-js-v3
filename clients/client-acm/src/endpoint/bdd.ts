// smithy-typescript generated code
import { BinaryDecisionDiagram } from "@smithy/core/endpoints";

const a="PartitionResult",
b="stringEquals",
c="booleanEquals",
d={"ref":"ServiceType"},
e={};
const _data={
  conditions: [
    ["isSet",[{ref:"Endpoint"}]],
    ["aws.partition",[{ref:"Region"}],a],
    [b,[d,"ACM-ACME"]],
    [b,[d,"ACM-INVENTORY"]],
    [c,[{ref:"UseFIPS"},true]],
    [c,[{ref:"UseDualStack"},true]],
    [b,[{fn:"getAttr",argv:[{ref:a},"name"]},"aws-us-gov"]]
  ],
  results: [
    [-1],
    ["{Endpoint}",e],
    [-1,"FIPS endpoints are not available for ACME operations"],
    ["https://acm-acme.{Region}.{PartitionResult#dualStackDnsSuffix}",e],
    ["https://acm-inventory-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",e],
    ["https://acm-inventory.{Region}.{PartitionResult#dualStackDnsSuffix}",e],
    ["https://acm-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",e],
    ["https://acm.{Region}.amazonaws.com",e],
    ["https://acm-fips.{Region}.{PartitionResult#dnsSuffix}",e],
    ["https://acm.{Region}.{PartitionResult#dualStackDnsSuffix}",e],
    ["https://acm.{Region}.{PartitionResult#dnsSuffix}",e],
    [-1,"Region must be set to resolve an endpoint."]
  ]
};

const root = 2;
const r = 100_000_000;
const nodes = new Int32Array([
  -1, 1, -1,
  0, r + 1, 3,
  1, 4, r + 11,
  2, 11, 5,
  3, 10, 6,
  4, 8, 7,
  5, r + 9, r + 10,
  5, r + 6, 9,
  6, r + 7, r + 8,
  4, r + 4, r + 5,
  4, r + 2, r + 3,
]);
export const bdd = BinaryDecisionDiagram.from(
  nodes, root, _data.conditions, _data.results
);
