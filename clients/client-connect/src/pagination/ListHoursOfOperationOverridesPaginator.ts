// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHoursOfOperationOverridesCommand,
  ListHoursOfOperationOverridesCommandInput,
  ListHoursOfOperationOverridesCommandOutput,
} from "../commands/ListHoursOfOperationOverridesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHoursOfOperationOverrides: (
  config: ConnectPaginationConfiguration,
  input: ListHoursOfOperationOverridesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHoursOfOperationOverridesCommandOutput, NonNullable<ListHoursOfOperationOverridesCommandOutput["HoursOfOperationOverrideList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListHoursOfOperationOverridesCommandInput,
  ListHoursOfOperationOverridesCommandOutput,
  NonNullable<ListHoursOfOperationOverridesCommandOutput["HoursOfOperationOverrideList"]>[number]
>(ConnectClient, ListHoursOfOperationOverridesCommand, "NextToken", "NextToken", "MaxResults", "HoursOfOperationOverrideList");
