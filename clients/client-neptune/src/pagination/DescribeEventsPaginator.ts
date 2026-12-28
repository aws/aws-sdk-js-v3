// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventsCommand,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
} from "../commands/DescribeEventsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEvents: (
  config: NeptunePaginationConfiguration,
  input: DescribeEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventsCommandOutput, NonNullable<DescribeEventsCommandOutput["Events"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeEventsCommandInput,
  DescribeEventsCommandOutput,
  NonNullable<DescribeEventsCommandOutput["Events"]>[number]
>(NeptuneClient, DescribeEventsCommand, "Marker", "Marker", "MaxRecords", "Events");
