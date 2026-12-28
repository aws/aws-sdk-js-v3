// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { B2biClient } from "../B2biClient";
import {
  ListTransformersCommand,
  ListTransformersCommandInput,
  ListTransformersCommandOutput,
} from "../commands/ListTransformersCommand";
import type { B2biPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTransformers: (
  config: B2biPaginationConfiguration,
  input: ListTransformersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTransformersCommandOutput, NonNullable<ListTransformersCommandOutput["transformers"]>[number]> = createPaginator<
  B2biPaginationConfiguration,
  ListTransformersCommandInput,
  ListTransformersCommandOutput,
  NonNullable<ListTransformersCommandOutput["transformers"]>[number]
>(B2biClient, ListTransformersCommand, "nextToken", "nextToken", "maxResults", "transformers");
