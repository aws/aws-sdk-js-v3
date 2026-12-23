import { HttpBindingProtocol } from "@smithy/core/protocols";
import type { TypeRegistry } from "@smithy/core/schema";
import type {
  HandlerExecutionContext,
  HttpResponse as IHttpResponse,
  OperationSchema,
  ResponseMetadata,
  SerdeFunctions,
  ShapeDeserializer,
  ShapeSerializer,
} from "@smithy/types";

import type { AwsRestXmlProtocolOptions } from "./bindAwsRestXmlProtocol";
import type { XmlCodec2 } from "./XmlCodec2";

/**
 * This declared class provides visibility to the protected methods and properties for extenders, because
 * the export is now a dependency-injected bound value, making a plain interface insufficient for declaring
 * the protected-level class structure.
 */
declare class AwsRestXmlProtocolDeclClass extends HttpBindingProtocol {
  public readonly options: { defaultNamespace: string; errorTypeRegistries?: TypeRegistry[] };
  public constructor(options: AwsRestXmlProtocolOptions);
  public getPayloadCodec(): XmlCodec2;
  public getShapeId(): string;
  protected serializer: ShapeSerializer<string | Uint8Array>;
  protected deserializer: ShapeDeserializer<string | Uint8Array>;
  protected handleError(
    operationSchema: OperationSchema,
    context: HandlerExecutionContext & SerdeFunctions,
    response: IHttpResponse,
    dataObject: any,
    metadata: ResponseMetadata
  ): Promise<never>;
  protected getDefaultContentType(): string;
}

// do not export the declared class as-is (without the type restriction keyword), due to insufficient compiler guards against accessing it at runtime.
export type { AwsRestXmlProtocolDeclClass };
