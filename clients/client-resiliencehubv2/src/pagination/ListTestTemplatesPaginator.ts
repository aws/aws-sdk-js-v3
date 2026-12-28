// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestTemplatesCommand,
  ListTestTemplatesCommandInput,
  ListTestTemplatesCommandOutput,
} from "../commands/ListTestTemplatesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestTemplates: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestTemplatesCommandOutput, NonNullable<ListTestTemplatesCommandOutput["testTemplates"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestTemplatesCommandInput,
  ListTestTemplatesCommandOutput,
  NonNullable<ListTestTemplatesCommandOutput["testTemplates"]>[number]
>(Resiliencehubv2Client, ListTestTemplatesCommand, "nextToken", "nextToken", "maxResults", "testTemplates");
