// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdentitySourcesCommand,
  ListIdentitySourcesCommandInput,
  ListIdentitySourcesCommandOutput,
} from "../commands/ListIdentitySourcesCommand";
import { MPAClient } from "../MPAClient";
import type { MPAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentitySources: (
  config: MPAPaginationConfiguration,
  input: ListIdentitySourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentitySourcesCommandOutput, NonNullable<ListIdentitySourcesCommandOutput["IdentitySources"]>[number]> = createPaginator<
  MPAPaginationConfiguration,
  ListIdentitySourcesCommandInput,
  ListIdentitySourcesCommandOutput,
  NonNullable<ListIdentitySourcesCommandOutput["IdentitySources"]>[number]
>(MPAClient, ListIdentitySourcesCommand, "NextToken", "NextToken", "MaxResults", "IdentitySources");
