// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListTestTemplateVersionsCommand,
  ListTestTemplateVersionsCommandInput,
  ListTestTemplateVersionsCommandOutput,
} from "../commands/ListTestTemplateVersionsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestTemplateVersions: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestTemplateVersionsCommandInput,
  ...rest: any[]
) => Paginator<ListTestTemplateVersionsCommandOutput> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestTemplateVersionsCommandInput,
  ListTestTemplateVersionsCommandOutput
>(Resiliencehubv2Client, ListTestTemplateVersionsCommand, "nextToken", "nextToken", "maxResults");
