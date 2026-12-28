// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountPermissionsCommand,
  ListAccountPermissionsCommandInput,
  ListAccountPermissionsCommandOutput,
} from "../commands/ListAccountPermissionsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountPermissions: (
  config: Inspector2PaginationConfiguration,
  input: ListAccountPermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountPermissionsCommandOutput, NonNullable<ListAccountPermissionsCommandOutput["permissions"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListAccountPermissionsCommandInput,
  ListAccountPermissionsCommandOutput,
  NonNullable<ListAccountPermissionsCommandOutput["permissions"]>[number]
>(Inspector2Client, ListAccountPermissionsCommand, "nextToken", "nextToken", "maxResults", "permissions");
