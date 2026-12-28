// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdentitiesCommand,
  ListIdentitiesCommandInput,
  ListIdentitiesCommandOutput,
} from "../commands/ListIdentitiesCommand";
import { SESClient } from "../SESClient";
import type { SESPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentities: (
  config: SESPaginationConfiguration,
  input: ListIdentitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentitiesCommandOutput, NonNullable<ListIdentitiesCommandOutput["Identities"]>[number]> = createPaginator<
  SESPaginationConfiguration,
  ListIdentitiesCommandInput,
  ListIdentitiesCommandOutput,
  NonNullable<ListIdentitiesCommandOutput["Identities"]>[number]
>(SESClient, ListIdentitiesCommand, "NextToken", "NextToken", "MaxItems", "Identities");
