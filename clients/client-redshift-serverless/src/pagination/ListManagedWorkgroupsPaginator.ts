// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedWorkgroupsCommand,
  ListManagedWorkgroupsCommandInput,
  ListManagedWorkgroupsCommandOutput,
} from "../commands/ListManagedWorkgroupsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedWorkgroups: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListManagedWorkgroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedWorkgroupsCommandOutput, NonNullable<ListManagedWorkgroupsCommandOutput["managedWorkgroups"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListManagedWorkgroupsCommandInput,
  ListManagedWorkgroupsCommandOutput,
  NonNullable<ListManagedWorkgroupsCommandOutput["managedWorkgroups"]>[number]
>(RedshiftServerlessClient, ListManagedWorkgroupsCommand, "nextToken", "nextToken", "maxResults", "managedWorkgroups");
