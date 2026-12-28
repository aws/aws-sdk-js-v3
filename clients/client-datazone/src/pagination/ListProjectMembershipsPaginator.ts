// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectMembershipsCommand,
  ListProjectMembershipsCommandInput,
  ListProjectMembershipsCommandOutput,
} from "../commands/ListProjectMembershipsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjectMemberships: (
  config: DataZonePaginationConfiguration,
  input: ListProjectMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectMembershipsCommandOutput, NonNullable<ListProjectMembershipsCommandOutput["members"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListProjectMembershipsCommandInput,
  ListProjectMembershipsCommandOutput,
  NonNullable<ListProjectMembershipsCommandOutput["members"]>[number]
>(DataZoneClient, ListProjectMembershipsCommand, "nextToken", "nextToken", "maxResults", "members");
