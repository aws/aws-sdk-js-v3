// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCidrBlocksCommand,
  ListCidrBlocksCommandInput,
  ListCidrBlocksCommandOutput,
} from "../commands/ListCidrBlocksCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCidrBlocks: (
  config: Route53PaginationConfiguration,
  input: ListCidrBlocksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCidrBlocksCommandOutput, NonNullable<ListCidrBlocksCommandOutput["CidrBlocks"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListCidrBlocksCommandInput,
  ListCidrBlocksCommandOutput,
  NonNullable<ListCidrBlocksCommandOutput["CidrBlocks"]>[number]
>(Route53Client, ListCidrBlocksCommand, "NextToken", "NextToken", "MaxResults", "CidrBlocks");
