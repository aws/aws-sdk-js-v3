// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServerCertificatesCommand,
  ListServerCertificatesCommandInput,
  ListServerCertificatesCommandOutput,
} from "../commands/ListServerCertificatesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServerCertificates: (
  config: IAMPaginationConfiguration,
  input: ListServerCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServerCertificatesCommandOutput, NonNullable<ListServerCertificatesCommandOutput["ServerCertificateMetadataList"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListServerCertificatesCommandInput,
  ListServerCertificatesCommandOutput,
  NonNullable<ListServerCertificatesCommandOutput["ServerCertificateMetadataList"]>[number]
>(IAMClient, ListServerCertificatesCommand, "Marker", "Marker", "MaxItems", "ServerCertificateMetadataList");
