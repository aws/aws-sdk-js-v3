// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAddonSubscriptionsCommand,
  ListAddonSubscriptionsCommandInput,
  ListAddonSubscriptionsCommandOutput,
} from "../commands/ListAddonSubscriptionsCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAddonSubscriptions: (
  config: MailManagerPaginationConfiguration,
  input: ListAddonSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAddonSubscriptionsCommandOutput, NonNullable<ListAddonSubscriptionsCommandOutput["AddonSubscriptions"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListAddonSubscriptionsCommandInput,
  ListAddonSubscriptionsCommandOutput,
  NonNullable<ListAddonSubscriptionsCommandOutput["AddonSubscriptions"]>[number]
>(MailManagerClient, ListAddonSubscriptionsCommand, "NextToken", "NextToken", "PageSize", "AddonSubscriptions");
