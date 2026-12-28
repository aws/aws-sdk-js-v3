// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSupplyChainPolicyExceptionsCommand,
  ListSupplyChainPolicyExceptionsCommandInput,
  ListSupplyChainPolicyExceptionsCommandOutput,
} from "../commands/ListSupplyChainPolicyExceptionsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupplyChainPolicyExceptions: (
  config: ContinuumPaginationConfiguration,
  input: ListSupplyChainPolicyExceptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSupplyChainPolicyExceptionsCommandOutput, NonNullable<ListSupplyChainPolicyExceptionsCommandOutput["exceptions"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListSupplyChainPolicyExceptionsCommandInput,
  ListSupplyChainPolicyExceptionsCommandOutput,
  NonNullable<ListSupplyChainPolicyExceptionsCommandOutput["exceptions"]>[number]
>(ContinuumClient, ListSupplyChainPolicyExceptionsCommand, "nextToken", "nextToken", "maxResults", "exceptions");
