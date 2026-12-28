// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmpClient } from "../AmpClient";
import {
  ListAnomalyDetectorsCommand,
  ListAnomalyDetectorsCommandInput,
  ListAnomalyDetectorsCommandOutput,
} from "../commands/ListAnomalyDetectorsCommand";
import type { AmpPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnomalyDetectors: (
  config: AmpPaginationConfiguration,
  input: ListAnomalyDetectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnomalyDetectorsCommandOutput, NonNullable<ListAnomalyDetectorsCommandOutput["anomalyDetectors"]>[number]> = createPaginator<
  AmpPaginationConfiguration,
  ListAnomalyDetectorsCommandInput,
  ListAnomalyDetectorsCommandOutput,
  NonNullable<ListAnomalyDetectorsCommandOutput["anomalyDetectors"]>[number]
>(AmpClient, ListAnomalyDetectorsCommand, "nextToken", "nextToken", "maxResults", "anomalyDetectors");
