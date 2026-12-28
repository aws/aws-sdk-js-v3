// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatastoresCommand,
  ListDatastoresCommandInput,
  ListDatastoresCommandOutput,
} from "../commands/ListDatastoresCommand";
import { MedicalImagingClient } from "../MedicalImagingClient";
import type { MedicalImagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatastores: (
  config: MedicalImagingPaginationConfiguration,
  input: ListDatastoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatastoresCommandOutput, NonNullable<ListDatastoresCommandOutput["datastoreSummaries"]>[number]> = createPaginator<
  MedicalImagingPaginationConfiguration,
  ListDatastoresCommandInput,
  ListDatastoresCommandOutput,
  NonNullable<ListDatastoresCommandOutput["datastoreSummaries"]>[number]
>(MedicalImagingClient, ListDatastoresCommand, "nextToken", "nextToken", "maxResults", "datastoreSummaries");
