// smithy-typescript generated code
import type { BlobPayloadInputTypes, MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep1, _mw1, command } from "../commandBuilder";
import type { PutRowsRequest, PutRowsResponse } from "../models/models_0";
import { PutRows$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 */
export type PutRowsCommandInputType = Omit<PutRowsRequest, "payload"> & {
  payload: BlobPayloadInputTypes;
};

/**
 * @public
 *
 * The input for {@link PutRowsCommand}.
 */
export interface PutRowsCommandInput extends PutRowsCommandInputType {}
/**
 * @public
 *
 * The output of {@link PutRowsCommand}.
 */
export interface PutRowsCommandOutput extends PutRowsResponse, __MetadataBearer {}

/**
 * <p>The <code>PutRows</code> operation writes rows to a channel of a table in Amazon S3 Tables, so that you can stream data into the table.</p> <p>The following limits apply to each request:</p> <ul> <li> <p>The maximum payload size is 50 MiB (52,428,800 bytes). If the payload is larger, the request fails with a <code>BadRequestException</code> error.</p> </li> <li> <p>The maximum number of rows in a payload is 500,000. If the payload contains more rows, the request fails with a <code>BadRequestException</code> error.</p> </li> <li> <p>Only the <code>default</code> channel is supported. If you specify any other <code>channelId</code>, the request fails with a <code>BadRequestException</code> error.</p> </li> </ul> <p>You can gzip-compress the request body and set <code>Content-Encoding: gzip</code>. The 50 MiB limit applies to the request body and, if the body is compressed, also to the decompressed body. The data decoded from the payload is also limited to 50 MiB.</p> <p>To send Avro, set <code>payloadFormat</code> to <code>AVRO</code>. The payload of each request must be a single Apache Avro Object Container File (OCF) with at least one row. To write more files, send a separate request for each one. Each field of the writer schema must match a column of the table. The row limit counts the rows in the file.</p> <dl> <dt>Permissions</dt> <dd> <p>To use this operation, you must have all of the following permissions on the table. Amazon S3 Tables doesn't have a separate <code>s3tables:PutRows</code> permission.</p> <ul> <li> <p> <code>s3tables:GetTableData</code> </p> </li> <li> <p> <code>s3tables:PutTableData</code> </p> </li> <li> <p> <code>s3tables:GetTableMetadataLocation</code> </p> </li> <li> <p> <code>s3tables:UpdateTableMetadataLocation</code> </p> </li> </ul> </dd> </dl>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, PutRowsCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, PutRowsCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // PutRowsRequest
 *   tableARN: "STRING_VALUE", // required
 *   channelId: "STRING_VALUE",
 *   payload: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")   // required
 *   payloadFormat: "JSON" || "AVRO", // required
 *   checksumAlgorithm: "CRC32" || "CRC32C" || "CRC64NVME" || "SHA1" || "SHA256",
 * };
 * const command = new PutRowsCommand(input);
 * const response = await client.send(command);
 * // { // PutRowsResponse
 * //   acceptedRows: Number("long"), // required
 * // };
 *
 * ```
 *
 * @param PutRowsCommandInput - {@link PutRowsCommandInput}
 * @returns {@link PutRowsCommandOutput}
 * @see {@link PutRowsCommandInput} for command's `input` shape.
 * @see {@link PutRowsCommandOutput} for command's `response` shape.
 * @see {@link S3TablesClientResolvedConfig | config} for S3TablesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The action cannot be performed because you do not have the required permission.</p>
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The request is invalid or malformed.</p>
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *  <p>The request failed due to an internal server error.</p>
 *
 * @throws {@link NotFoundException} (client fault)
 *  <p>The request was rejected because the specified resource could not be found.</p>
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  <p>The request failed because the service is temporarily unavailable. Retry your request.</p>
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  <p>The limit on the number of requests per second was exceeded.</p>
 *
 * @throws {@link S3TablesServiceException}
 * <p>Base exception class for all service exceptions from S3Tables service.</p>
 *
 *
 * @public
 */
export class PutRowsCommand extends command<PutRowsCommandInput, PutRowsCommandOutput>(
  _ep1,
  _mw1,
  "PutRows",
  PutRows$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutRowsRequest;
      output: PutRowsResponse;
    };
    sdk: {
      input: PutRowsCommandInput;
      output: PutRowsCommandOutput;
    };
  };
}
