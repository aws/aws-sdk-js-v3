// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFormationClient } from "../CloudFormationClient";
import {
  ListChangeSetsCommand,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput,
} from "../commands/ListChangeSetsCommand";
import type { CloudFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChangeSets: (
  config: CloudFormationPaginationConfiguration,
  input: ListChangeSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChangeSetsCommandOutput, NonNullable<ListChangeSetsCommandOutput["Summaries"]>[number]> = createPaginator<
  CloudFormationPaginationConfiguration,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput,
  NonNullable<ListChangeSetsCommandOutput["Summaries"]>[number]
>(CloudFormationClient, ListChangeSetsCommand, "NextToken", "NextToken", "", "Summaries");
