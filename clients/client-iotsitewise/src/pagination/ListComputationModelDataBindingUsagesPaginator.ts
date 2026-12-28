// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComputationModelDataBindingUsagesCommand,
  ListComputationModelDataBindingUsagesCommandInput,
  ListComputationModelDataBindingUsagesCommandOutput,
} from "../commands/ListComputationModelDataBindingUsagesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComputationModelDataBindingUsages: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListComputationModelDataBindingUsagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComputationModelDataBindingUsagesCommandOutput, NonNullable<ListComputationModelDataBindingUsagesCommandOutput["dataBindingUsageSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListComputationModelDataBindingUsagesCommandInput,
  ListComputationModelDataBindingUsagesCommandOutput,
  NonNullable<ListComputationModelDataBindingUsagesCommandOutput["dataBindingUsageSummaries"]>[number]
>(IoTSiteWiseClient, ListComputationModelDataBindingUsagesCommand, "nextToken", "nextToken", "maxResults", "dataBindingUsageSummaries");
