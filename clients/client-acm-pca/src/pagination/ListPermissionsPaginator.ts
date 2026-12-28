// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMPCAClient } from "../ACMPCAClient";
import {
  ListPermissionsCommand,
  ListPermissionsCommandInput,
  ListPermissionsCommandOutput,
} from "../commands/ListPermissionsCommand";
import type { ACMPCAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissions: (
  config: ACMPCAPaginationConfiguration,
  input: ListPermissionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionsCommandOutput, NonNullable<ListPermissionsCommandOutput["Permissions"]>[number]> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListPermissionsCommandInput,
  ListPermissionsCommandOutput,
  NonNullable<ListPermissionsCommandOutput["Permissions"]>[number]
>(ACMPCAClient, ListPermissionsCommand, "NextToken", "NextToken", "MaxResults", "Permissions");
