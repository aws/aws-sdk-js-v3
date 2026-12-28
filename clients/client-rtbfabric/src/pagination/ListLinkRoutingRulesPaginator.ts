// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLinkRoutingRulesCommand,
  ListLinkRoutingRulesCommandInput,
  ListLinkRoutingRulesCommandOutput,
} from "../commands/ListLinkRoutingRulesCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinkRoutingRules: (
  config: RTBFabricPaginationConfiguration,
  input: ListLinkRoutingRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinkRoutingRulesCommandOutput, NonNullable<ListLinkRoutingRulesCommandOutput["rules"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListLinkRoutingRulesCommandInput,
  ListLinkRoutingRulesCommandOutput,
  NonNullable<ListLinkRoutingRulesCommandOutput["rules"]>[number]
>(RTBFabricClient, ListLinkRoutingRulesCommand, "nextToken", "nextToken", "maxResults", "rules");
