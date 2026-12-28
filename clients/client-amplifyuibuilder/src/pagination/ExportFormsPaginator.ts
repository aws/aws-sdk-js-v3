// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import { ExportFormsCommand, ExportFormsCommandInput, ExportFormsCommandOutput } from "../commands/ExportFormsCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateExportForms: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ExportFormsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ExportFormsCommandOutput, NonNullable<ExportFormsCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ExportFormsCommandInput,
  ExportFormsCommandOutput,
  NonNullable<ExportFormsCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ExportFormsCommand, "nextToken", "nextToken", "", "entities");
