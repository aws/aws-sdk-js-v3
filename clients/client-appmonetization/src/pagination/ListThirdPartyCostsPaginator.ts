// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import {
  ListThirdPartyCostsCommand,
  ListThirdPartyCostsCommandInput,
  ListThirdPartyCostsCommandOutput,
} from "../commands/ListThirdPartyCostsCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThirdPartyCosts: (
  config: AppMonetizationPaginationConfiguration,
  input: ListThirdPartyCostsCommandInput,
  ...rest: any[]
) => Paginator<ListThirdPartyCostsCommandOutput> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListThirdPartyCostsCommandInput,
  ListThirdPartyCostsCommandOutput
>(AppMonetizationClient, ListThirdPartyCostsCommand, "nextToken", "nextToken", "maxResults");
