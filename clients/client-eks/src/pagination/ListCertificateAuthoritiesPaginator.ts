// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCertificateAuthoritiesCommand,
  ListCertificateAuthoritiesCommandInput,
  ListCertificateAuthoritiesCommandOutput,
} from "../commands/ListCertificateAuthoritiesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificateAuthorities: (
  config: EKSPaginationConfiguration,
  input: ListCertificateAuthoritiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificateAuthoritiesCommandOutput, NonNullable<ListCertificateAuthoritiesCommandOutput["certificateAuthorities"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListCertificateAuthoritiesCommandInput,
  ListCertificateAuthoritiesCommandOutput,
  NonNullable<ListCertificateAuthoritiesCommandOutput["certificateAuthorities"]>[number]
>(EKSClient, ListCertificateAuthoritiesCommand, "nextToken", "nextToken", "maxResults", "certificateAuthorities");
