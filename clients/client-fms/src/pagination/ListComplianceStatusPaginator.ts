// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComplianceStatusCommand,
  ListComplianceStatusCommandInput,
  ListComplianceStatusCommandOutput,
} from "../commands/ListComplianceStatusCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComplianceStatus: (
  config: FMSPaginationConfiguration,
  input: ListComplianceStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComplianceStatusCommandOutput, NonNullable<ListComplianceStatusCommandOutput["PolicyComplianceStatusList"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListComplianceStatusCommandInput,
  ListComplianceStatusCommandOutput,
  NonNullable<ListComplianceStatusCommandOutput["PolicyComplianceStatusList"]>[number]
>(FMSClient, ListComplianceStatusCommand, "NextToken", "NextToken", "MaxResults", "PolicyComplianceStatusList");
