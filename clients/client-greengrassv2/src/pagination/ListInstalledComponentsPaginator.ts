// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstalledComponentsCommand,
  ListInstalledComponentsCommandInput,
  ListInstalledComponentsCommandOutput,
} from "../commands/ListInstalledComponentsCommand";
import { GreengrassV2Client } from "../GreengrassV2Client";
import type { GreengrassV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstalledComponents: (
  config: GreengrassV2PaginationConfiguration,
  input: ListInstalledComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstalledComponentsCommandOutput, NonNullable<ListInstalledComponentsCommandOutput["installedComponents"]>[number]> = createPaginator<
  GreengrassV2PaginationConfiguration,
  ListInstalledComponentsCommandInput,
  ListInstalledComponentsCommandOutput,
  NonNullable<ListInstalledComponentsCommandOutput["installedComponents"]>[number]
>(GreengrassV2Client, ListInstalledComponentsCommand, "nextToken", "nextToken", "maxResults", "installedComponents");
