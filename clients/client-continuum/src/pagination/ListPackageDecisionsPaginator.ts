// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPackageDecisionsCommand,
  ListPackageDecisionsCommandInput,
  ListPackageDecisionsCommandOutput,
} from "../commands/ListPackageDecisionsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackageDecisions: (
  config: ContinuumPaginationConfiguration,
  input: ListPackageDecisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackageDecisionsCommandOutput, NonNullable<ListPackageDecisionsCommandOutput["decisions"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListPackageDecisionsCommandInput,
  ListPackageDecisionsCommandOutput,
  NonNullable<ListPackageDecisionsCommandOutput["decisions"]>[number]
>(ContinuumClient, ListPackageDecisionsCommand, "nextToken", "nextToken", "maxResults", "decisions");
