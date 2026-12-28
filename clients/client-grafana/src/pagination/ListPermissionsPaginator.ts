// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPermissionsCommand,
  ListPermissionsCommandInput,
  ListPermissionsCommandOutput,
} from "../commands/ListPermissionsCommand";
import { GrafanaClient } from "../GrafanaClient";
import type { GrafanaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissions: (
  config: GrafanaPaginationConfiguration,
  input: ListPermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionsCommandOutput, NonNullable<ListPermissionsCommandOutput["permissions"]>[number]> = createPaginator<
  GrafanaPaginationConfiguration,
  ListPermissionsCommandInput,
  ListPermissionsCommandOutput,
  NonNullable<ListPermissionsCommandOutput["permissions"]>[number]
>(GrafanaClient, ListPermissionsCommand, "nextToken", "nextToken", "maxResults", "permissions");
