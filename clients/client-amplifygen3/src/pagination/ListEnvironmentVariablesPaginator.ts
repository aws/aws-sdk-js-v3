// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListEnvironmentVariablesCommand,
  ListEnvironmentVariablesCommandInput,
  ListEnvironmentVariablesCommandOutput,
} from "../commands/ListEnvironmentVariablesCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentVariables: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListEnvironmentVariablesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentVariablesCommandOutput, NonNullable<ListEnvironmentVariablesCommandOutput["EnvironmentVariables"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListEnvironmentVariablesCommandInput,
  ListEnvironmentVariablesCommandOutput,
  NonNullable<ListEnvironmentVariablesCommandOutput["EnvironmentVariables"]>[number]
>(AmplifyGen3Client, ListEnvironmentVariablesCommand, "NextToken", "NextToken", "MaxResults", "EnvironmentVariables");
