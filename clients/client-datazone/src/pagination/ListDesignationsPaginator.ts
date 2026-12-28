// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDesignationsCommand,
  ListDesignationsCommandInput,
  ListDesignationsCommandOutput,
} from "../commands/ListDesignationsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDesignations: (
  config: DataZonePaginationConfiguration,
  input: ListDesignationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDesignationsCommandOutput, NonNullable<ListDesignationsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDesignationsCommandInput,
  ListDesignationsCommandOutput,
  NonNullable<ListDesignationsCommandOutput["items"]>[number]
>(DataZoneClient, ListDesignationsCommand, "nextToken", "nextToken", "maxResults", "items");
