// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStepsCommand, ListStepsCommandInput, ListStepsCommandOutput } from "../commands/ListStepsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSteps: (
  config: EMRPaginationConfiguration,
  input: ListStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStepsCommandOutput, NonNullable<ListStepsCommandOutput["Steps"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListStepsCommandInput,
  ListStepsCommandOutput,
  NonNullable<ListStepsCommandOutput["Steps"]>[number]
>(EMRClient, ListStepsCommand, "Marker", "Marker", "", "Steps");
