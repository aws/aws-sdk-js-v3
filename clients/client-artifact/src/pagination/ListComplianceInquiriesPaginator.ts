// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ArtifactClient } from "../ArtifactClient";
import {
  ListComplianceInquiriesCommand,
  ListComplianceInquiriesCommandInput,
  ListComplianceInquiriesCommandOutput,
} from "../commands/ListComplianceInquiriesCommand";
import type { ArtifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComplianceInquiries: (
  config: ArtifactPaginationConfiguration,
  input: ListComplianceInquiriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComplianceInquiriesCommandOutput, NonNullable<ListComplianceInquiriesCommandOutput["complianceInquiries"]>[number]> = createPaginator<
  ArtifactPaginationConfiguration,
  ListComplianceInquiriesCommandInput,
  ListComplianceInquiriesCommandOutput,
  NonNullable<ListComplianceInquiriesCommandOutput["complianceInquiries"]>[number]
>(ArtifactClient, ListComplianceInquiriesCommand, "nextToken", "nextToken", "maxResults", "complianceInquiries");
