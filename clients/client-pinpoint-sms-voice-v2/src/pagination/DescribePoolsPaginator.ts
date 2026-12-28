// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePoolsCommand,
  DescribePoolsCommandInput,
  DescribePoolsCommandOutput,
} from "../commands/DescribePoolsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePools: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribePoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePoolsCommandOutput, NonNullable<DescribePoolsCommandOutput["Pools"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribePoolsCommandInput,
  DescribePoolsCommandOutput,
  NonNullable<DescribePoolsCommandOutput["Pools"]>[number]
>(PinpointSMSVoiceV2Client, DescribePoolsCommand, "NextToken", "NextToken", "MaxResults", "Pools");
