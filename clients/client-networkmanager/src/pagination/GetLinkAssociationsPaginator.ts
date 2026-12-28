// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetLinkAssociationsCommand,
  GetLinkAssociationsCommandInput,
  GetLinkAssociationsCommandOutput,
} from "../commands/GetLinkAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetLinkAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: GetLinkAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetLinkAssociationsCommandOutput, NonNullable<GetLinkAssociationsCommandOutput["LinkAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetLinkAssociationsCommandInput,
  GetLinkAssociationsCommandOutput,
  NonNullable<GetLinkAssociationsCommandOutput["LinkAssociations"]>[number]
>(NetworkManagerClient, GetLinkAssociationsCommand, "NextToken", "NextToken", "MaxResults", "LinkAssociations");
