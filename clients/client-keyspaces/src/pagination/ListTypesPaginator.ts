// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTypesCommand, ListTypesCommandInput, ListTypesCommandOutput } from "../commands/ListTypesCommand";
import { KeyspacesClient } from "../KeyspacesClient";
import type { KeyspacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTypes: (
  config: KeyspacesPaginationConfiguration,
  input: ListTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTypesCommandOutput, NonNullable<ListTypesCommandOutput["types"]>[number]> = createPaginator<
  KeyspacesPaginationConfiguration,
  ListTypesCommandInput,
  ListTypesCommandOutput,
  NonNullable<ListTypesCommandOutput["types"]>[number]
>(KeyspacesClient, ListTypesCommand, "nextToken", "nextToken", "maxResults", "types");
