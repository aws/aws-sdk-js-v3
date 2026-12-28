// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListConnectionGroupsCommand,
  ListConnectionGroupsCommandInput,
  ListConnectionGroupsCommandOutput,
} from "../commands/ListConnectionGroupsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectionGroups: (
  config: CloudFrontPaginationConfiguration,
  input: ListConnectionGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionGroupsCommandOutput, NonNullable<ListConnectionGroupsCommandOutput["ConnectionGroups"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListConnectionGroupsCommandInput,
  ListConnectionGroupsCommandOutput,
  NonNullable<ListConnectionGroupsCommandOutput["ConnectionGroups"]>[number]
>(CloudFrontClient, ListConnectionGroupsCommand, "Marker", "NextMarker", "MaxItems", "ConnectionGroups");
