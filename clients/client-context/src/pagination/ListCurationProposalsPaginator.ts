// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListCurationProposalsCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListCurationProposalsCommandInput,
  ListCurationProposalsCommandOutput
>(ContextClient, ListCurationProposalsCommand, "nextToken", "nextToken", "maxResults");
