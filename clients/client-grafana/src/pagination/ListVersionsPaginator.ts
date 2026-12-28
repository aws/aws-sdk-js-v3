// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVersionsCommand,
  ListVersionsCommandInput,
  ListVersionsCommandOutput,
} from "../commands/ListVersionsCommand";
import { GrafanaClient } from "../GrafanaClient";
import type { GrafanaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVersions: (
  config: GrafanaPaginationConfiguration,
  input: ListVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVersionsCommandOutput, NonNullable<ListVersionsCommandOutput["grafanaVersions"]>[number]> = createPaginator<
  GrafanaPaginationConfiguration,
  ListVersionsCommandInput,
  ListVersionsCommandOutput,
  NonNullable<ListVersionsCommandOutput["grafanaVersions"]>[number]
>(GrafanaClient, ListVersionsCommand, "nextToken", "nextToken", "maxResults", "grafanaVersions");
