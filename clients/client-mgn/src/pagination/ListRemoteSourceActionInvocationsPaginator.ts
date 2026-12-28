// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRemoteSourceActionInvocationsCommand,
  ListRemoteSourceActionInvocationsCommandInput,
  ListRemoteSourceActionInvocationsCommandOutput,
} from "../commands/ListRemoteSourceActionInvocationsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRemoteSourceActionInvocations: (
  config: MgnPaginationConfiguration,
  input: ListRemoteSourceActionInvocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRemoteSourceActionInvocationsCommandOutput, NonNullable<ListRemoteSourceActionInvocationsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListRemoteSourceActionInvocationsCommandInput,
  ListRemoteSourceActionInvocationsCommandOutput,
  NonNullable<ListRemoteSourceActionInvocationsCommandOutput["items"]>[number]
>(MgnClient, ListRemoteSourceActionInvocationsCommand, "nextToken", "nextToken", "maxResults", "items");
