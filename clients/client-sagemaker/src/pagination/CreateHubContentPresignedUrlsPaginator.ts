// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  CreateHubContentPresignedUrlsCommand,
  CreateHubContentPresignedUrlsCommandInput,
  CreateHubContentPresignedUrlsCommandOutput,
} from "../commands/CreateHubContentPresignedUrlsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateCreateHubContentPresignedUrls: (
  config: SageMakerPaginationConfiguration,
  input: CreateHubContentPresignedUrlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<CreateHubContentPresignedUrlsCommandOutput, NonNullable<CreateHubContentPresignedUrlsCommandOutput["AuthorizedUrlConfigs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  CreateHubContentPresignedUrlsCommandInput,
  CreateHubContentPresignedUrlsCommandOutput,
  NonNullable<CreateHubContentPresignedUrlsCommandOutput["AuthorizedUrlConfigs"]>[number]
>(SageMakerClient, CreateHubContentPresignedUrlsCommand, "NextToken", "NextToken", "MaxResults", "AuthorizedUrlConfigs");
