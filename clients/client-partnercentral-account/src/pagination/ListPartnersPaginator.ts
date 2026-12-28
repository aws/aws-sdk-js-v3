// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPartnersCommand,
  ListPartnersCommandInput,
  ListPartnersCommandOutput,
} from "../commands/ListPartnersCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPartners: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListPartnersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPartnersCommandOutput, NonNullable<ListPartnersCommandOutput["PartnerSummaryList"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListPartnersCommandInput,
  ListPartnersCommandOutput,
  NonNullable<ListPartnersCommandOutput["PartnerSummaryList"]>[number]
>(PartnerCentralAccountClient, ListPartnersCommand, "NextToken", "NextToken", "", "PartnerSummaryList");
