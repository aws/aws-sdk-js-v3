// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComponentsCommand,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
} from "../commands/ListComponentsCommand";
import { GreengrassV2Client } from "../GreengrassV2Client";
import type { GreengrassV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComponents: (
  config: GreengrassV2PaginationConfiguration,
  input: ListComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComponentsCommandOutput, NonNullable<ListComponentsCommandOutput["components"]>[number]> = createPaginator<
  GreengrassV2PaginationConfiguration,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
  NonNullable<ListComponentsCommandOutput["components"]>[number]
>(GreengrassV2Client, ListComponentsCommand, "nextToken", "nextToken", "maxResults", "components");
