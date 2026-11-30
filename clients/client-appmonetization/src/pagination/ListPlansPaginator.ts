// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListPlansCommandOutput> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListPlansCommandInput,
  ListPlansCommandOutput
>(AppMonetizationClient, ListPlansCommand, "nextToken", "nextToken", "maxResults");
