// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationGrantsCommand,
  ListApplicationGrantsCommandInput,
  ListApplicationGrantsCommandOutput,
} from "../commands/ListApplicationGrantsCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationGrants: (
  config: SSOAdminPaginationConfiguration,
  input: ListApplicationGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationGrantsCommandOutput, NonNullable<ListApplicationGrantsCommandOutput["Grants"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListApplicationGrantsCommandInput,
  ListApplicationGrantsCommandOutput,
  NonNullable<ListApplicationGrantsCommandOutput["Grants"]>[number]
>(SSOAdminClient, ListApplicationGrantsCommand, "NextToken", "NextToken", "", "Grants");
