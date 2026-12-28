// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceAssociationsCommand,
  ListResourceAssociationsCommandInput,
  ListResourceAssociationsCommandOutput,
} from "../commands/ListResourceAssociationsCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceAssociations: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListResourceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceAssociationsCommandOutput, NonNullable<ListResourceAssociationsCommandOutput["resourceAssociations"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListResourceAssociationsCommandInput,
  ListResourceAssociationsCommandOutput,
  NonNullable<ListResourceAssociationsCommandOutput["resourceAssociations"]>[number]
>(NetworkSecurityManagerClient, ListResourceAssociationsCommand, "nextToken", "nextToken", "maxResults", "resourceAssociations");
