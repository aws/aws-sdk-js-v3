// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSenderIdsCommand,
  DescribeSenderIdsCommandInput,
  DescribeSenderIdsCommandOutput,
} from "../commands/DescribeSenderIdsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSenderIds: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: DescribeSenderIdsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSenderIdsCommandOutput, NonNullable<DescribeSenderIdsCommandOutput["SenderIds"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  DescribeSenderIdsCommandInput,
  DescribeSenderIdsCommandOutput,
  NonNullable<DescribeSenderIdsCommandOutput["SenderIds"]>[number]
>(PinpointSMSVoiceV2Client, DescribeSenderIdsCommand, "NextToken", "NextToken", "MaxResults", "SenderIds");
