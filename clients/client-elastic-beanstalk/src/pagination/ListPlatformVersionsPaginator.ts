// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPlatformVersionsCommand,
  ListPlatformVersionsCommandInput,
  ListPlatformVersionsCommandOutput,
} from "../commands/ListPlatformVersionsCommand";
import { ElasticBeanstalkClient } from "../ElasticBeanstalkClient";
import type { ElasticBeanstalkPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlatformVersions: (
  config: ElasticBeanstalkPaginationConfiguration,
  input: ListPlatformVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlatformVersionsCommandOutput, NonNullable<ListPlatformVersionsCommandOutput["PlatformSummaryList"]>[number]> = createPaginator<
  ElasticBeanstalkPaginationConfiguration,
  ListPlatformVersionsCommandInput,
  ListPlatformVersionsCommandOutput,
  NonNullable<ListPlatformVersionsCommandOutput["PlatformSummaryList"]>[number]
>(ElasticBeanstalkClient, ListPlatformVersionsCommand, "NextToken", "NextToken", "MaxRecords", "PlatformSummaryList");
