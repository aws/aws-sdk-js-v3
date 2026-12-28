// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUploadJobsCommand,
  ListUploadJobsCommandInput,
  ListUploadJobsCommandOutput,
} from "../commands/ListUploadJobsCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUploadJobs: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListUploadJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUploadJobsCommandOutput, NonNullable<ListUploadJobsCommandOutput["Items"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListUploadJobsCommandInput,
  ListUploadJobsCommandOutput,
  NonNullable<ListUploadJobsCommandOutput["Items"]>[number]
>(CustomerProfilesClient, ListUploadJobsCommand, "NextToken", "NextToken", "MaxResults", "Items");
