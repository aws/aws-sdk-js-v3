// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetClientCertificatesCommand,
  GetClientCertificatesCommandInput,
  GetClientCertificatesCommandOutput,
} from "../commands/GetClientCertificatesCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetClientCertificates: (
  config: APIGatewayPaginationConfiguration,
  input: GetClientCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetClientCertificatesCommandOutput, NonNullable<GetClientCertificatesCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetClientCertificatesCommandInput,
  GetClientCertificatesCommandOutput,
  NonNullable<GetClientCertificatesCommandOutput["items"]>[number]
>(APIGatewayClient, GetClientCertificatesCommand, "position", "position", "limit", "items");
