// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudExtensionsClient } from "../CloudExtensionsClient";
import {
  ListProfilesCommand,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
} from "../commands/ListProfilesCommand";
import type { CloudExtensionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfiles: (
  config: CloudExtensionsPaginationConfiguration,
  input: ListProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["items"]>[number]> = createPaginator<
  CloudExtensionsPaginationConfiguration,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
  NonNullable<ListProfilesCommandOutput["items"]>[number]
>(CloudExtensionsClient, ListProfilesCommand, "nextToken", "nextToken", "maxResults", "items");
