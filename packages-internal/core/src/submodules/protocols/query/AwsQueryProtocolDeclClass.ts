import { RpcProtocol } from "@smithy/core/protocols";
import type {
  Codec,
  HandlerExecutionContext,
  HttpResponse as IHttpResponse,
  OperationSchema,
  ResponseMetadata,
  SerdeFunctions,
} from "@smithy/types";

import type { XmlShapeDeserializer2 } from "../xml/XmlShapeDeserializer2";
import type { AwsQueryProtocolOptions } from "./bindAwsQueryProtocol";
import type { QueryShapeSerializer } from "./QueryShapeSerializer";

/**
 * This declared class provides visibility to the protected methods and properties for extenders, because
 * the export is now a dependency-injected bound value, making a plain interface insufficient for declaring
 * the protected-level class structure.
 */
declare class AwsQueryProtocolDeclClass extends RpcProtocol {
  public options: AwsQueryProtocolOptions;
  public getShapeId(): string;
  public setSerdeContext(serdeContext: SerdeFunctions): void;
  public getPayloadCodec(): Codec<any, any>;
  protected serializer: QueryShapeSerializer;
  protected deserializer: XmlShapeDeserializer2;
  protected useNestedResult(): boolean;
  protected handleError(
    operationSchema: OperationSchema,
    context: HandlerExecutionContext & SerdeFunctions,
    response: IHttpResponse,
    dataObject: any,
    metadata: ResponseMetadata
  ): Promise<never>;
  protected loadQueryErrorCode(output: IHttpResponse, data: any): string | undefined;
  protected loadQueryError(data: any): any | undefined;
  protected loadQueryErrorMessage(data: any): string;
  protected getDefaultContentType(): string;
}

// do not export the declared class as-is (without the type restriction keyword), due to insufficient compiler guards against accessing it at runtime.
export type { AwsQueryProtocolDeclClass };
