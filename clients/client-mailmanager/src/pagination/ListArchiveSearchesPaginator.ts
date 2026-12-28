// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListArchiveSearchesCommand,
  ListArchiveSearchesCommandInput,
  ListArchiveSearchesCommandOutput,
} from "../commands/ListArchiveSearchesCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArchiveSearches: (
  config: MailManagerPaginationConfiguration,
  input: ListArchiveSearchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArchiveSearchesCommandOutput, NonNullable<ListArchiveSearchesCommandOutput["Searches"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListArchiveSearchesCommandInput,
  ListArchiveSearchesCommandOutput,
  NonNullable<ListArchiveSearchesCommandOutput["Searches"]>[number]
>(MailManagerClient, ListArchiveSearchesCommand, "NextToken", "NextToken", "PageSize", "Searches");
