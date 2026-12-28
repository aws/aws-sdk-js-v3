// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentVlansCommand,
  ListEnvironmentVlansCommandInput,
  ListEnvironmentVlansCommandOutput,
} from "../commands/ListEnvironmentVlansCommand";
import { EvsClient } from "../EvsClient";
import type { EvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentVlans: (
  config: EvsPaginationConfiguration,
  input: ListEnvironmentVlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentVlansCommandOutput, NonNullable<ListEnvironmentVlansCommandOutput["environmentVlans"]>[number]> = createPaginator<
  EvsPaginationConfiguration,
  ListEnvironmentVlansCommandInput,
  ListEnvironmentVlansCommandOutput,
  NonNullable<ListEnvironmentVlansCommandOutput["environmentVlans"]>[number]
>(EvsClient, ListEnvironmentVlansCommand, "nextToken", "nextToken", "maxResults", "environmentVlans");
