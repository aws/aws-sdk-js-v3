// smithy-typescript generated code
import { BinaryDecisionDiagram } from "@smithy/core/endpoints";

const a="PartitionResult",
b="stringEquals",
c="booleanEquals",
d={"ref":"ServiceType"},
e={"fn":"getAttr","argv":[{"ref":a},"name"]},
f={};
const _data={
  conditions: [
    ["isSet",[{ref:"Endpoint"}]],
    ["aws.partition",[{ref:"Region"}],a],
    [b,[d,"ACM-ACME"]],
    [b,[d,"ACM-INVENTORY"]],
    [c,[{ref:"UseFIPS"},true]],
    [b,[e,"aws"]],
    [c,[{ref:"UseDualStack"},true]],
    [b,[e,"aws-us-gov"]]
  ],
  results: [
    [-1],
    ["{Endpoint}",f],
    [-1,"FIPS endpoints are not available for ACME operations"],
    ["https://acm-acme.{Region}.{PartitionResult#dualStackDnsSuffix}",f],
    [-1,"ACME operations are only available in the aws and aws-us-gov partitions"],
    ["https://acm-inventory-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",f],
    ["https://acm-inventory.{Region}.{PartitionResult#dualStackDnsSuffix}",f],
    ["https://acm-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",f],
    ["https://acm.{Region}.amazonaws.com",f],
    ["https://acm-fips.{Region}.{PartitionResult#dnsSuffix}",f],
    ["https://acm.{Region}.{PartitionResult#dualStackDnsSuffix}",f],
    ["https://acm.{Region}.{PartitionResult#dnsSuffix}",f],
    [-1,"Region must be set to resolve an endpoint."]
  ]
};

const root = 2;
const r = 100_000_000;
const nodes = new Int32Array([
  -1, 1, -1,
  0, r + 1, 3,
  1, 4, r + 12,
  2, 11, 5,
  3, 10, 6,
  4, 8, 7,
  6, r + 10, r + 11,
  6, r + 7, 9,
  7, r + 8, r + 9,
  4, r + 5, r + 6,
  4, 14, 12,
  5, r + 3, 13,
  7, r + 3, r + 4,
  5, r + 2, 15,
  7, r + 2, r + 4,
]);
export const bdd = BinaryDecisionDiagram.from(
  nodes, root, _data.conditions, _data.results
);
