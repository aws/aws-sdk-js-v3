// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRoleAliasesCommand,
  ListRoleAliasesCommandInput,
  ListRoleAliasesCommandOutput,
} from "../commands/ListRoleAliasesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoleAliases: (
  config: IoTPaginationConfiguration,
  input: ListRoleAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoleAliasesCommandOutput, NonNullable<ListRoleAliasesCommandOutput["roleAliases"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListRoleAliasesCommandInput,
  ListRoleAliasesCommandOutput,
  NonNullable<ListRoleAliasesCommandOutput["roleAliases"]>[number]
>(IoTClient, ListRoleAliasesCommand, "marker", "nextMarker", "pageSize", "roleAliases");
