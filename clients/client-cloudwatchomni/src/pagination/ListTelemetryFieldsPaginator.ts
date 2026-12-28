// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListTelemetryFieldsCommand,
  ListTelemetryFieldsCommandInput,
  ListTelemetryFieldsCommandOutput,
} from "../commands/ListTelemetryFieldsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTelemetryFields: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListTelemetryFieldsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTelemetryFieldsCommandOutput, NonNullable<ListTelemetryFieldsCommandOutput["fields"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListTelemetryFieldsCommandInput,
  ListTelemetryFieldsCommandOutput,
  NonNullable<ListTelemetryFieldsCommandOutput["fields"]>[number]
>(CloudWatchOmniClient, ListTelemetryFieldsCommand, "nextToken", "nextToken", "", "fields");
