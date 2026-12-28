// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIntentTypesCommand,
  ListIntentTypesCommandInput,
  ListIntentTypesCommandOutput,
} from "../commands/ListIntentTypesCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntentTypes: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListIntentTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntentTypesCommandOutput, NonNullable<ListIntentTypesCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListIntentTypesCommandInput,
  ListIntentTypesCommandOutput,
  NonNullable<ListIntentTypesCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListIntentTypesCommand, "NextToken", "NextToken", "MaxResults", "Items");
