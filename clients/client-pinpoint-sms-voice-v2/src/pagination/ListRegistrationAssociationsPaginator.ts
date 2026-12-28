// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRegistrationAssociationsCommand,
  ListRegistrationAssociationsCommandInput,
  ListRegistrationAssociationsCommandOutput,
} from "../commands/ListRegistrationAssociationsCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistrationAssociations: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: ListRegistrationAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistrationAssociationsCommandOutput, NonNullable<ListRegistrationAssociationsCommandOutput["RegistrationAssociations"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  ListRegistrationAssociationsCommandInput,
  ListRegistrationAssociationsCommandOutput,
  NonNullable<ListRegistrationAssociationsCommandOutput["RegistrationAssociations"]>[number]
>(PinpointSMSVoiceV2Client, ListRegistrationAssociationsCommand, "NextToken", "NextToken", "MaxResults", "RegistrationAssociations");
