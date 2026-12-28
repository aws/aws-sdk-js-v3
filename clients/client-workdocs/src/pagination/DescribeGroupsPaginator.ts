// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGroupsCommand,
  DescribeGroupsCommandInput,
  DescribeGroupsCommandOutput,
} from "../commands/DescribeGroupsCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGroups: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGroupsCommandOutput, NonNullable<DescribeGroupsCommandOutput["Groups"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeGroupsCommandInput,
  DescribeGroupsCommandOutput,
  NonNullable<DescribeGroupsCommandOutput["Groups"]>[number]
>(WorkDocsClient, DescribeGroupsCommand, "Marker", "Marker", "Limit", "Groups");
