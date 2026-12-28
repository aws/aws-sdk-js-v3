// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPackagesCommand,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
} from "../commands/ListPackagesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackages: (
  config: IoTPaginationConfiguration,
  input: ListPackagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackagesCommandOutput, NonNullable<ListPackagesCommandOutput["packageSummaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
  NonNullable<ListPackagesCommandOutput["packageSummaries"]>[number]
>(IoTClient, ListPackagesCommand, "nextToken", "nextToken", "maxResults", "packageSummaries");
