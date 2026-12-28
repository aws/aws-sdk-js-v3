// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetInterpolatedAssetPropertyValuesCommand,
  GetInterpolatedAssetPropertyValuesCommandInput,
  GetInterpolatedAssetPropertyValuesCommandOutput,
} from "../commands/GetInterpolatedAssetPropertyValuesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetInterpolatedAssetPropertyValues: (
  config: IoTSiteWisePaginationConfiguration,
  input: GetInterpolatedAssetPropertyValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetInterpolatedAssetPropertyValuesCommandOutput, NonNullable<GetInterpolatedAssetPropertyValuesCommandOutput["interpolatedAssetPropertyValues"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  GetInterpolatedAssetPropertyValuesCommandInput,
  GetInterpolatedAssetPropertyValuesCommandOutput,
  NonNullable<GetInterpolatedAssetPropertyValuesCommandOutput["interpolatedAssetPropertyValues"]>[number]
>(IoTSiteWiseClient, GetInterpolatedAssetPropertyValuesCommand, "nextToken", "nextToken", "maxResults", "interpolatedAssetPropertyValues");
