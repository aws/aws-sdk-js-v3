// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  SearchCertificatesCommand,
  SearchCertificatesCommandInput,
  SearchCertificatesCommandOutput,
} from "../commands/SearchCertificatesCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchCertificates: (
  config: ACMPaginationConfiguration,
  input: SearchCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCertificatesCommandOutput, NonNullable<SearchCertificatesCommandOutput["Results"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  SearchCertificatesCommandInput,
  SearchCertificatesCommandOutput,
  NonNullable<SearchCertificatesCommandOutput["Results"]>[number]
>(ACMClient, SearchCertificatesCommand, "NextToken", "NextToken", "MaxResults", "Results");
