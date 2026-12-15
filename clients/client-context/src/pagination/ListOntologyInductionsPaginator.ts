// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListOntologyInductionsCommand,
  ListOntologyInductionsCommandInput,
  ListOntologyInductionsCommandOutput,
} from "../commands/ListOntologyInductionsCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOntologyInductions: (
  config: ContextPaginationConfiguration,
  input: ListOntologyInductionsCommandInput,
  ...rest: any[]
) => Paginator<ListOntologyInductionsCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListOntologyInductionsCommandInput,
  ListOntologyInductionsCommandOutput
>(ContextClient, ListOntologyInductionsCommand, "nextToken", "nextToken", "maxResults");
