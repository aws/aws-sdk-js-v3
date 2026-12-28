// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplatesCommand,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
} from "../commands/ListTemplatesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplates: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplatesCommandOutput, NonNullable<ListTemplatesCommandOutput["templates"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
  NonNullable<ListTemplatesCommandOutput["templates"]>[number]
>(NetworkSecurityManagerClient, ListTemplatesCommand, "nextToken", "nextToken", "maxResults", "templates");
