// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExperimentsCommand,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput,
} from "../commands/ListExperimentsCommand";
import { FisClient } from "../FisClient";
import type { FisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperiments: (
  config: FisPaginationConfiguration,
  input: ListExperimentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentsCommandOutput, NonNullable<ListExperimentsCommandOutput["experiments"]>[number]> = createPaginator<
  FisPaginationConfiguration,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput,
  NonNullable<ListExperimentsCommandOutput["experiments"]>[number]
>(FisClient, ListExperimentsCommand, "nextToken", "nextToken", "maxResults", "experiments");
