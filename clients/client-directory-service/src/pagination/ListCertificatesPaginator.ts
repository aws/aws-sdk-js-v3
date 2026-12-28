// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCertificatesCommand,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
} from "../commands/ListCertificatesCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificates: (
  config: DirectoryServicePaginationConfiguration,
  input: ListCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["CertificatesInfo"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
  NonNullable<ListCertificatesCommandOutput["CertificatesInfo"]>[number]
>(DirectoryServiceClient, ListCertificatesCommand, "NextToken", "NextToken", "Limit", "CertificatesInfo");
