// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOutgoingCertificatesCommand,
  ListOutgoingCertificatesCommandInput,
  ListOutgoingCertificatesCommandOutput,
} from "../commands/ListOutgoingCertificatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOutgoingCertificates: (
  config: IoTPaginationConfiguration,
  input: ListOutgoingCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOutgoingCertificatesCommandOutput, NonNullable<ListOutgoingCertificatesCommandOutput["outgoingCertificates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListOutgoingCertificatesCommandInput,
  ListOutgoingCertificatesCommandOutput,
  NonNullable<ListOutgoingCertificatesCommandOutput["outgoingCertificates"]>[number]
>(IoTClient, ListOutgoingCertificatesCommand, "marker", "nextMarker", "pageSize", "outgoingCertificates");
