// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListWorkloadIdentityTemplatesCommandOutput> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityTemplatesCommandInput,
  ListWorkloadIdentityTemplatesCommandOutput
>(IAMClient, ListWorkloadIdentityTemplatesCommand, "Marker", "Marker", "MaxItems");
