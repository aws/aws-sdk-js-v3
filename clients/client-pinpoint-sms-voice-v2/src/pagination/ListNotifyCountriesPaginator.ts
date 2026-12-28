// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotifyCountriesCommand,
  ListNotifyCountriesCommandInput,
  ListNotifyCountriesCommandOutput,
} from "../commands/ListNotifyCountriesCommand";
import { PinpointSMSVoiceV2Client } from "../PinpointSMSVoiceV2Client";
import type { PinpointSMSVoiceV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotifyCountries: (
  config: PinpointSMSVoiceV2PaginationConfiguration,
  input: ListNotifyCountriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotifyCountriesCommandOutput, NonNullable<ListNotifyCountriesCommandOutput["NotifyCountries"]>[number]> = createPaginator<
  PinpointSMSVoiceV2PaginationConfiguration,
  ListNotifyCountriesCommandInput,
  ListNotifyCountriesCommandOutput,
  NonNullable<ListNotifyCountriesCommandOutput["NotifyCountries"]>[number]
>(PinpointSMSVoiceV2Client, ListNotifyCountriesCommand, "NextToken", "NextToken", "MaxResults", "NotifyCountries");
