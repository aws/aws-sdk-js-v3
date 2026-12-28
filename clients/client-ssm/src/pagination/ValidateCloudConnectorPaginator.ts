// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ValidateCloudConnectorCommand,
  ValidateCloudConnectorCommandInput,
  ValidateCloudConnectorCommandOutput,
} from "../commands/ValidateCloudConnectorCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateValidateCloudConnector: (
  config: SSMPaginationConfiguration,
  input: ValidateCloudConnectorCommandInput,
  ...rest: any[]
) => ItemsPaginator<ValidateCloudConnectorCommandOutput, NonNullable<ValidateCloudConnectorCommandOutput["ValidationFindings"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ValidateCloudConnectorCommandInput,
  ValidateCloudConnectorCommandOutput,
  NonNullable<ValidateCloudConnectorCommandOutput["ValidationFindings"]>[number]
>(SSMClient, ValidateCloudConnectorCommand, "NextToken", "NextToken", "MaxResults", "ValidationFindings");
