// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateGroupAccessControlEntriesCommand,
  ListTemplateGroupAccessControlEntriesCommandInput,
  ListTemplateGroupAccessControlEntriesCommandOutput,
} from "../commands/ListTemplateGroupAccessControlEntriesCommand";
import { PcaConnectorAdClient } from "../PcaConnectorAdClient";
import type { PcaConnectorAdPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateGroupAccessControlEntries: (
  config: PcaConnectorAdPaginationConfiguration,
  input: ListTemplateGroupAccessControlEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateGroupAccessControlEntriesCommandOutput, NonNullable<ListTemplateGroupAccessControlEntriesCommandOutput["AccessControlEntries"]>[number]> = createPaginator<
  PcaConnectorAdPaginationConfiguration,
  ListTemplateGroupAccessControlEntriesCommandInput,
  ListTemplateGroupAccessControlEntriesCommandOutput,
  NonNullable<ListTemplateGroupAccessControlEntriesCommandOutput["AccessControlEntries"]>[number]
>(PcaConnectorAdClient, ListTemplateGroupAccessControlEntriesCommand, "NextToken", "NextToken", "MaxResults", "AccessControlEntries");
