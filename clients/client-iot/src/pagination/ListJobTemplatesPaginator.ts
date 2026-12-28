// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobTemplatesCommand,
  ListJobTemplatesCommandInput,
  ListJobTemplatesCommandOutput,
} from "../commands/ListJobTemplatesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobTemplates: (
  config: IoTPaginationConfiguration,
  input: ListJobTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobTemplatesCommandOutput, NonNullable<ListJobTemplatesCommandOutput["jobTemplates"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListJobTemplatesCommandInput,
  ListJobTemplatesCommandOutput,
  NonNullable<ListJobTemplatesCommandOutput["jobTemplates"]>[number]
>(IoTClient, ListJobTemplatesCommand, "nextToken", "nextToken", "maxResults", "jobTemplates");
