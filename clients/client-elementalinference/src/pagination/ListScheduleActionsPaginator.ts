// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListScheduleActionsCommand,
  ListScheduleActionsCommandInput,
  ListScheduleActionsCommandOutput,
} from "../commands/ListScheduleActionsCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScheduleActions: (
  config: ElementalInferencePaginationConfiguration,
  input: ListScheduleActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScheduleActionsCommandOutput, NonNullable<ListScheduleActionsCommandOutput["scheduleActions"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  ListScheduleActionsCommandInput,
  ListScheduleActionsCommandOutput,
  NonNullable<ListScheduleActionsCommandOutput["scheduleActions"]>[number]
>(ElementalInferenceClient, ListScheduleActionsCommand, "nextToken", "nextToken", "maxResults", "scheduleActions");
