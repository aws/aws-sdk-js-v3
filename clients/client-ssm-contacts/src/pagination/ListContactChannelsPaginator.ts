// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactChannelsCommand,
  ListContactChannelsCommandInput,
  ListContactChannelsCommandOutput,
} from "../commands/ListContactChannelsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactChannels: (
  config: SSMContactsPaginationConfiguration,
  input: ListContactChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactChannelsCommandOutput, NonNullable<ListContactChannelsCommandOutput["ContactChannels"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListContactChannelsCommandInput,
  ListContactChannelsCommandOutput,
  NonNullable<ListContactChannelsCommandOutput["ContactChannels"]>[number]
>(SSMContactsClient, ListContactChannelsCommand, "NextToken", "NextToken", "MaxResults", "ContactChannels");
