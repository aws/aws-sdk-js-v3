// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMicrovmImageVersionsCommand,
  ListMicrovmImageVersionsCommandInput,
  ListMicrovmImageVersionsCommandOutput,
} from "../commands/ListMicrovmImageVersionsCommand";
import { LambdaMicrovmsClient } from "../LambdaMicrovmsClient";
import type { LambdaMicrovmsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrovmImageVersions: (
  config: LambdaMicrovmsPaginationConfiguration,
  input: ListMicrovmImageVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrovmImageVersionsCommandOutput, NonNullable<ListMicrovmImageVersionsCommandOutput["items"]>[number]> = createPaginator<
  LambdaMicrovmsPaginationConfiguration,
  ListMicrovmImageVersionsCommandInput,
  ListMicrovmImageVersionsCommandOutput,
  NonNullable<ListMicrovmImageVersionsCommandOutput["items"]>[number]
>(LambdaMicrovmsClient, ListMicrovmImageVersionsCommand, "nextToken", "nextToken", "maxResults", "items");
