// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListDomainAccessGrantsForOrganizationCommand,
  ListDomainAccessGrantsForOrganizationCommandInput,
  ListDomainAccessGrantsForOrganizationCommandOutput,
} from "../commands/ListDomainAccessGrantsForOrganizationCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainAccessGrantsForOrganization: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListDomainAccessGrantsForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainAccessGrantsForOrganizationCommandOutput, NonNullable<ListDomainAccessGrantsForOrganizationCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListDomainAccessGrantsForOrganizationCommandInput,
  ListDomainAccessGrantsForOrganizationCommandOutput,
  NonNullable<ListDomainAccessGrantsForOrganizationCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListDomainAccessGrantsForOrganizationCommand, "nextToken", "nextToken", "maxResults", "items");
