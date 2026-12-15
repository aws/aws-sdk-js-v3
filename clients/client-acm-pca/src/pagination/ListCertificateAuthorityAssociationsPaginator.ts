// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { ACMPCAClient } from "../ACMPCAClient";
import {
  ListCertificateAuthorityAssociationsCommand,
  ListCertificateAuthorityAssociationsCommandInput,
  ListCertificateAuthorityAssociationsCommandOutput,
} from "../commands/ListCertificateAuthorityAssociationsCommand";
import type { ACMPCAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificateAuthorityAssociations: (
  config: ACMPCAPaginationConfiguration,
  input: ListCertificateAuthorityAssociationsCommandInput,
  ...rest: any[]
) => Paginator<ListCertificateAuthorityAssociationsCommandOutput> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListCertificateAuthorityAssociationsCommandInput,
  ListCertificateAuthorityAssociationsCommandOutput
>(ACMPCAClient, ListCertificateAuthorityAssociationsCommand, "NextToken", "NextToken", "MaxResults");
