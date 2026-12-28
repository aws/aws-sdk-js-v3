// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCurationProposalsCommand,
  ListCurationProposalsCommandInput,
  ListCurationProposalsCommandOutput,
} from "../commands/ListCurationProposalsCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCurationProposals: (
  config: ContextPaginationConfiguration,
  input: ListCurationProposalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCurationProposalsCommandOutput, NonNullable<ListCurationProposalsCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListCurationProposalsCommandInput,
  ListCurationProposalsCommandOutput,
  NonNullable<ListCurationProposalsCommandOutput["items"]>[number]
>(ContextClient, ListCurationProposalsCommand, "nextToken", "nextToken", "maxResults", "items");
