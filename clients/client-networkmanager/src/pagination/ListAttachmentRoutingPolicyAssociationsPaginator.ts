// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachmentRoutingPolicyAssociationsCommand,
  ListAttachmentRoutingPolicyAssociationsCommandInput,
  ListAttachmentRoutingPolicyAssociationsCommandOutput,
} from "../commands/ListAttachmentRoutingPolicyAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachmentRoutingPolicyAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: ListAttachmentRoutingPolicyAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachmentRoutingPolicyAssociationsCommandOutput, NonNullable<ListAttachmentRoutingPolicyAssociationsCommandOutput["AttachmentRoutingPolicyAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListAttachmentRoutingPolicyAssociationsCommandInput,
  ListAttachmentRoutingPolicyAssociationsCommandOutput,
  NonNullable<ListAttachmentRoutingPolicyAssociationsCommandOutput["AttachmentRoutingPolicyAssociations"]>[number]
>(NetworkManagerClient, ListAttachmentRoutingPolicyAssociationsCommand, "NextToken", "NextToken", "MaxResults", "AttachmentRoutingPolicyAssociations");
