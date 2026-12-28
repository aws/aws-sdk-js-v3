// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPresetsCommand, ListPresetsCommandInput, ListPresetsCommandOutput } from "../commands/ListPresetsCommand";
import { MediaConvertClient } from "../MediaConvertClient";
import type { MediaConvertPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPresets: (
  config: MediaConvertPaginationConfiguration,
  input: ListPresetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPresetsCommandOutput, NonNullable<ListPresetsCommandOutput["Presets"]>[number]> = createPaginator<
  MediaConvertPaginationConfiguration,
  ListPresetsCommandInput,
  ListPresetsCommandOutput,
  NonNullable<ListPresetsCommandOutput["Presets"]>[number]
>(MediaConvertClient, ListPresetsCommand, "NextToken", "NextToken", "MaxResults", "Presets");
