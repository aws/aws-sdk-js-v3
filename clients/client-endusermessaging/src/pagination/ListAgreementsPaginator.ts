// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAgreementsCommandOutput> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListAgreementsCommandInput,
  ListAgreementsCommandOutput
>(EndUserMessagingClient, ListAgreementsCommand, "nextToken", "nextToken", "maxResults");
