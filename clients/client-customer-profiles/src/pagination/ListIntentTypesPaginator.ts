// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListIntentTypesCommandOutput> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListIntentTypesCommandInput,
  ListIntentTypesCommandOutput
>(CustomerProfilesClient, ListIntentTypesCommand, "NextToken", "NextToken", "MaxResults");
