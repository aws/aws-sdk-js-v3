// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchHoursOfOperationOverridesCommand,
  SearchHoursOfOperationOverridesCommandInput,
  SearchHoursOfOperationOverridesCommandOutput,
} from "../commands/SearchHoursOfOperationOverridesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchHoursOfOperationOverrides: (
  config: ConnectPaginationConfiguration,
  input: SearchHoursOfOperationOverridesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchHoursOfOperationOverridesCommandOutput, NonNullable<SearchHoursOfOperationOverridesCommandOutput["HoursOfOperationOverrides"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchHoursOfOperationOverridesCommandInput,
  SearchHoursOfOperationOverridesCommandOutput,
  NonNullable<SearchHoursOfOperationOverridesCommandOutput["HoursOfOperationOverrides"]>[number]
>(ConnectClient, SearchHoursOfOperationOverridesCommand, "NextToken", "NextToken", "MaxResults", "HoursOfOperationOverrides");
