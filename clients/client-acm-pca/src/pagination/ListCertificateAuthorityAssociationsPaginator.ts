// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListCertificateAuthorityAssociationsCommandOutput, NonNullable<ListCertificateAuthorityAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListCertificateAuthorityAssociationsCommandInput,
  ListCertificateAuthorityAssociationsCommandOutput,
  NonNullable<ListCertificateAuthorityAssociationsCommandOutput["Associations"]>[number]
>(ACMPCAClient, ListCertificateAuthorityAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
