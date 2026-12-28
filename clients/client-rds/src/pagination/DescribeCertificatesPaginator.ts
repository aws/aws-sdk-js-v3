// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCertificatesCommand,
  DescribeCertificatesCommandInput,
  DescribeCertificatesCommandOutput,
} from "../commands/DescribeCertificatesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCertificates: (
  config: RDSPaginationConfiguration,
  input: DescribeCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCertificatesCommandOutput, NonNullable<DescribeCertificatesCommandOutput["Certificates"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeCertificatesCommandInput,
  DescribeCertificatesCommandOutput,
  NonNullable<DescribeCertificatesCommandOutput["Certificates"]>[number]
>(RDSClient, DescribeCertificatesCommand, "Marker", "Marker", "MaxRecords", "Certificates");
