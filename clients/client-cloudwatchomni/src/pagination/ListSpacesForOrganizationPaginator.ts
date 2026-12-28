// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListSpacesForOrganizationCommand,
  ListSpacesForOrganizationCommandInput,
  ListSpacesForOrganizationCommandOutput,
} from "../commands/ListSpacesForOrganizationCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpacesForOrganization: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListSpacesForOrganizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpacesForOrganizationCommandOutput, NonNullable<ListSpacesForOrganizationCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListSpacesForOrganizationCommandInput,
  ListSpacesForOrganizationCommandOutput,
  NonNullable<ListSpacesForOrganizationCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListSpacesForOrganizationCommand, "nextToken", "nextToken", "maxResults", "items");
