// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListBusinessPlanAttachmentsCommandOutput, NonNullable<ListBusinessPlanAttachmentsCommandOutput["AttachmentSummaryList"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanAttachmentsCommandInput,
  ListBusinessPlanAttachmentsCommandOutput,
  NonNullable<ListBusinessPlanAttachmentsCommandOutput["AttachmentSummaryList"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlanAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "AttachmentSummaryList");
