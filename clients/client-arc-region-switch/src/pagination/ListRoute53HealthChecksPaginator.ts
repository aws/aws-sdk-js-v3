// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  ListRoute53HealthChecksCommand,
  ListRoute53HealthChecksCommandInput,
  ListRoute53HealthChecksCommandOutput,
} from "../commands/ListRoute53HealthChecksCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoute53HealthChecks: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListRoute53HealthChecksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoute53HealthChecksCommandOutput, NonNullable<ListRoute53HealthChecksCommandOutput["healthChecks"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListRoute53HealthChecksCommandInput,
  ListRoute53HealthChecksCommandOutput,
  NonNullable<ListRoute53HealthChecksCommandOutput["healthChecks"]>[number]
>(ARCRegionSwitchClient, ListRoute53HealthChecksCommand, "nextToken", "nextToken", "maxResults", "healthChecks");
