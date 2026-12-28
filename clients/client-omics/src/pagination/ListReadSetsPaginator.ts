// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReadSetsCommand,
  ListReadSetsCommandInput,
  ListReadSetsCommandOutput,
} from "../commands/ListReadSetsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReadSets: (
  config: OmicsPaginationConfiguration,
  input: ListReadSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReadSetsCommandOutput, NonNullable<ListReadSetsCommandOutput["readSets"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReadSetsCommandInput,
  ListReadSetsCommandOutput,
  NonNullable<ListReadSetsCommandOutput["readSets"]>[number]
>(OmicsClient, ListReadSetsCommand, "nextToken", "nextToken", "maxResults", "readSets");
