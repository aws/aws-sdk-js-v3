// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOrganizationalUnitsCommand,
  ListOrganizationalUnitsCommandInput,
  ListOrganizationalUnitsCommandOutput,
} from "../commands/ListOrganizationalUnitsCommand";
import { NotificationsClient } from "../NotificationsClient";
import type { NotificationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrganizationalUnits: (
  config: NotificationsPaginationConfiguration,
  input: ListOrganizationalUnitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrganizationalUnitsCommandOutput, NonNullable<ListOrganizationalUnitsCommandOutput["organizationalUnits"]>[number]> = createPaginator<
  NotificationsPaginationConfiguration,
  ListOrganizationalUnitsCommandInput,
  ListOrganizationalUnitsCommandOutput,
  NonNullable<ListOrganizationalUnitsCommandOutput["organizationalUnits"]>[number]
>(NotificationsClient, ListOrganizationalUnitsCommand, "nextToken", "nextToken", "maxResults", "organizationalUnits");
