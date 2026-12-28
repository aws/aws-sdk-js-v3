// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCertificatesCommand,
  DescribeCertificatesCommandInput,
  DescribeCertificatesCommandOutput,
} from "../commands/DescribeCertificatesCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCertificates: (
  config: DocDBPaginationConfiguration,
  input: DescribeCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCertificatesCommandOutput, NonNullable<DescribeCertificatesCommandOutput["Certificates"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeCertificatesCommandInput,
  DescribeCertificatesCommandOutput,
  NonNullable<DescribeCertificatesCommandOutput["Certificates"]>[number]
>(DocDBClient, DescribeCertificatesCommand, "Marker", "Marker", "MaxRecords", "Certificates");
