// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementsCommand,
  ListAgreementsCommandInput,
  ListAgreementsCommandOutput,
} from "../commands/ListAgreementsCommand";
import { EndUserMessagingClient } from "../EndUserMessagingClient";
import type { EndUserMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreements: (
  config: EndUserMessagingPaginationConfiguration,
  input: ListAgreementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementsCommandOutput, NonNullable<ListAgreementsCommandOutput["agreements"]>[number]> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListAgreementsCommandInput,
  ListAgreementsCommandOutput,
  NonNullable<ListAgreementsCommandOutput["agreements"]>[number]
>(EndUserMessagingClient, ListAgreementsCommand, "nextToken", "nextToken", "maxResults", "agreements");
