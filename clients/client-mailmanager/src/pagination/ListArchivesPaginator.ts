// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListArchivesCommand,
  ListArchivesCommandInput,
  ListArchivesCommandOutput,
} from "../commands/ListArchivesCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArchives: (
  config: MailManagerPaginationConfiguration,
  input: ListArchivesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArchivesCommandOutput, NonNullable<ListArchivesCommandOutput["Archives"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListArchivesCommandInput,
  ListArchivesCommandOutput,
  NonNullable<ListArchivesCommandOutput["Archives"]>[number]
>(MailManagerClient, ListArchivesCommand, "NextToken", "NextToken", "PageSize", "Archives");
