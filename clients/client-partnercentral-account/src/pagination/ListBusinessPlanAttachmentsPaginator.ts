// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListBusinessPlanAttachmentsCommand,
  ListBusinessPlanAttachmentsCommandInput,
  ListBusinessPlanAttachmentsCommandOutput,
} from "../commands/ListBusinessPlanAttachmentsCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlanAttachments: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlanAttachmentsCommandInput,
  ...rest: any[]
) => Paginator<ListBusinessPlanAttachmentsCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanAttachmentsCommandInput,
  ListBusinessPlanAttachmentsCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlanAttachmentsCommand, "NextToken", "NextToken", "MaxResults");
