// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSystemTemplateRevisionsCommand,
  GetSystemTemplateRevisionsCommandInput,
  GetSystemTemplateRevisionsCommandOutput,
} from "../commands/GetSystemTemplateRevisionsCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSystemTemplateRevisions: (
  config: IoTThingsGraphPaginationConfiguration,
  input: GetSystemTemplateRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSystemTemplateRevisionsCommandOutput, NonNullable<GetSystemTemplateRevisionsCommandOutput["summaries"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  GetSystemTemplateRevisionsCommandInput,
  GetSystemTemplateRevisionsCommandOutput,
  NonNullable<GetSystemTemplateRevisionsCommandOutput["summaries"]>[number]
>(IoTThingsGraphClient, GetSystemTemplateRevisionsCommand, "nextToken", "nextToken", "maxResults", "summaries");
