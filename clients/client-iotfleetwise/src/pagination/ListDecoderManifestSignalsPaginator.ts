// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDecoderManifestSignalsCommand,
  ListDecoderManifestSignalsCommandInput,
  ListDecoderManifestSignalsCommandOutput,
} from "../commands/ListDecoderManifestSignalsCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDecoderManifestSignals: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListDecoderManifestSignalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDecoderManifestSignalsCommandOutput, NonNullable<ListDecoderManifestSignalsCommandOutput["signalDecoders"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListDecoderManifestSignalsCommandInput,
  ListDecoderManifestSignalsCommandOutput,
  NonNullable<ListDecoderManifestSignalsCommandOutput["signalDecoders"]>[number]
>(IoTFleetWiseClient, ListDecoderManifestSignalsCommand, "nextToken", "nextToken", "maxResults", "signalDecoders");
