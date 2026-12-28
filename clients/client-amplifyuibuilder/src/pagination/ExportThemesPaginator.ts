// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import {
  ExportThemesCommand,
  ExportThemesCommandInput,
  ExportThemesCommandOutput,
} from "../commands/ExportThemesCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateExportThemes: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ExportThemesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ExportThemesCommandOutput, NonNullable<ExportThemesCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ExportThemesCommandInput,
  ExportThemesCommandOutput,
  NonNullable<ExportThemesCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ExportThemesCommand, "nextToken", "nextToken", "", "entities");
