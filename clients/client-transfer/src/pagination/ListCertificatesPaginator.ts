// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCertificatesCommand,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
} from "../commands/ListCertificatesCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificates: (
  config: TransferPaginationConfiguration,
  input: ListCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificatesCommandOutput, NonNullable<ListCertificatesCommandOutput["Certificates"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListCertificatesCommandInput,
  ListCertificatesCommandOutput,
  NonNullable<ListCertificatesCommandOutput["Certificates"]>[number]
>(TransferClient, ListCertificatesCommand, "NextToken", "NextToken", "MaxResults", "Certificates");
