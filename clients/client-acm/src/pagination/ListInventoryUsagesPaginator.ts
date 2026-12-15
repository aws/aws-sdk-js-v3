// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListInventoryUsagesCommand,
  ListInventoryUsagesCommandInput,
  ListInventoryUsagesCommandOutput,
} from "../commands/ListInventoryUsagesCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInventoryUsages: (
  config: ACMPaginationConfiguration,
  input: ListInventoryUsagesCommandInput,
  ...rest: any[]
) => Paginator<ListInventoryUsagesCommandOutput> = createPaginator<
  ACMPaginationConfiguration,
  ListInventoryUsagesCommandInput,
  ListInventoryUsagesCommandOutput
>(ACMClient, ListInventoryUsagesCommand, "NextToken", "NextToken", "MaxResults");
