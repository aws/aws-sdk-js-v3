// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import {
  ListCodegenJobsCommand,
  ListCodegenJobsCommandInput,
  ListCodegenJobsCommandOutput,
} from "../commands/ListCodegenJobsCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodegenJobs: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ListCodegenJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodegenJobsCommandOutput, NonNullable<ListCodegenJobsCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ListCodegenJobsCommandInput,
  ListCodegenJobsCommandOutput,
  NonNullable<ListCodegenJobsCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ListCodegenJobsCommand, "nextToken", "nextToken", "maxResults", "entities");
