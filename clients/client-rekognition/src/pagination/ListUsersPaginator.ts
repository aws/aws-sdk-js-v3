// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUsersCommand, ListUsersCommandInput, ListUsersCommandOutput } from "../commands/ListUsersCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsers: (
  config: RekognitionPaginationConfiguration,
  input: ListUsersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsersCommandOutput, NonNullable<ListUsersCommandOutput["Users"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  ListUsersCommandInput,
  ListUsersCommandOutput,
  NonNullable<ListUsersCommandOutput["Users"]>[number]
>(RekognitionClient, ListUsersCommand, "NextToken", "NextToken", "MaxResults", "Users");
