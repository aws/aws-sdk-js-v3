// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import { ListAppsCommand, ListAppsCommandInput, ListAppsCommandOutput } from "../commands/ListAppsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApps: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["Apps"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListAppsCommandInput,
  ListAppsCommandOutput,
  NonNullable<ListAppsCommandOutput["Apps"]>[number]
>(AmplifyGen3Client, ListAppsCommand, "NextToken", "NextToken", "MaxResults", "Apps");
