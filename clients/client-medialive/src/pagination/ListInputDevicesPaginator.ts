// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInputDevicesCommand,
  ListInputDevicesCommandInput,
  ListInputDevicesCommandOutput,
} from "../commands/ListInputDevicesCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInputDevices: (
  config: MediaLivePaginationConfiguration,
  input: ListInputDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInputDevicesCommandOutput, NonNullable<ListInputDevicesCommandOutput["InputDevices"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListInputDevicesCommandInput,
  ListInputDevicesCommandOutput,
  NonNullable<ListInputDevicesCommandOutput["InputDevices"]>[number]
>(MediaLiveClient, ListInputDevicesCommand, "NextToken", "NextToken", "MaxResults", "InputDevices");
