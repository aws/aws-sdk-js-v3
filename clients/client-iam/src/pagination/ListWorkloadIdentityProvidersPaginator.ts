// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListWorkloadIdentityProvidersCommandOutput> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityProvidersCommandInput,
  ListWorkloadIdentityProvidersCommandOutput
>(IAMClient, ListWorkloadIdentityProvidersCommand, "Marker", "Marker", "MaxItems");
