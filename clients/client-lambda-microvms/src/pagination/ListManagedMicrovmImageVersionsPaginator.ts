// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedMicrovmImageVersionsCommand,
  ListManagedMicrovmImageVersionsCommandInput,
  ListManagedMicrovmImageVersionsCommandOutput,
} from "../commands/ListManagedMicrovmImageVersionsCommand";
import { LambdaMicrovmsClient } from "../LambdaMicrovmsClient";
import type { LambdaMicrovmsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedMicrovmImageVersions: (
  config: LambdaMicrovmsPaginationConfiguration,
  input: ListManagedMicrovmImageVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedMicrovmImageVersionsCommandOutput, NonNullable<ListManagedMicrovmImageVersionsCommandOutput["items"]>[number]> = createPaginator<
  LambdaMicrovmsPaginationConfiguration,
  ListManagedMicrovmImageVersionsCommandInput,
  ListManagedMicrovmImageVersionsCommandOutput,
  NonNullable<ListManagedMicrovmImageVersionsCommandOutput["items"]>[number]
>(LambdaMicrovmsClient, ListManagedMicrovmImageVersionsCommand, "nextToken", "nextToken", "maxResults", "items");
