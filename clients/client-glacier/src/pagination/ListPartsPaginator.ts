// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPartsCommand, ListPartsCommandInput, ListPartsCommandOutput } from "../commands/ListPartsCommand";
import { GlacierClient } from "../GlacierClient";
import type { GlacierPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListParts: (
  config: GlacierPaginationConfiguration,
  input: ListPartsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPartsCommandOutput, NonNullable<ListPartsCommandOutput["Parts"]>[number]> = createPaginator<
  GlacierPaginationConfiguration,
  ListPartsCommandInput,
  ListPartsCommandOutput,
  NonNullable<ListPartsCommandOutput["Parts"]>[number]
>(GlacierClient, ListPartsCommand, "marker", "Marker", "limit", "Parts");
