// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListArchiveExportsCommand,
  ListArchiveExportsCommandInput,
  ListArchiveExportsCommandOutput,
} from "../commands/ListArchiveExportsCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArchiveExports: (
  config: MailManagerPaginationConfiguration,
  input: ListArchiveExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArchiveExportsCommandOutput, NonNullable<ListArchiveExportsCommandOutput["Exports"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListArchiveExportsCommandInput,
  ListArchiveExportsCommandOutput,
  NonNullable<ListArchiveExportsCommandOutput["Exports"]>[number]
>(MailManagerClient, ListArchiveExportsCommand, "NextToken", "NextToken", "PageSize", "Exports");
