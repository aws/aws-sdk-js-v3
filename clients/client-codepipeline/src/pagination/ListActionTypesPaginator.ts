// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListActionTypesCommand,
  ListActionTypesCommandInput,
  ListActionTypesCommandOutput,
} from "../commands/ListActionTypesCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActionTypes: (
  config: CodePipelinePaginationConfiguration,
  input: ListActionTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionTypesCommandOutput, NonNullable<ListActionTypesCommandOutput["actionTypes"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListActionTypesCommandInput,
  ListActionTypesCommandOutput,
  NonNullable<ListActionTypesCommandOutput["actionTypes"]>[number]
>(CodePipelineClient, ListActionTypesCommand, "nextToken", "nextToken", "", "actionTypes");
