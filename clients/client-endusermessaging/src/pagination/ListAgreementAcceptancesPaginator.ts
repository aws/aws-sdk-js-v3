// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAgreementAcceptancesCommand,
  ListAgreementAcceptancesCommandInput,
  ListAgreementAcceptancesCommandOutput,
} from "../commands/ListAgreementAcceptancesCommand";
import { EndUserMessagingClient } from "../EndUserMessagingClient";
import type { EndUserMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgreementAcceptances: (
  config: EndUserMessagingPaginationConfiguration,
  input: ListAgreementAcceptancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgreementAcceptancesCommandOutput, NonNullable<ListAgreementAcceptancesCommandOutput["agreementAcceptances"]>[number]> = createPaginator<
  EndUserMessagingPaginationConfiguration,
  ListAgreementAcceptancesCommandInput,
  ListAgreementAcceptancesCommandOutput,
  NonNullable<ListAgreementAcceptancesCommandOutput["agreementAcceptances"]>[number]
>(EndUserMessagingClient, ListAgreementAcceptancesCommand, "nextToken", "nextToken", "maxResults", "agreementAcceptances");
