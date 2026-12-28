// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEntityCoveragesCommand,
  ListEntityCoveragesCommandInput,
  ListEntityCoveragesCommandOutput,
} from "../commands/ListEntityCoveragesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntityCoverages: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListEntityCoveragesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntityCoveragesCommandOutput, NonNullable<ListEntityCoveragesCommandOutput["resourceCoverages"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListEntityCoveragesCommandInput,
  ListEntityCoveragesCommandOutput,
  NonNullable<ListEntityCoveragesCommandOutput["resourceCoverages"]>[number]
>(NetworkSecurityManagerClient, ListEntityCoveragesCommand, "nextToken", "nextToken", "maxResults", "resourceCoverages");
