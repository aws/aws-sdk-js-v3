// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListInventoryFindingsCommandOutput> = createPaginator<
  ACMPaginationConfiguration,
  ListInventoryFindingsCommandInput,
  ListInventoryFindingsCommandOutput
>(ACMClient, ListInventoryFindingsCommand, "NextToken", "NextToken", "MaxResults");
