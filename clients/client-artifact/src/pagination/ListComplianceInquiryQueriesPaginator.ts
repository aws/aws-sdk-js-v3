// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ArtifactClient } from "../ArtifactClient";
import {
  ListComplianceInquiryQueriesCommand,
  ListComplianceInquiryQueriesCommandInput,
  ListComplianceInquiryQueriesCommandOutput,
} from "../commands/ListComplianceInquiryQueriesCommand";
import type { ArtifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComplianceInquiryQueries: (
  config: ArtifactPaginationConfiguration,
  input: ListComplianceInquiryQueriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComplianceInquiryQueriesCommandOutput, NonNullable<ListComplianceInquiryQueriesCommandOutput["queries"]>[number]> = createPaginator<
  ArtifactPaginationConfiguration,
  ListComplianceInquiryQueriesCommandInput,
  ListComplianceInquiryQueriesCommandOutput,
  NonNullable<ListComplianceInquiryQueriesCommandOutput["queries"]>[number]
>(ArtifactClient, ListComplianceInquiryQueriesCommand, "nextToken", "nextToken", "maxResults", "queries");
