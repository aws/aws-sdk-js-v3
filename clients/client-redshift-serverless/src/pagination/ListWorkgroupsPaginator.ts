// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkgroupsCommand,
  ListWorkgroupsCommandInput,
  ListWorkgroupsCommandOutput,
} from "../commands/ListWorkgroupsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkgroups: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListWorkgroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkgroupsCommandOutput, NonNullable<ListWorkgroupsCommandOutput["workgroups"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListWorkgroupsCommandInput,
  ListWorkgroupsCommandOutput,
  NonNullable<ListWorkgroupsCommandOutput["workgroups"]>[number]
>(RedshiftServerlessClient, ListWorkgroupsCommand, "nextToken", "nextToken", "maxResults", "workgroups");
