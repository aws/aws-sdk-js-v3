// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListLegalHoldsCommand,
  ListLegalHoldsCommandInput,
  ListLegalHoldsCommandOutput,
} from "../commands/ListLegalHoldsCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLegalHolds: (
  config: BackupPaginationConfiguration,
  input: ListLegalHoldsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLegalHoldsCommandOutput, NonNullable<ListLegalHoldsCommandOutput["LegalHolds"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListLegalHoldsCommandInput,
  ListLegalHoldsCommandOutput,
  NonNullable<ListLegalHoldsCommandOutput["LegalHolds"]>[number]
>(BackupClient, ListLegalHoldsCommand, "NextToken", "NextToken", "MaxResults", "LegalHolds");
