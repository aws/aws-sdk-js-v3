// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSensitivityInspectionTemplatesCommand,
  ListSensitivityInspectionTemplatesCommandInput,
  ListSensitivityInspectionTemplatesCommandOutput,
} from "../commands/ListSensitivityInspectionTemplatesCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSensitivityInspectionTemplates: (
  config: Macie2PaginationConfiguration,
  input: ListSensitivityInspectionTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSensitivityInspectionTemplatesCommandOutput, NonNullable<ListSensitivityInspectionTemplatesCommandOutput["sensitivityInspectionTemplates"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListSensitivityInspectionTemplatesCommandInput,
  ListSensitivityInspectionTemplatesCommandOutput,
  NonNullable<ListSensitivityInspectionTemplatesCommandOutput["sensitivityInspectionTemplates"]>[number]
>(Macie2Client, ListSensitivityInspectionTemplatesCommand, "nextToken", "nextToken", "maxResults", "sensitivityInspectionTemplates");
