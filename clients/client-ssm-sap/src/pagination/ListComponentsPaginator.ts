// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComponentsCommand,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
} from "../commands/ListComponentsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComponents: (
  config: SsmSapPaginationConfiguration,
  input: ListComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComponentsCommandOutput, NonNullable<ListComponentsCommandOutput["Components"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
  NonNullable<ListComponentsCommandOutput["Components"]>[number]
>(SsmSapClient, ListComponentsCommand, "NextToken", "NextToken", "MaxResults", "Components");
