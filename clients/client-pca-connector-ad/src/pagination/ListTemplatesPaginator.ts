// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplatesCommand,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
} from "../commands/ListTemplatesCommand";
import { PcaConnectorAdClient } from "../PcaConnectorAdClient";
import type { PcaConnectorAdPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplates: (
  config: PcaConnectorAdPaginationConfiguration,
  input: ListTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplatesCommandOutput, NonNullable<ListTemplatesCommandOutput["Templates"]>[number]> = createPaginator<
  PcaConnectorAdPaginationConfiguration,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
  NonNullable<ListTemplatesCommandOutput["Templates"]>[number]
>(PcaConnectorAdClient, ListTemplatesCommand, "NextToken", "NextToken", "MaxResults", "Templates");
