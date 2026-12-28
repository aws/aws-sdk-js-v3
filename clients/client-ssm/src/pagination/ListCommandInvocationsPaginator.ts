// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommandInvocationsCommand,
  ListCommandInvocationsCommandInput,
  ListCommandInvocationsCommandOutput,
} from "../commands/ListCommandInvocationsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommandInvocations: (
  config: SSMPaginationConfiguration,
  input: ListCommandInvocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommandInvocationsCommandOutput, NonNullable<ListCommandInvocationsCommandOutput["CommandInvocations"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListCommandInvocationsCommandInput,
  ListCommandInvocationsCommandOutput,
  NonNullable<ListCommandInvocationsCommandOutput["CommandInvocations"]>[number]
>(SSMClient, ListCommandInvocationsCommand, "NextToken", "NextToken", "MaxResults", "CommandInvocations");
