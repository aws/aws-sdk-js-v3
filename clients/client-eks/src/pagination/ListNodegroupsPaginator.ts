// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNodegroupsCommand,
  ListNodegroupsCommandInput,
  ListNodegroupsCommandOutput,
} from "../commands/ListNodegroupsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNodegroups: (
  config: EKSPaginationConfiguration,
  input: ListNodegroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNodegroupsCommandOutput, NonNullable<ListNodegroupsCommandOutput["nodegroups"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListNodegroupsCommandInput,
  ListNodegroupsCommandOutput,
  NonNullable<ListNodegroupsCommandOutput["nodegroups"]>[number]
>(EKSClient, ListNodegroupsCommand, "nextToken", "nextToken", "maxResults", "nodegroups");
