// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountSettingsCommand,
  ListAccountSettingsCommandInput,
  ListAccountSettingsCommandOutput,
} from "../commands/ListAccountSettingsCommand";
import { ECSClient } from "../ECSClient";
import type { ECSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountSettings: (
  config: ECSPaginationConfiguration,
  input: ListAccountSettingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountSettingsCommandOutput, NonNullable<ListAccountSettingsCommandOutput["settings"]>[number]> = createPaginator<
  ECSPaginationConfiguration,
  ListAccountSettingsCommandInput,
  ListAccountSettingsCommandOutput,
  NonNullable<ListAccountSettingsCommandOutput["settings"]>[number]
>(ECSClient, ListAccountSettingsCommand, "nextToken", "nextToken", "maxResults", "settings");
