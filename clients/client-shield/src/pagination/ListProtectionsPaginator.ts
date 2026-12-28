// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProtectionsCommand,
  ListProtectionsCommandInput,
  ListProtectionsCommandOutput,
} from "../commands/ListProtectionsCommand";
import { ShieldClient } from "../ShieldClient";
import type { ShieldPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtections: (
  config: ShieldPaginationConfiguration,
  input: ListProtectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectionsCommandOutput, NonNullable<ListProtectionsCommandOutput["Protections"]>[number]> = createPaginator<
  ShieldPaginationConfiguration,
  ListProtectionsCommandInput,
  ListProtectionsCommandOutput,
  NonNullable<ListProtectionsCommandOutput["Protections"]>[number]
>(ShieldClient, ListProtectionsCommand, "NextToken", "NextToken", "MaxResults", "Protections");
