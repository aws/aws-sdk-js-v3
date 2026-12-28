// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOtaTasksCommand,
  ListOtaTasksCommandInput,
  ListOtaTasksCommandOutput,
} from "../commands/ListOtaTasksCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOtaTasks: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListOtaTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOtaTasksCommandOutput, NonNullable<ListOtaTasksCommandOutput["Tasks"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListOtaTasksCommandInput,
  ListOtaTasksCommandOutput,
  NonNullable<ListOtaTasksCommandOutput["Tasks"]>[number]
>(IoTManagedIntegrationsClient, ListOtaTasksCommand, "NextToken", "NextToken", "MaxResults", "Tasks");
