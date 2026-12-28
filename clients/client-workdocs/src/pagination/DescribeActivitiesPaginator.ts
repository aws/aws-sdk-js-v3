// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeActivitiesCommand,
  DescribeActivitiesCommandInput,
  DescribeActivitiesCommandOutput,
} from "../commands/DescribeActivitiesCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeActivities: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeActivitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeActivitiesCommandOutput, NonNullable<DescribeActivitiesCommandOutput["UserActivities"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeActivitiesCommandInput,
  DescribeActivitiesCommandOutput,
  NonNullable<DescribeActivitiesCommandOutput["UserActivities"]>[number]
>(WorkDocsClient, DescribeActivitiesCommand, "Marker", "Marker", "Limit", "UserActivities");
