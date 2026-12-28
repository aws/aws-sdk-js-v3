// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventStreamsCommand,
  ListEventStreamsCommandInput,
  ListEventStreamsCommandOutput,
} from "../commands/ListEventStreamsCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventStreams: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListEventStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventStreamsCommandOutput, NonNullable<ListEventStreamsCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListEventStreamsCommandInput,
  ListEventStreamsCommandOutput,
  NonNullable<ListEventStreamsCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListEventStreamsCommand, "NextToken", "NextToken", "MaxResults", "Items");
