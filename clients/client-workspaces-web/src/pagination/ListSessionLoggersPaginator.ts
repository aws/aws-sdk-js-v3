// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionLoggersCommand,
  ListSessionLoggersCommandInput,
  ListSessionLoggersCommandOutput,
} from "../commands/ListSessionLoggersCommand";
import { WorkSpacesWebClient } from "../WorkSpacesWebClient";
import type { WorkSpacesWebPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessionLoggers: (
  config: WorkSpacesWebPaginationConfiguration,
  input: ListSessionLoggersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionLoggersCommandOutput, NonNullable<ListSessionLoggersCommandOutput["sessionLoggers"]>[number]> = createPaginator<
  WorkSpacesWebPaginationConfiguration,
  ListSessionLoggersCommandInput,
  ListSessionLoggersCommandOutput,
  NonNullable<ListSessionLoggersCommandOutput["sessionLoggers"]>[number]
>(WorkSpacesWebClient, ListSessionLoggersCommand, "nextToken", "nextToken", "maxResults", "sessionLoggers");
