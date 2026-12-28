// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCapabilitiesCommand,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput,
} from "../commands/ListCapabilitiesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapabilities: (
  config: EKSPaginationConfiguration,
  input: ListCapabilitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapabilitiesCommandOutput, NonNullable<ListCapabilitiesCommandOutput["capabilities"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput,
  NonNullable<ListCapabilitiesCommandOutput["capabilities"]>[number]
>(EKSClient, ListCapabilitiesCommand, "nextToken", "nextToken", "maxResults", "capabilities");
