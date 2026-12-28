// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListInventoryUsagesCommandOutput, NonNullable<ListInventoryUsagesCommandOutput["Usages"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListInventoryUsagesCommandInput,
  ListInventoryUsagesCommandOutput,
  NonNullable<ListInventoryUsagesCommandOutput["Usages"]>[number]
>(ACMClient, ListInventoryUsagesCommand, "NextToken", "NextToken", "MaxResults", "Usages");
