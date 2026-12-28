// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import { ListPlansCommand, ListPlansCommandInput, ListPlansCommandOutput } from "../commands/ListPlansCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlans: (
  config: AppMonetizationPaginationConfiguration,
  input: ListPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlansCommandOutput, NonNullable<ListPlansCommandOutput["plans"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListPlansCommandInput,
  ListPlansCommandOutput,
  NonNullable<ListPlansCommandOutput["plans"]>[number]
>(AppMonetizationClient, ListPlansCommand, "nextToken", "nextToken", "maxResults", "plans");
