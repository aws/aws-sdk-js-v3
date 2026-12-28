// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachedFilesConfigurationsCommand,
  ListAttachedFilesConfigurationsCommandInput,
  ListAttachedFilesConfigurationsCommandOutput,
} from "../commands/ListAttachedFilesConfigurationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachedFilesConfigurations: (
  config: ConnectPaginationConfiguration,
  input: ListAttachedFilesConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachedFilesConfigurationsCommandOutput, NonNullable<ListAttachedFilesConfigurationsCommandOutput["AttachedFilesConfigurations"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListAttachedFilesConfigurationsCommandInput,
  ListAttachedFilesConfigurationsCommandOutput,
  NonNullable<ListAttachedFilesConfigurationsCommandOutput["AttachedFilesConfigurations"]>[number]
>(ConnectClient, ListAttachedFilesConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "AttachedFilesConfigurations");
