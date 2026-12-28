// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMicrovmsCommand,
  ListMicrovmsCommandInput,
  ListMicrovmsCommandOutput,
} from "../commands/ListMicrovmsCommand";
import { LambdaMicrovmsClient } from "../LambdaMicrovmsClient";
import type { LambdaMicrovmsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrovms: (
  config: LambdaMicrovmsPaginationConfiguration,
  input: ListMicrovmsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrovmsCommandOutput, NonNullable<ListMicrovmsCommandOutput["items"]>[number]> = createPaginator<
  LambdaMicrovmsPaginationConfiguration,
  ListMicrovmsCommandInput,
  ListMicrovmsCommandOutput,
  NonNullable<ListMicrovmsCommandOutput["items"]>[number]
>(LambdaMicrovmsClient, ListMicrovmsCommand, "nextToken", "nextToken", "maxResults", "items");
