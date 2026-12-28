// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessorsCommand,
  ListAccessorsCommandInput,
  ListAccessorsCommandOutput,
} from "../commands/ListAccessorsCommand";
import { ManagedBlockchainClient } from "../ManagedBlockchainClient";
import type { ManagedBlockchainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessors: (
  config: ManagedBlockchainPaginationConfiguration,
  input: ListAccessorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessorsCommandOutput, NonNullable<ListAccessorsCommandOutput["Accessors"]>[number]> = createPaginator<
  ManagedBlockchainPaginationConfiguration,
  ListAccessorsCommandInput,
  ListAccessorsCommandOutput,
  NonNullable<ListAccessorsCommandOutput["Accessors"]>[number]
>(ManagedBlockchainClient, ListAccessorsCommand, "NextToken", "NextToken", "MaxResults", "Accessors");
