// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeOptOutListsCommand,
  DescribeOptOutListsCommandInput,
  DescribeOptOutListsCommandOutput,
} from "../commands/DescribeOptOutListsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeOptOutLists: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeOptOutListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeOptOutListsCommandOutput, NonNullable<DescribeOptOutListsCommandOutput["OptOutLists"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeOptOutListsCommandInput,
  DescribeOptOutListsCommandOutput,
  NonNullable<DescribeOptOutListsCommandOutput["OptOutLists"]>[number]
>(PinpointSMSVoiceV2Client, DescribeOptOutListsCommand, "NextToken", "NextToken", "MaxResults", "OptOutLists");
