// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFpgaImagesCommand,
  DescribeFpgaImagesCommandInput,
  DescribeFpgaImagesCommandOutput,
} from "../commands/DescribeFpgaImagesCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFpgaImages: (
  config: EC2PaginationConfiguration,
  input: DescribeFpgaImagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFpgaImagesCommandOutput, NonNullable<DescribeFpgaImagesCommandOutput["FpgaImages"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeFpgaImagesCommandInput,
  DescribeFpgaImagesCommandOutput,
  NonNullable<DescribeFpgaImagesCommandOutput["FpgaImages"]>[number]
>(EC2Client, DescribeFpgaImagesCommand, "NextToken", "NextToken", "MaxResults", "FpgaImages");
