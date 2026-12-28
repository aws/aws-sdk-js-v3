// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStudiosCommand, ListStudiosCommandInput, ListStudiosCommandOutput } from "../commands/ListStudiosCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStudios: (
  config: EMRPaginationConfiguration,
  input: ListStudiosCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStudiosCommandOutput, NonNullable<ListStudiosCommandOutput["Studios"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListStudiosCommandInput,
  ListStudiosCommandOutput,
  NonNullable<ListStudiosCommandOutput["Studios"]>[number]
>(EMRClient, ListStudiosCommand, "Marker", "Marker", "", "Studios");
