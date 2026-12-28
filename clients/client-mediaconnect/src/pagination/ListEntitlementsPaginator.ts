// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEntitlementsCommand,
  ListEntitlementsCommandInput,
  ListEntitlementsCommandOutput,
} from "../commands/ListEntitlementsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntitlements: (
  config: MediaConnectPaginationConfiguration,
  input: ListEntitlementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntitlementsCommandOutput, NonNullable<ListEntitlementsCommandOutput["Entitlements"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListEntitlementsCommandInput,
  ListEntitlementsCommandOutput,
  NonNullable<ListEntitlementsCommandOutput["Entitlements"]>[number]
>(MediaConnectClient, ListEntitlementsCommand, "NextToken", "NextToken", "MaxResults", "Entitlements");
