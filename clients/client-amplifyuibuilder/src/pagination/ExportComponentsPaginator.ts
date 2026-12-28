// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyUIBuilderClient } from "../AmplifyUIBuilderClient";
import {
  ExportComponentsCommand,
  ExportComponentsCommandInput,
  ExportComponentsCommandOutput,
} from "../commands/ExportComponentsCommand";
import type { AmplifyUIBuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateExportComponents: (
  config: AmplifyUIBuilderPaginationConfiguration,
  input: ExportComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ExportComponentsCommandOutput, NonNullable<ExportComponentsCommandOutput["entities"]>[number]> = createPaginator<
  AmplifyUIBuilderPaginationConfiguration,
  ExportComponentsCommandInput,
  ExportComponentsCommandOutput,
  NonNullable<ExportComponentsCommandOutput["entities"]>[number]
>(AmplifyUIBuilderClient, ExportComponentsCommand, "nextToken", "nextToken", "", "entities");
