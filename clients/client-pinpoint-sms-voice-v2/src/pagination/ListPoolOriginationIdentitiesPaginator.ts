// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPoolOriginationIdentitiesCommand,
  ListPoolOriginationIdentitiesCommandInput,
  ListPoolOriginationIdentitiesCommandOutput,
} from "../commands/ListPoolOriginationIdentitiesCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPoolOriginationIdentities: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: ListPoolOriginationIdentitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPoolOriginationIdentitiesCommandOutput, NonNullable<ListPoolOriginationIdentitiesCommandOutput["OriginationIdentities"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  ListPoolOriginationIdentitiesCommandInput,
  ListPoolOriginationIdentitiesCommandOutput,
  NonNullable<ListPoolOriginationIdentitiesCommandOutput["OriginationIdentities"]>[number]
>(PinpointSMSVoiceV2Client, ListPoolOriginationIdentitiesCommand, "NextToken", "NextToken", "MaxResults", "OriginationIdentities");
