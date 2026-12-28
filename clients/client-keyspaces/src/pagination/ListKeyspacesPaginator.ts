// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKeyspacesCommand,
  ListKeyspacesCommandInput,
  ListKeyspacesCommandOutput,
} from "../commands/ListKeyspacesCommand";
import { KeyspacesClient } from "../KeyspacesClient";
import type { KeyspacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeyspaces: (
  config: KeyspacesPaginationConfiguration,
  input: ListKeyspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeyspacesCommandOutput, NonNullable<ListKeyspacesCommandOutput["keyspaces"]>[number]> = createPaginator<
  KeyspacesPaginationConfiguration,
  ListKeyspacesCommandInput,
  ListKeyspacesCommandOutput,
  NonNullable<ListKeyspacesCommandOutput["keyspaces"]>[number]
>(KeyspacesClient, ListKeyspacesCommand, "nextToken", "nextToken", "maxResults", "keyspaces");
