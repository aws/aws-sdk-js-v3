// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNamespacesCommand,
  ListNamespacesCommandInput,
  ListNamespacesCommandOutput,
} from "../commands/ListNamespacesCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNamespaces: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNamespacesCommandOutput, NonNullable<ListNamespacesCommandOutput["namespaces"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListNamespacesCommandInput,
  ListNamespacesCommandOutput,
  NonNullable<ListNamespacesCommandOutput["namespaces"]>[number]
>(RedshiftServerlessClient, ListNamespacesCommand, "nextToken", "nextToken", "maxResults", "namespaces");
