// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeScheduledActionsCommand,
  DescribeScheduledActionsCommandInput,
  DescribeScheduledActionsCommandOutput,
} from "../commands/DescribeScheduledActionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeScheduledActions: (
  config: RedshiftPaginationConfiguration,
  input: DescribeScheduledActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeScheduledActionsCommandOutput, NonNullable<DescribeScheduledActionsCommandOutput["ScheduledActions"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeScheduledActionsCommandInput,
  DescribeScheduledActionsCommandOutput,
  NonNullable<DescribeScheduledActionsCommandOutput["ScheduledActions"]>[number]
>(RedshiftClient, DescribeScheduledActionsCommand, "Marker", "Marker", "MaxRecords", "ScheduledActions");
