// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import { ListFormsCommand, ListFormsCommandInput, ListFormsCommandOutput } from "../commands/ListFormsCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListForms: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ListFormsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFormsCommandOutput, NonNullable<ListFormsCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ListFormsCommandInput,
  ListFormsCommandOutput,
  NonNullable<ListFormsCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ListFormsCommand, "nextToken", "nextToken", "maxResults", "entities");
