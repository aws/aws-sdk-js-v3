// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityControlDefinitionsCommand,
  ListSecurityControlDefinitionsCommandInput,
  ListSecurityControlDefinitionsCommandOutput,
} from "../commands/ListSecurityControlDefinitionsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityControlDefinitions: (
  config: SecurityHubPaginationConfiguration,
  input: ListSecurityControlDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityControlDefinitionsCommandOutput, NonNullable<ListSecurityControlDefinitionsCommandOutput["SecurityControlDefinitions"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListSecurityControlDefinitionsCommandInput,
  ListSecurityControlDefinitionsCommandOutput,
  NonNullable<ListSecurityControlDefinitionsCommandOutput["SecurityControlDefinitions"]>[number]
>(SecurityHubClient, ListSecurityControlDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "SecurityControlDefinitions");
