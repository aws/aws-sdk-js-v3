import { collectBody, RpcProtocol } from "@smithy/core/protocols";
import type { TypeRegistry } from "@smithy/core/schema";
import { deref, ErrorSchema, NormalizedSchema } from "@smithy/core/schema";
import type {
  ClientProtocol,
  Codec,
  DocumentSchema,
  EndpointBearer,
  HandlerExecutionContext,
  HttpRequest,
  HttpResponse as IHttpResponse,
  MetadataBearer,
  OperationSchema,
  ResponseMetadata,
  SerdeFunctions,
  StaticErrorSchema,
  TimestampDateTimeSchema,
} from "@smithy/types";

import { ProtocolLib } from "../ProtocolLib";
import type { XmlSettings } from "../xml/XmlCodec";
import type { XmlShapeDeserializer2 } from "../xml/XmlShapeDeserializer2";
import type { AwsQueryProtocolDeclClass } from "./AwsQueryProtocolDeclClass";
import { QueryShapeSerializer } from "./QueryShapeSerializer";

/**
 * @public
 */
export interface AwsQueryProtocolOptions {
  defaultNamespace: string;
  xmlNamespace: string;
  version: string;
  errorTypeRegistries?: TypeRegistry[];
}

/**
 * @public
 */
export interface AwsQueryProtocolConstructor {
  new (options: AwsQueryProtocolOptions): AwsQueryProtocolDeclClass;
}

/**
 * @internal
 */
export type XmlShapeDeserializer2Constructor = new (settings: XmlSettings) => XmlShapeDeserializer2;

/**
 * Exposes the protected members, which the exported constructor type leaves out.
 *
 * @internal
 */
export type AwsQueryProtocolBaseConstructor = new (options: AwsQueryProtocolOptions) => AwsQueryProtocolBase;

/**
 * @internal
 */
export const bindAwsQueryProtocol = (
  XmlShapeDeserializer2: XmlShapeDeserializer2Constructor
): AwsQueryProtocolBaseConstructor =>
  class AwsQueryProtocol extends AwsQueryProtocolBase {
    public constructor(options: AwsQueryProtocolOptions) {
      super(options, XmlShapeDeserializer2);
    }
  };

/**
 * @internal
 */
export class AwsQueryProtocolBase extends (RpcProtocol as typeof AwsQueryProtocolDeclClass) {
  protected serializer: QueryShapeSerializer;
  protected deserializer: XmlShapeDeserializer2;
  private readonly mixin = new ProtocolLib();

  public constructor(
    public options: AwsQueryProtocolOptions,
    XmlShapeDeserializer2: XmlShapeDeserializer2Constructor
  ) {
    super({
      defaultNamespace: options.defaultNamespace,
      errorTypeRegistries: options.errorTypeRegistries,
    });
    const settings = {
      timestampFormat: {
        useTrait: true,
        default: 5 as const satisfies TimestampDateTimeSchema,
      },
      httpBindings: false,
      xmlNamespace: options.xmlNamespace,
      serviceNamespace: options.defaultNamespace,
      serializeEmptyLists: true,
    };
    this.serializer = new QueryShapeSerializer(settings);
    this.deserializer = new XmlShapeDeserializer2(settings);
  }

  public getShapeId(): string {
    return "aws.protocols#awsQuery";
  }

  public setSerdeContext(serdeContext: SerdeFunctions) {
    this.serializer.setSerdeContext(serdeContext);
    this.deserializer.setSerdeContext(serdeContext);
  }

  public getPayloadCodec(): Codec<any, any> {
    throw new Error("AWSQuery protocol has no payload codec.");
  }

  public async serializeRequest<Input extends object>(
    operationSchema: OperationSchema,
    input: Input,
    context: HandlerExecutionContext & SerdeFunctions & EndpointBearer
  ): Promise<HttpRequest> {
    const request = await super.serializeRequest(operationSchema, input, context);
    if (!request.path.endsWith("/")) {
      request.path += "/";
    }
    request.headers["content-type"] = "application/x-www-form-urlencoded";
    if (deref(operationSchema.input) === "unit" || !request.body) {
      request.body = "";
    }
    const action = operationSchema.name.split("#")[1] ?? operationSchema.name;
    request.body = `Action=${action}&Version=${this.options.version}` + request.body;
    if (request.body.endsWith("&")) {
      request.body = request.body.slice(-1);
    }

    // content-length header is set by the contentLengthMiddleware.

    return request;
  }

  public async deserializeResponse<Output extends MetadataBearer>(
    operationSchema: OperationSchema,
    context: HandlerExecutionContext & SerdeFunctions,
    response: IHttpResponse
  ): Promise<Output> {
    const deserializer = this.deserializer;
    const ns = NormalizedSchema.of(operationSchema.output);

    const dataObject: any = {};

    if (response.statusCode >= 300) {
      const bytes: Uint8Array = await collectBody(response.body, context as SerdeFunctions);
      if (bytes.byteLength > 0) {
        Object.assign(dataObject, await deserializer.read(15 satisfies DocumentSchema, bytes));
      }
      await this.handleError(operationSchema, context, response, dataObject, this.deserializeMetadata(response));
    }

    for (const header in response.headers) {
      const value = response.headers[header];
      delete response.headers[header];
      response.headers[header.toLowerCase()] = value;
    }
    const shortName = operationSchema.name.split("#")[1] ?? operationSchema.name;
    const awsQueryResultKey = ns.isStructSchema() && this.useNestedResult() ? shortName + "Result" : undefined;
    const bytes: Uint8Array = await collectBody(response.body, context as SerdeFunctions);
    if (bytes.byteLength > 0) {
      Object.assign(dataObject, await deserializer.read(ns, bytes, awsQueryResultKey));
    }

    dataObject.$metadata = this.deserializeMetadata(response);

    return dataObject as Output;
  }

  /**
   * EC2 Query overrides this.
   */
  protected useNestedResult(): boolean {
    return true;
  }

  protected override async handleError(
    operationSchema: OperationSchema,
    context: HandlerExecutionContext & SerdeFunctions,
    response: IHttpResponse,
    dataObject: any,
    metadata: ResponseMetadata
  ): Promise<never> {
    const errorIdentifier = this.loadQueryErrorCode(response, dataObject) ?? "Unknown";
    this.mixin.compose(this.compositeErrorRegistry, errorIdentifier, this.options.defaultNamespace);

    const errorData = this.loadQueryError(dataObject) ?? {};
    const message = this.loadQueryErrorMessage(dataObject);
    errorData.message = message;
    errorData.Error = {
      Type: errorData.Type,
      Code: errorData.Code,
      Message: message,
    };

    const { errorSchema, errorMetadata } = await this.mixin.getErrorSchemaOrThrowBaseException(
      errorIdentifier,
      this.options.defaultNamespace,
      response,
      errorData,
      metadata,
      this.mixin.findQueryCompatibleError
    );

    const ns = NormalizedSchema.of(errorSchema);
    const ErrorCtor = this.compositeErrorRegistry.getErrorCtor(errorSchema) ?? Error;
    const exception = new ErrorCtor({});

    const output = {
      Type: errorData.Error.Type,
      Code: errorData.Error.Code,
      Error: errorData.Error,
    } as any;

    for (const [name, member] of ns.structIterator()) {
      const target = member.getMergedTraits().xmlName ?? name;
      const value = errorData[target] ?? dataObject[target];
      output[name] = this.deserializer.readSchema(member, value);
    }

    throw this.mixin.decorateServiceException(
      Object.assign(
        exception,
        errorMetadata,
        {
          $fault: ns.getMergedTraits().error,
          message,
        },
        output
      ),
      dataObject
    );
  }

  /**
   * The variations in the error and error message locations are attributed to
   * divergence between AWS Query and EC2 Query behavior.
   */
  protected loadQueryErrorCode(output: IHttpResponse, data: any): string | undefined {
    const code = (data.Errors?.[0]?.Error ?? data.Errors?.Error ?? data.Error)?.Code;
    if (code !== undefined) {
      return code;
    }
    if (output.statusCode == 404) {
      return "NotFound";
    }
  }

  protected loadQueryError(data: any): any | undefined {
    return data.Errors?.[0]?.Error ?? data.Errors?.Error ?? data.Error;
  }

  protected loadQueryErrorMessage(data: any): string {
    const errorData = this.loadQueryError(data);
    return errorData?.message ?? errorData?.Message ?? data.message ?? data.Message ?? "Unknown";
  }

  protected override getDefaultContentType(): string {
    return "application/x-www-form-urlencoded";
  }
}
