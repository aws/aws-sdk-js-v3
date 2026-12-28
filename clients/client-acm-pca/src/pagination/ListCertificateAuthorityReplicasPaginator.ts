// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListCertificateAuthorityReplicasCommandOutput, NonNullable<ListCertificateAuthorityReplicasCommandOutput["Replicas"]>[number]> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListCertificateAuthorityReplicasCommandInput,
  ListCertificateAuthorityReplicasCommandOutput,
  NonNullable<ListCertificateAuthorityReplicasCommandOutput["Replicas"]>[number]
>(ACMPCAClient, ListCertificateAuthorityReplicasCommand, "NextToken", "NextToken", "MaxResults", "Replicas");
