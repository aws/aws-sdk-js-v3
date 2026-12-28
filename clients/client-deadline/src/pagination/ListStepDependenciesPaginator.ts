// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStepDependenciesCommand,
  ListStepDependenciesCommandInput,
  ListStepDependenciesCommandOutput,
} from "../commands/ListStepDependenciesCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStepDependencies: (
  config: DeadlinePaginationConfiguration,
  input: ListStepDependenciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStepDependenciesCommandOutput, NonNullable<ListStepDependenciesCommandOutput["dependencies"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListStepDependenciesCommandInput,
  ListStepDependenciesCommandOutput,
  NonNullable<ListStepDependenciesCommandOutput["dependencies"]>[number]
>(DeadlineClient, ListStepDependenciesCommand, "nextToken", "nextToken", "maxResults", "dependencies");
