// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactReferencesCommand,
  ListContactReferencesCommandInput,
  ListContactReferencesCommandOutput,
} from "../commands/ListContactReferencesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactReferences: (
  config: ConnectPaginationConfiguration,
  input: ListContactReferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactReferencesCommandOutput, NonNullable<ListContactReferencesCommandOutput["ReferenceSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactReferencesCommandInput,
  ListContactReferencesCommandOutput,
  NonNullable<ListContactReferencesCommandOutput["ReferenceSummaryList"]>[number]
>(ConnectClient, ListContactReferencesCommand, "NextToken", "NextToken", "", "ReferenceSummaryList");
