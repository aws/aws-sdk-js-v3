// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRulesCommand, ListRulesCommandInput, ListRulesCommandOutput } from "../commands/ListRulesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRules: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["rules"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListRulesCommandInput,
  ListRulesCommandOutput,
  NonNullable<ListRulesCommandOutput["rules"]>[number]
>(NetworkSecurityManagerClient, ListRulesCommand, "nextToken", "nextToken", "maxResults", "rules");
