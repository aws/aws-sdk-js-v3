// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListOntologiesCommand,
  ListOntologiesCommandInput,
  ListOntologiesCommandOutput,
} from "../commands/ListOntologiesCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOntologies: (
  config: ContextPaginationConfiguration,
  input: ListOntologiesCommandInput,
  ...rest: any[]
) => Paginator<ListOntologiesCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListOntologiesCommandInput,
  ListOntologiesCommandOutput
>(ContextClient, ListOntologiesCommand, "nextToken", "nextToken", "maxResults");
