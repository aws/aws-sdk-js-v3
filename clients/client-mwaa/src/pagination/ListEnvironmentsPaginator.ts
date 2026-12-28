// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentsCommand,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
} from "../commands/ListEnvironmentsCommand";
import { MWAAClient } from "../MWAAClient";
import type { MWAAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironments: (
  config: MWAAPaginationConfiguration,
  input: ListEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentsCommandOutput, NonNullable<ListEnvironmentsCommandOutput["Environments"]>[number]> = createPaginator<
  MWAAPaginationConfiguration,
  ListEnvironmentsCommandInput,
  ListEnvironmentsCommandOutput,
  NonNullable<ListEnvironmentsCommandOutput["Environments"]>[number]
>(MWAAClient, ListEnvironmentsCommand, "NextToken", "NextToken", "MaxResults", "Environments");
