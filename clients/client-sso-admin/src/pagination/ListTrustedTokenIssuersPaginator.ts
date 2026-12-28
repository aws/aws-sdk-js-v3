// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrustedTokenIssuersCommand,
  ListTrustedTokenIssuersCommandInput,
  ListTrustedTokenIssuersCommandOutput,
} from "../commands/ListTrustedTokenIssuersCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrustedTokenIssuers: (
  config: SSOAdminPaginationConfiguration,
  input: ListTrustedTokenIssuersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrustedTokenIssuersCommandOutput, NonNullable<ListTrustedTokenIssuersCommandOutput["TrustedTokenIssuers"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListTrustedTokenIssuersCommandInput,
  ListTrustedTokenIssuersCommandOutput,
  NonNullable<ListTrustedTokenIssuersCommandOutput["TrustedTokenIssuers"]>[number]
>(SSOAdminClient, ListTrustedTokenIssuersCommand, "NextToken", "NextToken", "MaxResults", "TrustedTokenIssuers");
