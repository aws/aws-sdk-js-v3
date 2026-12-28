// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchFixturesCommand,
  SearchFixturesCommandInput,
  SearchFixturesCommandOutput,
} from "../commands/SearchFixturesCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchFixtures: (
  config: ElementalInferencePaginationConfiguration,
  input: SearchFixturesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchFixturesCommandOutput, NonNullable<SearchFixturesCommandOutput["fixtures"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  SearchFixturesCommandInput,
  SearchFixturesCommandOutput,
  NonNullable<SearchFixturesCommandOutput["fixtures"]>[number]
>(ElementalInferenceClient, SearchFixturesCommand, "nextToken", "nextToken", "maxResults", "fixtures");
