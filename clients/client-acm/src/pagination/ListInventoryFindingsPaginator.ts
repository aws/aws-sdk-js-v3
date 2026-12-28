// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListInventoryFindingsCommand,
  ListInventoryFindingsCommandInput,
  ListInventoryFindingsCommandOutput,
} from "../commands/ListInventoryFindingsCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInventoryFindings: (
  config: ACMPaginationConfiguration,
  input: ListInventoryFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInventoryFindingsCommandOutput, NonNullable<ListInventoryFindingsCommandOutput["Findings"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListInventoryFindingsCommandInput,
  ListInventoryFindingsCommandOutput,
  NonNullable<ListInventoryFindingsCommandOutput["Findings"]>[number]
>(ACMClient, ListInventoryFindingsCommand, "NextToken", "NextToken", "MaxResults", "Findings");
