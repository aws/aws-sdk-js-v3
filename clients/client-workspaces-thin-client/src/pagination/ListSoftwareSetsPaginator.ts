// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSoftwareSetsCommand,
  ListSoftwareSetsCommandInput,
  ListSoftwareSetsCommandOutput,
} from "../commands/ListSoftwareSetsCommand";
import { WorkSpacesThinClientClient } from "../WorkSpacesThinClientClient";
import type { WorkSpacesThinClientPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSoftwareSets: (
  config: WorkSpacesThinClientPaginationConfiguration,
  input: ListSoftwareSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSoftwareSetsCommandOutput, NonNullable<ListSoftwareSetsCommandOutput["softwareSets"]>[number]> = createPaginator<
  WorkSpacesThinClientPaginationConfiguration,
  ListSoftwareSetsCommandInput,
  ListSoftwareSetsCommandOutput,
  NonNullable<ListSoftwareSetsCommandOutput["softwareSets"]>[number]
>(WorkSpacesThinClientClient, ListSoftwareSetsCommand, "nextToken", "nextToken", "maxResults", "softwareSets");
