// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeHsmClientCertificatesCommand,
  DescribeHsmClientCertificatesCommandInput,
  DescribeHsmClientCertificatesCommandOutput,
} from "../commands/DescribeHsmClientCertificatesCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeHsmClientCertificates: (
  config: RedshiftPaginationConfiguration,
  input: DescribeHsmClientCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeHsmClientCertificatesCommandOutput, NonNullable<DescribeHsmClientCertificatesCommandOutput["HsmClientCertificates"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeHsmClientCertificatesCommandInput,
  DescribeHsmClientCertificatesCommandOutput,
  NonNullable<DescribeHsmClientCertificatesCommandOutput["HsmClientCertificates"]>[number]
>(RedshiftClient, DescribeHsmClientCertificatesCommand, "Marker", "Marker", "MaxRecords", "HsmClientCertificates");
