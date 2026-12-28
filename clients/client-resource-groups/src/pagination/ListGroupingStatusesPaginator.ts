// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupingStatusesCommand,
  ListGroupingStatusesCommandInput,
  ListGroupingStatusesCommandOutput,
} from "../commands/ListGroupingStatusesCommand";
import { ResourceGroupsClient } from "../ResourceGroupsClient";
import type { ResourceGroupsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupingStatuses: (
  config: ResourceGroupsPaginationConfiguration,
  input: ListGroupingStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupingStatusesCommandOutput, NonNullable<ListGroupingStatusesCommandOutput["GroupingStatuses"]>[number]> = createPaginator<
  ResourceGroupsPaginationConfiguration,
  ListGroupingStatusesCommandInput,
  ListGroupingStatusesCommandOutput,
  NonNullable<ListGroupingStatusesCommandOutput["GroupingStatuses"]>[number]
>(ResourceGroupsClient, ListGroupingStatusesCommand, "NextToken", "NextToken", "MaxResults", "GroupingStatuses");
