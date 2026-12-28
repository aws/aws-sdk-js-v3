// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventsCommand,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
} from "../commands/DescribeEventsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEvents: (
  config: DocDBPaginationConfiguration,
  input: DescribeEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["Events"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
  NonNullable<DescribeEventsCommandOutput["Events"]>[number]
>(DocDBClient, DescribeEventsCommand, "Marker", "Marker", "MaxRecords", "Events");
