// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDirectoryRegistrationsCommand,
  ListDirectoryRegistrationsCommandInput,
  ListDirectoryRegistrationsCommandOutput,
} from "../commands/ListDirectoryRegistrationsCommand";
import { PcaConnectorAdClient } from "../PcaConnectorAdClient";
import type { PcaConnectorAdPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDirectoryRegistrations: (
  config: PcaConnectorAdPaginationConfiguration,
  input: ListDirectoryRegistrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDirectoryRegistrationsCommandOutput, NonNullable<ListDirectoryRegistrationsCommandOutput["DirectoryRegistrations"]>[number]> = createPaginator<
  PcaConnectorAdPaginationConfiguration,
  ListDirectoryRegistrationsCommandInput,
  ListDirectoryRegistrationsCommandOutput,
  NonNullable<ListDirectoryRegistrationsCommandOutput["DirectoryRegistrations"]>[number]
>(PcaConnectorAdClient, ListDirectoryRegistrationsCommand, "NextToken", "NextToken", "MaxResults", "DirectoryRegistrations");
