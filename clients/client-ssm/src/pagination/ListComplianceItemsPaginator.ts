// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComplianceItemsCommand,
  ListComplianceItemsCommandInput,
  ListComplianceItemsCommandOutput,
} from "../commands/ListComplianceItemsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComplianceItems: (
  config: SSMPaginationConfiguration,
  input: ListComplianceItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComplianceItemsCommandOutput, NonNullable<ListComplianceItemsCommandOutput["ComplianceItems"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListComplianceItemsCommandInput,
  ListComplianceItemsCommandOutput,
  NonNullable<ListComplianceItemsCommandOutput["ComplianceItems"]>[number]
>(SSMClient, ListComplianceItemsCommand, "NextToken", "NextToken", "MaxResults", "ComplianceItems");
