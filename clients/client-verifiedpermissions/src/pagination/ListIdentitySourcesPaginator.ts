// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdentitySourcesCommand,
  ListIdentitySourcesCommandInput,
  ListIdentitySourcesCommandOutput,
} from "../commands/ListIdentitySourcesCommand";
import { VerifiedPermissionsClient } from "../VerifiedPermissionsClient";
import type { VerifiedPermissionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentitySources: (
  config: VerifiedPermissionsPaginationConfiguration,
  input: ListIdentitySourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentitySourcesCommandOutput, NonNullable<ListIdentitySourcesCommandOutput["identitySources"]>[number]> = createPaginator<
  VerifiedPermissionsPaginationConfiguration,
  ListIdentitySourcesCommandInput,
  ListIdentitySourcesCommandOutput,
  NonNullable<ListIdentitySourcesCommandOutput["identitySources"]>[number]
>(VerifiedPermissionsClient, ListIdentitySourcesCommand, "nextToken", "nextToken", "maxResults", "identitySources");
