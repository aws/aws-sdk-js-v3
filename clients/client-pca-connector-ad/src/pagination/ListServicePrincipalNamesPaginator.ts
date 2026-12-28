// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServicePrincipalNamesCommand,
  ListServicePrincipalNamesCommandInput,
  ListServicePrincipalNamesCommandOutput,
} from "../commands/ListServicePrincipalNamesCommand";
import { PcaConnectorAdClient } from "../PcaConnectorAdClient";
import type { PcaConnectorAdPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServicePrincipalNames: (
  config: PcaConnectorAdPaginationConfiguration,
  input: ListServicePrincipalNamesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicePrincipalNamesCommandOutput, NonNullable<ListServicePrincipalNamesCommandOutput["ServicePrincipalNames"]>[number]> = createPaginator<
  PcaConnectorAdPaginationConfiguration,
  ListServicePrincipalNamesCommandInput,
  ListServicePrincipalNamesCommandOutput,
  NonNullable<ListServicePrincipalNamesCommandOutput["ServicePrincipalNames"]>[number]
>(PcaConnectorAdClient, ListServicePrincipalNamesCommand, "NextToken", "NextToken", "MaxResults", "ServicePrincipalNames");
