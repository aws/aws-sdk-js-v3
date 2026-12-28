// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobParameterDefinitionsCommand,
  ListJobParameterDefinitionsCommandInput,
  ListJobParameterDefinitionsCommandOutput,
} from "../commands/ListJobParameterDefinitionsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobParameterDefinitions: (
  config: DeadlinePaginationConfiguration,
  input: ListJobParameterDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobParameterDefinitionsCommandOutput, NonNullable<ListJobParameterDefinitionsCommandOutput["jobParameterDefinitions"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListJobParameterDefinitionsCommandInput,
  ListJobParameterDefinitionsCommandOutput,
  NonNullable<ListJobParameterDefinitionsCommandOutput["jobParameterDefinitions"]>[number]
>(DeadlineClient, ListJobParameterDefinitionsCommand, "nextToken", "nextToken", "maxResults", "jobParameterDefinitions");
