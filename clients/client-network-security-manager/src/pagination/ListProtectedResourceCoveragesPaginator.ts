// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProtectedResourceCoveragesCommand,
  ListProtectedResourceCoveragesCommandInput,
  ListProtectedResourceCoveragesCommandOutput,
} from "../commands/ListProtectedResourceCoveragesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtectedResourceCoverages: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListProtectedResourceCoveragesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectedResourceCoveragesCommandOutput, NonNullable<ListProtectedResourceCoveragesCommandOutput["resourceCoverages"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListProtectedResourceCoveragesCommandInput,
  ListProtectedResourceCoveragesCommandOutput,
  NonNullable<ListProtectedResourceCoveragesCommandOutput["resourceCoverages"]>[number]
>(NetworkSecurityManagerClient, ListProtectedResourceCoveragesCommand, "nextToken", "nextToken", "maxResults", "resourceCoverages");
