// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventTriggersCommand,
  ListEventTriggersCommandInput,
  ListEventTriggersCommandOutput,
} from "../commands/ListEventTriggersCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventTriggers: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListEventTriggersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventTriggersCommandOutput, NonNullable<ListEventTriggersCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListEventTriggersCommandInput,
  ListEventTriggersCommandOutput,
  NonNullable<ListEventTriggersCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListEventTriggersCommand, "NextToken", "NextToken", "MaxResults", "Items");
