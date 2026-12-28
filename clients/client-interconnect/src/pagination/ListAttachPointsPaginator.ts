// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachPointsCommand,
  ListAttachPointsCommandInput,
  ListAttachPointsCommandOutput,
} from "../commands/ListAttachPointsCommand";
import { InterconnectClient } from "../InterconnectClient";
import type { InterconnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachPoints: (
  config: InterconnectPaginationConfiguration,
  input: ListAttachPointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachPointsCommandOutput, NonNullable<ListAttachPointsCommandOutput["attachPoints"]>[number]> = createPaginator<
  InterconnectPaginationConfiguration,
  ListAttachPointsCommandInput,
  ListAttachPointsCommandOutput,
  NonNullable<ListAttachPointsCommandOutput["attachPoints"]>[number]
>(InterconnectClient, ListAttachPointsCommand, "nextToken", "nextToken", "maxResults", "attachPoints");
