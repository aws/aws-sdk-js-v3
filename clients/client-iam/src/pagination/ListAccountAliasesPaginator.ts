// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountAliasesCommand,
  ListAccountAliasesCommandInput,
  ListAccountAliasesCommandOutput,
} from "../commands/ListAccountAliasesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAliases: (
  config: IAMPaginationConfiguration,
  input: ListAccountAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAliasesCommandOutput, NonNullable<ListAccountAliasesCommandOutput["AccountAliases"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListAccountAliasesCommandInput,
  ListAccountAliasesCommandOutput,
  NonNullable<ListAccountAliasesCommandOutput["AccountAliases"]>[number]
>(IAMClient, ListAccountAliasesCommand, "Marker", "Marker", "MaxItems", "AccountAliases");
