// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetInstanceTypesFromInstanceRequirementsCommand,
  GetInstanceTypesFromInstanceRequirementsCommandInput,
  GetInstanceTypesFromInstanceRequirementsCommandOutput,
} from "../commands/GetInstanceTypesFromInstanceRequirementsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetInstanceTypesFromInstanceRequirements: (
  config: EC2PaginationConfiguration,
  input: GetInstanceTypesFromInstanceRequirementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetInstanceTypesFromInstanceRequirementsCommandOutput, NonNullable<GetInstanceTypesFromInstanceRequirementsCommandOutput["InstanceTypes"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  GetInstanceTypesFromInstanceRequirementsCommandInput,
  GetInstanceTypesFromInstanceRequirementsCommandOutput,
  NonNullable<GetInstanceTypesFromInstanceRequirementsCommandOutput["InstanceTypes"]>[number]
>(EC2Client, GetInstanceTypesFromInstanceRequirementsCommand, "NextToken", "NextToken", "MaxResults", "InstanceTypes");
