// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationProvidersCommand,
  ListApplicationProvidersCommandInput,
  ListApplicationProvidersCommandOutput,
} from "../commands/ListApplicationProvidersCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationProviders: (
  config: SSOAdminPaginationConfiguration,
  input: ListApplicationProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationProvidersCommandOutput, NonNullable<ListApplicationProvidersCommandOutput["ApplicationProviders"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListApplicationProvidersCommandInput,
  ListApplicationProvidersCommandOutput,
  NonNullable<ListApplicationProvidersCommandOutput["ApplicationProviders"]>[number]
>(SSOAdminClient, ListApplicationProvidersCommand, "NextToken", "NextToken", "MaxResults", "ApplicationProviders");
