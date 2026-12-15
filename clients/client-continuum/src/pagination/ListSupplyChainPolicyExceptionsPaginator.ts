// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListSupplyChainPolicyExceptionsCommandOutput> = createPaginator<
  ContinuumPaginationConfiguration,
  ListSupplyChainPolicyExceptionsCommandInput,
  ListSupplyChainPolicyExceptionsCommandOutput
>(ContinuumClient, ListSupplyChainPolicyExceptionsCommand, "nextToken", "nextToken", "maxResults");
