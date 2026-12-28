// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMountTargetsCommand,
  DescribeMountTargetsCommandInput,
  DescribeMountTargetsCommandOutput,
} from "../commands/DescribeMountTargetsCommand";
import { EFSClient } from "../EFSClient";
import type { EFSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMountTargets: (
  config: EFSPaginationConfiguration,
  input: DescribeMountTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMountTargetsCommandOutput, NonNullable<DescribeMountTargetsCommandOutput["MountTargets"]>[number]> = createPaginator<
  EFSPaginationConfiguration,
  DescribeMountTargetsCommandInput,
  DescribeMountTargetsCommandOutput,
  NonNullable<DescribeMountTargetsCommandOutput["MountTargets"]>[number]
>(EFSClient, DescribeMountTargetsCommand, "Marker", "NextMarker", "MaxItems", "MountTargets");
