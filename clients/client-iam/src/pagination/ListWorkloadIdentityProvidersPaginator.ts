// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkloadIdentityProvidersCommand,
  ListWorkloadIdentityProvidersCommandInput,
  ListWorkloadIdentityProvidersCommandOutput,
} from "../commands/ListWorkloadIdentityProvidersCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadIdentityProviders: (
  config: IAMPaginationConfiguration,
  input: ListWorkloadIdentityProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadIdentityProvidersCommandOutput, NonNullable<ListWorkloadIdentityProvidersCommandOutput["WorkloadIdentityProviders"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityProvidersCommandInput,
  ListWorkloadIdentityProvidersCommandOutput,
  NonNullable<ListWorkloadIdentityProvidersCommandOutput["WorkloadIdentityProviders"]>[number]
>(IAMClient, ListWorkloadIdentityProvidersCommand, "Marker", "Marker", "MaxItems", "WorkloadIdentityProviders");
