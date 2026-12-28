// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSigningCertificatesCommand,
  ListSigningCertificatesCommandInput,
  ListSigningCertificatesCommandOutput,
} from "../commands/ListSigningCertificatesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSigningCertificates: (
  config: IAMPaginationConfiguration,
  input: ListSigningCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSigningCertificatesCommandOutput, NonNullable<ListSigningCertificatesCommandOutput["Certificates"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListSigningCertificatesCommandInput,
  ListSigningCertificatesCommandOutput,
  NonNullable<ListSigningCertificatesCommandOutput["Certificates"]>[number]
>(IAMClient, ListSigningCertificatesCommand, "Marker", "Marker", "MaxItems", "Certificates");
