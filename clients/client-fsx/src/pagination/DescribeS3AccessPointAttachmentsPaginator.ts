// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeS3AccessPointAttachmentsCommand,
  DescribeS3AccessPointAttachmentsCommandInput,
  DescribeS3AccessPointAttachmentsCommandOutput,
} from "../commands/DescribeS3AccessPointAttachmentsCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeS3AccessPointAttachments: (
  config: FSxPaginationConfiguration,
  input: DescribeS3AccessPointAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeS3AccessPointAttachmentsCommandOutput, NonNullable<DescribeS3AccessPointAttachmentsCommandOutput["S3AccessPointAttachments"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeS3AccessPointAttachmentsCommandInput,
  DescribeS3AccessPointAttachmentsCommandOutput,
  NonNullable<DescribeS3AccessPointAttachmentsCommandOutput["S3AccessPointAttachments"]>[number]
>(FSxClient, DescribeS3AccessPointAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "S3AccessPointAttachments");
