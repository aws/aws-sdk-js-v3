// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNamespacesCommand,
  ListNamespacesCommandInput,
  ListNamespacesCommandOutput,
} from "../commands/ListNamespacesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNamespaces: (
  config: QuickSightPaginationConfiguration,
  input: ListNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNamespacesCommandOutput, NonNullable<ListNamespacesCommandOutput["Namespaces"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListNamespacesCommandInput,
  ListNamespacesCommandOutput,
  NonNullable<ListNamespacesCommandOutput["Namespaces"]>[number]
>(QuickSightClient, ListNamespacesCommand, "NextToken", "NextToken", "MaxResults", "Namespaces");
