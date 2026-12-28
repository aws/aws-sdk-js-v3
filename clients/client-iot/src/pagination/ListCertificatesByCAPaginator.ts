// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCertificatesByCACommand,
  ListCertificatesByCACommandInput,
  ListCertificatesByCACommandOutput,
} from "../commands/ListCertificatesByCACommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificatesByCA: (
  config: IoTPaginationConfiguration,
  input: ListCertificatesByCACommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificatesByCACommandOutput, NonNullable<ListCertificatesByCACommandOutput["certificates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListCertificatesByCACommandInput,
  ListCertificatesByCACommandOutput,
  NonNullable<ListCertificatesByCACommandOutput["certificates"]>[number]
>(IoTClient, ListCertificatesByCACommand, "marker", "nextMarker", "pageSize", "certificates");
