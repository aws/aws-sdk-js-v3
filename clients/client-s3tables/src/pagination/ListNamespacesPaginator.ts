// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNamespacesCommand,
  ListNamespacesCommandInput,
  ListNamespacesCommandOutput,
} from "../commands/ListNamespacesCommand";
import { S3TablesClient } from "../S3TablesClient";
import type { S3TablesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNamespaces: (
  config: S3TablesPaginationConfiguration,
  input: ListNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNamespacesCommandOutput, NonNullable<ListNamespacesCommandOutput["namespaces"]>[number]> = createPaginator<
  S3TablesPaginationConfiguration,
  ListNamespacesCommandInput,
  ListNamespacesCommandOutput,
  NonNullable<ListNamespacesCommandOutput["namespaces"]>[number]
>(S3TablesClient, ListNamespacesCommand, "continuationToken", "continuationToken", "maxNamespaces", "namespaces");
