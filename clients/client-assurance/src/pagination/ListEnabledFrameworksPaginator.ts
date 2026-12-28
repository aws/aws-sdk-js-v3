// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListEnabledFrameworksCommand,
  ListEnabledFrameworksCommandInput,
  ListEnabledFrameworksCommandOutput,
} from "../commands/ListEnabledFrameworksCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnabledFrameworks: (
  config: AssurancePaginationConfiguration,
  input: ListEnabledFrameworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnabledFrameworksCommandOutput, NonNullable<ListEnabledFrameworksCommandOutput["enabledFrameworks"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListEnabledFrameworksCommandInput,
  ListEnabledFrameworksCommandOutput,
  NonNullable<ListEnabledFrameworksCommandOutput["enabledFrameworks"]>[number]
>(AssuranceClient, ListEnabledFrameworksCommand, "nextToken", "nextToken", "maxResults", "enabledFrameworks");
