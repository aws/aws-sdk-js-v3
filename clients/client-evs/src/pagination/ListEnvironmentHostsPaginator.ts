// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentHostsCommand,
  ListEnvironmentHostsCommandInput,
  ListEnvironmentHostsCommandOutput,
} from "../commands/ListEnvironmentHostsCommand";
import { EvsClient } from "../EvsClient";
import type { EvsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentHosts: (
  config: EvsPaginationConfiguration,
  input: ListEnvironmentHostsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentHostsCommandOutput, NonNullable<ListEnvironmentHostsCommandOutput["environmentHosts"]>[number]> = createPaginator<
  EvsPaginationConfiguration,
  ListEnvironmentHostsCommandInput,
  ListEnvironmentHostsCommandOutput,
  NonNullable<ListEnvironmentHostsCommandOutput["environmentHosts"]>[number]
>(EvsClient, ListEnvironmentHostsCommand, "nextToken", "nextToken", "maxResults", "environmentHosts");
