// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListPackageDecisionsCommandOutput> = createPaginator<
  ContinuumPaginationConfiguration,
  ListPackageDecisionsCommandInput,
  ListPackageDecisionsCommandOutput
>(ContinuumClient, ListPackageDecisionsCommand, "nextToken", "nextToken", "maxResults");
