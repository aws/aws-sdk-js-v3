// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaskTemplatesCommand,
  ListTaskTemplatesCommandInput,
  ListTaskTemplatesCommandOutput,
} from "../commands/ListTaskTemplatesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaskTemplates: (
  config: ConnectPaginationConfiguration,
  input: ListTaskTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaskTemplatesCommandOutput, NonNullable<ListTaskTemplatesCommandOutput["TaskTemplates"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListTaskTemplatesCommandInput,
  ListTaskTemplatesCommandOutput,
  NonNullable<ListTaskTemplatesCommandOutput["TaskTemplates"]>[number]
>(ConnectClient, ListTaskTemplatesCommand, "NextToken", "NextToken", "MaxResults", "TaskTemplates");
