// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementsCommand,
  ListAgreementsCommandInput,
  ListAgreementsCommandOutput,
} from "../commands/ListAgreementsCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreements: (
  config: TransferPaginationConfiguration,
  input: ListAgreementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementsCommandOutput, NonNullable<ListAgreementsCommandOutput["Agreements"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListAgreementsCommandInput,
  ListAgreementsCommandOutput,
  NonNullable<ListAgreementsCommandOutput["Agreements"]>[number]
>(TransferClient, ListAgreementsCommand, "NextToken", "NextToken", "MaxResults", "Agreements");
