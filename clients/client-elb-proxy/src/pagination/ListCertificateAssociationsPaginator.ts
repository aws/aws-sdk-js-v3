// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCertificateAssociationsCommand,
  ListCertificateAssociationsCommandInput,
  ListCertificateAssociationsCommandOutput,
} from "../commands/ListCertificateAssociationsCommand";
import { ELBProxyClient } from "../ELBProxyClient";
import type { ELBProxyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCertificateAssociations: (
  config: ELBProxyPaginationConfiguration,
  input: ListCertificateAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCertificateAssociationsCommandOutput, NonNullable<ListCertificateAssociationsCommandOutput["items"]>[number]> = createPaginator<
  ELBProxyPaginationConfiguration,
  ListCertificateAssociationsCommandInput,
  ListCertificateAssociationsCommandOutput,
  NonNullable<ListCertificateAssociationsCommandOutput["items"]>[number]
>(ELBProxyClient, ListCertificateAssociationsCommand, "nextToken", "nextToken", "maxResults", "items");
