// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCACertificatesCommand,
  ListCACertificatesCommandInput,
  ListCACertificatesCommandOutput,
} from "../commands/ListCACertificatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCACertificates: (
  config: IoTPaginationConfiguration,
  input: ListCACertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCACertificatesCommandOutput, NonNullable<ListCACertificatesCommandOutput["certificates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListCACertificatesCommandInput,
  ListCACertificatesCommandOutput,
  NonNullable<ListCACertificatesCommandOutput["certificates"]>[number]
>(IoTClient, ListCACertificatesCommand, "marker", "nextMarker", "pageSize", "certificates");
