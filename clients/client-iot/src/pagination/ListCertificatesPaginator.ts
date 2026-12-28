// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCertificatesCommand,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
} from "../commands/ListCertificatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificates: (
  config: IoTPaginationConfiguration,
  input: ListCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["certificates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
  NonNullable<ListCertificatesCommandOutput["certificates"]>[number]
>(IoTClient, ListCertificatesCommand, "marker", "nextMarker", "pageSize", "certificates");
