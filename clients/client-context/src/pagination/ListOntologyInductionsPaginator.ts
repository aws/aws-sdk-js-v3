// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListOntologyInductionsCommandOutput, NonNullable<ListOntologyInductionsCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListOntologyInductionsCommandInput,
  ListOntologyInductionsCommandOutput,
  NonNullable<ListOntologyInductionsCommandOutput["items"]>[number]
>(ContextClient, ListOntologyInductionsCommand, "nextToken", "nextToken", "maxResults", "items");
