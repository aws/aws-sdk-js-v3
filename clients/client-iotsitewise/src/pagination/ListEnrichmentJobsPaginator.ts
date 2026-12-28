// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnrichmentJobsCommand,
  ListEnrichmentJobsCommandInput,
  ListEnrichmentJobsCommandOutput,
} from "../commands/ListEnrichmentJobsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnrichmentJobs: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListEnrichmentJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnrichmentJobsCommandOutput, NonNullable<ListEnrichmentJobsCommandOutput["jobs"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListEnrichmentJobsCommandInput,
  ListEnrichmentJobsCommandOutput,
  NonNullable<ListEnrichmentJobsCommandOutput["jobs"]>[number]
>(IoTSiteWiseClient, ListEnrichmentJobsCommand, "nextToken", "nextToken", "maxResults", "jobs");
