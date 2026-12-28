// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRotationOverridesCommand,
  ListRotationOverridesCommandInput,
  ListRotationOverridesCommandOutput,
} from "../commands/ListRotationOverridesCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRotationOverrides: (
  config: SSMContactsPaginationConfiguration,
  input: ListRotationOverridesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRotationOverridesCommandOutput, NonNullable<ListRotationOverridesCommandOutput["RotationOverrides"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListRotationOverridesCommandInput,
  ListRotationOverridesCommandOutput,
  NonNullable<ListRotationOverridesCommandOutput["RotationOverrides"]>[number]
>(SSMContactsClient, ListRotationOverridesCommand, "NextToken", "NextToken", "MaxResults", "RotationOverrides");
