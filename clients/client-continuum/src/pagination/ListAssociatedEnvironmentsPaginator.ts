// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedEnvironmentsCommand,
  ListAssociatedEnvironmentsCommandInput,
  ListAssociatedEnvironmentsCommandOutput,
} from "../commands/ListAssociatedEnvironmentsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedEnvironments: (
  config: ContinuumPaginationConfiguration,
  input: ListAssociatedEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedEnvironmentsCommandOutput, NonNullable<ListAssociatedEnvironmentsCommandOutput["associatedEnvironments"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListAssociatedEnvironmentsCommandInput,
  ListAssociatedEnvironmentsCommandOutput,
  NonNullable<ListAssociatedEnvironmentsCommandOutput["associatedEnvironments"]>[number]
>(ContinuumClient, ListAssociatedEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "associatedEnvironments");
