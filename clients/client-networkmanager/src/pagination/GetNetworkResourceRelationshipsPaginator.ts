// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetNetworkResourceRelationshipsCommand,
  GetNetworkResourceRelationshipsCommandInput,
  GetNetworkResourceRelationshipsCommandOutput,
} from "../commands/GetNetworkResourceRelationshipsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetNetworkResourceRelationships: (
  config: NetworkManagerPaginationConfiguration,
  input: GetNetworkResourceRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetNetworkResourceRelationshipsCommandOutput, NonNullable<GetNetworkResourceRelationshipsCommandOutput["Relationships"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetNetworkResourceRelationshipsCommandInput,
  GetNetworkResourceRelationshipsCommandOutput,
  NonNullable<GetNetworkResourceRelationshipsCommandOutput["Relationships"]>[number]
>(NetworkManagerClient, GetNetworkResourceRelationshipsCommand, "NextToken", "NextToken", "MaxResults", "Relationships");
