// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSegmentDefinitionsCommand,
  ListSegmentDefinitionsCommandInput,
  ListSegmentDefinitionsCommandOutput,
} from "../commands/ListSegmentDefinitionsCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSegmentDefinitions: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListSegmentDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSegmentDefinitionsCommandOutput, NonNullable<ListSegmentDefinitionsCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListSegmentDefinitionsCommandInput,
  ListSegmentDefinitionsCommandOutput,
  NonNullable<ListSegmentDefinitionsCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListSegmentDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
