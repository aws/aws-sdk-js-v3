// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { ACMPCAClient } from "../ACMPCAClient";
import {
  ListCertificateAuthorityReplicasCommand,
  ListCertificateAuthorityReplicasCommandInput,
  ListCertificateAuthorityReplicasCommandOutput,
} from "../commands/ListCertificateAuthorityReplicasCommand";
import type { ACMPCAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificateAuthorityReplicas: (
  config: ACMPCAPaginationConfiguration,
  input: ListCertificateAuthorityReplicasCommandInput,
  ...rest: any[]
) => Paginator<ListCertificateAuthorityReplicasCommandOutput> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListCertificateAuthorityReplicasCommandInput,
  ListCertificateAuthorityReplicasCommandOutput
>(ACMPCAClient, ListCertificateAuthorityReplicasCommand, "NextToken", "NextToken", "MaxResults");
