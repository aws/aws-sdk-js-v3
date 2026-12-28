// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMicrovmImageBuildsCommand,
  ListMicrovmImageBuildsCommandInput,
  ListMicrovmImageBuildsCommandOutput,
} from "../commands/ListMicrovmImageBuildsCommand";
import { LambdaMicrovmsClient } from "../LambdaMicrovmsClient";
import type { LambdaMicrovmsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrovmImageBuilds: (
  config: LambdaMicrovmsPaginationConfiguration,
  input: ListMicrovmImageBuildsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrovmImageBuildsCommandOutput, NonNullable<ListMicrovmImageBuildsCommandOutput["items"]>[number]> = createPaginator<
  LambdaMicrovmsPaginationConfiguration,
  ListMicrovmImageBuildsCommandInput,
  ListMicrovmImageBuildsCommandOutput,
  NonNullable<ListMicrovmImageBuildsCommandOutput["items"]>[number]
>(LambdaMicrovmsClient, ListMicrovmImageBuildsCommand, "nextToken", "nextToken", "maxResults", "items");
