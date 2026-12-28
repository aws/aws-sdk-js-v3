// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListCertificatesCommand,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
} from "../commands/ListCertificatesCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificates: (
  config: ACMPaginationConfiguration,
  input: ListCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["CertificateSummaryList"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
  NonNullable<ListCertificatesCommandOutput["CertificateSummaryList"]>[number]
>(ACMClient, ListCertificatesCommand, "NextToken", "NextToken", "MaxItems", "CertificateSummaryList");
