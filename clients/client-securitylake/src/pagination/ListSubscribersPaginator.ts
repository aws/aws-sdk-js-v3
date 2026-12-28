// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscribersCommand,
  ListSubscribersCommandInput,
  ListSubscribersCommandOutput,
} from "../commands/ListSubscribersCommand";
import { SecurityLakeClient } from "../SecurityLakeClient";
import type { SecurityLakePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscribers: (
  config: SecurityLakePaginationConfiguration,
  input: ListSubscribersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscribersCommandOutput, NonNullable<ListSubscribersCommandOutput["subscribers"]>[number]> = createPaginator<
  SecurityLakePaginationConfiguration,
  ListSubscribersCommandInput,
  ListSubscribersCommandOutput,
  NonNullable<ListSubscribersCommandOutput["subscribers"]>[number]
>(SecurityLakeClient, ListSubscribersCommand, "nextToken", "nextToken", "maxResults", "subscribers");
