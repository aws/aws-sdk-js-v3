// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreNetworkPolicyVersionsCommand,
  ListCoreNetworkPolicyVersionsCommandInput,
  ListCoreNetworkPolicyVersionsCommandOutput,
} from "../commands/ListCoreNetworkPolicyVersionsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreNetworkPolicyVersions: (
  config: NetworkManagerPaginationConfiguration,
  input: ListCoreNetworkPolicyVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreNetworkPolicyVersionsCommandOutput, NonNullable<ListCoreNetworkPolicyVersionsCommandOutput["CoreNetworkPolicyVersions"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListCoreNetworkPolicyVersionsCommandInput,
  ListCoreNetworkPolicyVersionsCommandOutput,
  NonNullable<ListCoreNetworkPolicyVersionsCommandOutput["CoreNetworkPolicyVersions"]>[number]
>(NetworkManagerClient, ListCoreNetworkPolicyVersionsCommand, "NextToken", "NextToken", "MaxResults", "CoreNetworkPolicyVersions");
