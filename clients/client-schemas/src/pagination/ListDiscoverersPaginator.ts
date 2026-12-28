// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDiscoverersCommand,
  ListDiscoverersCommandInput,
  ListDiscoverersCommandOutput,
} from "../commands/ListDiscoverersCommand";
import { SchemasClient } from "../SchemasClient";
import type { SchemasPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoverers: (
  config: SchemasPaginationConfiguration,
  input: ListDiscoverersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoverersCommandOutput, NonNullable<ListDiscoverersCommandOutput["Discoverers"]>[number]> = createPaginator<
  SchemasPaginationConfiguration,
  ListDiscoverersCommandInput,
  ListDiscoverersCommandOutput,
  NonNullable<ListDiscoverersCommandOutput["Discoverers"]>[number]
>(SchemasClient, ListDiscoverersCommand, "NextToken", "NextToken", "Limit", "Discoverers");
