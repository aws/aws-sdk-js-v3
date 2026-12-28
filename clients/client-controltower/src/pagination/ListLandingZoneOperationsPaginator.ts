// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLandingZoneOperationsCommand,
  ListLandingZoneOperationsCommandInput,
  ListLandingZoneOperationsCommandOutput,
} from "../commands/ListLandingZoneOperationsCommand";
import { ControlTowerClient } from "../ControlTowerClient";
import type { ControlTowerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLandingZoneOperations: (
  config: ControlTowerPaginationConfiguration,
  input: ListLandingZoneOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLandingZoneOperationsCommandOutput, NonNullable<ListLandingZoneOperationsCommandOutput["landingZoneOperations"]>[number]> = createPaginator<
  ControlTowerPaginationConfiguration,
  ListLandingZoneOperationsCommandInput,
  ListLandingZoneOperationsCommandOutput,
  NonNullable<ListLandingZoneOperationsCommandOutput["landingZoneOperations"]>[number]
>(ControlTowerClient, ListLandingZoneOperationsCommand, "nextToken", "nextToken", "maxResults", "landingZoneOperations");
