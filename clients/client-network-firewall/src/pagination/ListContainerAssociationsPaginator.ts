// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContainerAssociationsCommand,
  ListContainerAssociationsCommandInput,
  ListContainerAssociationsCommandOutput,
} from "../commands/ListContainerAssociationsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContainerAssociations: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListContainerAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContainerAssociationsCommandOutput, NonNullable<ListContainerAssociationsCommandOutput["ContainerAssociations"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListContainerAssociationsCommandInput,
  ListContainerAssociationsCommandOutput,
  NonNullable<ListContainerAssociationsCommandOutput["ContainerAssociations"]>[number]
>(NetworkFirewallClient, ListContainerAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ContainerAssociations");
