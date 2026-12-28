// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachmentNatConfigurationsCommand,
  ListAttachmentNatConfigurationsCommandInput,
  ListAttachmentNatConfigurationsCommandOutput,
} from "../commands/ListAttachmentNatConfigurationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachmentNatConfigurations: (
  config: NetworkManagerPaginationConfiguration,
  input: ListAttachmentNatConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachmentNatConfigurationsCommandOutput, NonNullable<ListAttachmentNatConfigurationsCommandOutput["AttachmentNatConfigurations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListAttachmentNatConfigurationsCommandInput,
  ListAttachmentNatConfigurationsCommandOutput,
  NonNullable<ListAttachmentNatConfigurationsCommandOutput["AttachmentNatConfigurations"]>[number]
>(NetworkManagerClient, ListAttachmentNatConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "AttachmentNatConfigurations");
