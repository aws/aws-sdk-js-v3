// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkloadIdentityTemplatesCommand,
  ListWorkloadIdentityTemplatesCommandInput,
  ListWorkloadIdentityTemplatesCommandOutput,
} from "../commands/ListWorkloadIdentityTemplatesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadIdentityTemplates: (
  config: IAMPaginationConfiguration,
  input: ListWorkloadIdentityTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadIdentityTemplatesCommandOutput, NonNullable<ListWorkloadIdentityTemplatesCommandOutput["WorkloadIdentityTemplates"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityTemplatesCommandInput,
  ListWorkloadIdentityTemplatesCommandOutput,
  NonNullable<ListWorkloadIdentityTemplatesCommandOutput["WorkloadIdentityTemplates"]>[number]
>(IAMClient, ListWorkloadIdentityTemplatesCommand, "Marker", "Marker", "MaxItems", "WorkloadIdentityTemplates");
