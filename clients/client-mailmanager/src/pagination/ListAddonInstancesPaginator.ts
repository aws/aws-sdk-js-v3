// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAddonInstancesCommand,
  ListAddonInstancesCommandInput,
  ListAddonInstancesCommandOutput,
} from "../commands/ListAddonInstancesCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAddonInstances: (
  config: MailManagerPaginationConfiguration,
  input: ListAddonInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAddonInstancesCommandOutput, NonNullable<ListAddonInstancesCommandOutput["AddonInstances"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListAddonInstancesCommandInput,
  ListAddonInstancesCommandOutput,
  NonNullable<ListAddonInstancesCommandOutput["AddonInstances"]>[number]
>(MailManagerClient, ListAddonInstancesCommand, "NextToken", "NextToken", "PageSize", "AddonInstances");
