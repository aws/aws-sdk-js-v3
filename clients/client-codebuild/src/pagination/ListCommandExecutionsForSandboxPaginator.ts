// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListCommandExecutionsForSandboxCommand,
  ListCommandExecutionsForSandboxCommandInput,
  ListCommandExecutionsForSandboxCommandOutput,
} from "../commands/ListCommandExecutionsForSandboxCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommandExecutionsForSandbox: (
  config: CodeBuildPaginationConfiguration,
  input: ListCommandExecutionsForSandboxCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommandExecutionsForSandboxCommandOutput, NonNullable<ListCommandExecutionsForSandboxCommandOutput["commandExecutions"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListCommandExecutionsForSandboxCommandInput,
  ListCommandExecutionsForSandboxCommandOutput,
  NonNullable<ListCommandExecutionsForSandboxCommandOutput["commandExecutions"]>[number]
>(CodeBuildClient, ListCommandExecutionsForSandboxCommand, "nextToken", "nextToken", "maxResults", "commandExecutions");
