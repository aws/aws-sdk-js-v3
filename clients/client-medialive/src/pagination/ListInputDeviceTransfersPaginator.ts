// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInputDeviceTransfersCommand,
  ListInputDeviceTransfersCommandInput,
  ListInputDeviceTransfersCommandOutput,
} from "../commands/ListInputDeviceTransfersCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInputDeviceTransfers: (
  config: MediaLivePaginationConfiguration,
  input: ListInputDeviceTransfersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInputDeviceTransfersCommandOutput, NonNullable<ListInputDeviceTransfersCommandOutput["InputDeviceTransfers"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListInputDeviceTransfersCommandInput,
  ListInputDeviceTransfersCommandOutput,
  NonNullable<ListInputDeviceTransfersCommandOutput["InputDeviceTransfers"]>[number]
>(MediaLiveClient, ListInputDeviceTransfersCommand, "NextToken", "NextToken", "MaxResults", "InputDeviceTransfers");
