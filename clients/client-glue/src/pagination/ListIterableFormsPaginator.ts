// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIterableFormsCommand,
  ListIterableFormsCommandInput,
  ListIterableFormsCommandOutput,
} from "../commands/ListIterableFormsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIterableForms: (
  config: GluePaginationConfiguration,
  input: ListIterableFormsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIterableFormsCommandOutput, NonNullable<ListIterableFormsCommandOutput["Items"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListIterableFormsCommandInput,
  ListIterableFormsCommandOutput,
  NonNullable<ListIterableFormsCommandOutput["Items"]>[number]
>(GlueClient, ListIterableFormsCommand, "NextToken", "NextToken", "MaxResults", "Items");
