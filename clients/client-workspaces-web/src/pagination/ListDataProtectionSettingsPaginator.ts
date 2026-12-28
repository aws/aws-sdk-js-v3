// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataProtectionSettingsCommand,
  ListDataProtectionSettingsCommandInput,
  ListDataProtectionSettingsCommandOutput,
} from "../commands/ListDataProtectionSettingsCommand";
import { WorkSpacesWebClient } from "../WorkSpacesWebClient";
import type { WorkSpacesWebPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataProtectionSettings: (
  config: WorkSpacesWebPaginationConfiguration,
  input: ListDataProtectionSettingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataProtectionSettingsCommandOutput, NonNullable<ListDataProtectionSettingsCommandOutput["dataProtectionSettings"]>[number]> = createPaginator<
  WorkSpacesWebPaginationConfiguration,
  ListDataProtectionSettingsCommandInput,
  ListDataProtectionSettingsCommandOutput,
  NonNullable<ListDataProtectionSettingsCommandOutput["dataProtectionSettings"]>[number]
>(WorkSpacesWebClient, ListDataProtectionSettingsCommand, "nextToken", "nextToken", "maxResults", "dataProtectionSettings");
