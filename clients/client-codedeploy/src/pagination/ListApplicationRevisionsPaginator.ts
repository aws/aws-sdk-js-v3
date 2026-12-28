// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeDeployClient } from "../CodeDeployClient";
import {
  ListApplicationRevisionsCommand,
  ListApplicationRevisionsCommandInput,
  ListApplicationRevisionsCommandOutput,
} from "../commands/ListApplicationRevisionsCommand";
import type { CodeDeployPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationRevisions: (
  config: CodeDeployPaginationConfiguration,
  input: ListApplicationRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationRevisionsCommandOutput, NonNullable<ListApplicationRevisionsCommandOutput["revisions"]>[number]> = createPaginator<
  CodeDeployPaginationConfiguration,
  ListApplicationRevisionsCommandInput,
  ListApplicationRevisionsCommandOutput,
  NonNullable<ListApplicationRevisionsCommandOutput["revisions"]>[number]
>(CodeDeployClient, ListApplicationRevisionsCommand, "nextToken", "nextToken", "", "revisions");
