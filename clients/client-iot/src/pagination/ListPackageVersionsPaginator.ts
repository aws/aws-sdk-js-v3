// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPackageVersionsCommand,
  ListPackageVersionsCommandInput,
  ListPackageVersionsCommandOutput,
} from "../commands/ListPackageVersionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackageVersions: (
  config: IoTPaginationConfiguration,
  input: ListPackageVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackageVersionsCommandOutput, NonNullable<ListPackageVersionsCommandOutput["packageVersionSummaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListPackageVersionsCommandInput,
  ListPackageVersionsCommandOutput,
  NonNullable<ListPackageVersionsCommandOutput["packageVersionSummaries"]>[number]
>(IoTClient, ListPackageVersionsCommand, "nextToken", "nextToken", "maxResults", "packageVersionSummaries");
