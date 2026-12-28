// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListOntologiesCommandOutput, NonNullable<ListOntologiesCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListOntologiesCommandInput,
  ListOntologiesCommandOutput,
  NonNullable<ListOntologiesCommandOutput["items"]>[number]
>(ContextClient, ListOntologiesCommand, "nextToken", "nextToken", "maxResults", "items");
