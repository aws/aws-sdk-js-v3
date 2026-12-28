// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMPCAClient } from "../ACMPCAClient";
import {
  ListCertificateAuthoritiesCommand,
  ListCertificateAuthoritiesCommandInput,
  ListCertificateAuthoritiesCommandOutput,
} from "../commands/ListCertificateAuthoritiesCommand";
import type { ACMPCAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificateAuthorities: (
  config: ACMPCAPaginationConfiguration,
  input: ListCertificateAuthoritiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificateAuthoritiesCommandOutput, NonNullable<ListCertificateAuthoritiesCommandOutput["CertificateAuthorities"]>[number]> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListCertificateAuthoritiesCommandInput,
  ListCertificateAuthoritiesCommandOutput,
  NonNullable<ListCertificateAuthoritiesCommandOutput["CertificateAuthorities"]>[number]
>(ACMPCAClient, ListCertificateAuthoritiesCommand, "NextToken", "NextToken", "MaxResults", "CertificateAuthorities");
