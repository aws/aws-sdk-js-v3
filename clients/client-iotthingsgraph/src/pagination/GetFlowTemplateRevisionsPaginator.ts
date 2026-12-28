// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetFlowTemplateRevisionsCommand,
  GetFlowTemplateRevisionsCommandInput,
  GetFlowTemplateRevisionsCommandOutput,
} from "../commands/GetFlowTemplateRevisionsCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFlowTemplateRevisions: (
  config: IoTThingsGraphPaginationConfiguration,
  input: GetFlowTemplateRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFlowTemplateRevisionsCommandOutput, NonNullable<GetFlowTemplateRevisionsCommandOutput["summaries"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  GetFlowTemplateRevisionsCommandInput,
  GetFlowTemplateRevisionsCommandOutput,
  NonNullable<GetFlowTemplateRevisionsCommandOutput["summaries"]>[number]
>(IoTThingsGraphClient, GetFlowTemplateRevisionsCommand, "nextToken", "nextToken", "maxResults", "summaries");
