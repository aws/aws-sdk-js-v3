// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCidrCollectionsCommand,
  ListCidrCollectionsCommandInput,
  ListCidrCollectionsCommandOutput,
} from "../commands/ListCidrCollectionsCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCidrCollections: (
  config: Route53PaginationConfiguration,
  input: ListCidrCollectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCidrCollectionsCommandOutput, NonNullable<ListCidrCollectionsCommandOutput["CidrCollections"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListCidrCollectionsCommandInput,
  ListCidrCollectionsCommandOutput,
  NonNullable<ListCidrCollectionsCommandOutput["CidrCollections"]>[number]
>(Route53Client, ListCidrCollectionsCommand, "NextToken", "NextToken", "MaxResults", "CidrCollections");
