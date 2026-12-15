// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListEnvironmentVariablesCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListEnvironmentVariablesCommandInput,
  ListEnvironmentVariablesCommandOutput
>(AmplifyGen3Client, ListEnvironmentVariablesCommand, "NextToken", "NextToken", "MaxResults");
