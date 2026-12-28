// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDecoderManifestNetworkInterfacesCommand,
  ListDecoderManifestNetworkInterfacesCommandInput,
  ListDecoderManifestNetworkInterfacesCommandOutput,
} from "../commands/ListDecoderManifestNetworkInterfacesCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDecoderManifestNetworkInterfaces: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListDecoderManifestNetworkInterfacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDecoderManifestNetworkInterfacesCommandOutput, NonNullable<ListDecoderManifestNetworkInterfacesCommandOutput["networkInterfaces"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListDecoderManifestNetworkInterfacesCommandInput,
  ListDecoderManifestNetworkInterfacesCommandOutput,
  NonNullable<ListDecoderManifestNetworkInterfacesCommandOutput["networkInterfaces"]>[number]
>(IoTFleetWiseClient, ListDecoderManifestNetworkInterfacesCommand, "nextToken", "nextToken", "maxResults", "networkInterfaces");
