// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  GetInstrumentationConfigurationStatusCommand,
  GetInstrumentationConfigurationStatusCommandInput,
  GetInstrumentationConfigurationStatusCommandOutput,
} from "../commands/GetInstrumentationConfigurationStatusCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetInstrumentationConfigurationStatus: (
  config: ApplicationSignalsPaginationConfiguration,
  input: GetInstrumentationConfigurationStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetInstrumentationConfigurationStatusCommandOutput, NonNullable<GetInstrumentationConfigurationStatusCommandOutput["Events"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  GetInstrumentationConfigurationStatusCommandInput,
  GetInstrumentationConfigurationStatusCommandOutput,
  NonNullable<GetInstrumentationConfigurationStatusCommandOutput["Events"]>[number]
>(ApplicationSignalsClient, GetInstrumentationConfigurationStatusCommand, "NextToken", "NextToken", "MaxResults", "Events");
