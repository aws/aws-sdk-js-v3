import {
  HttpBindingProtocol,
  HttpInterceptingShapeDeserializer,
  HttpInterceptingShapeSerializer,
} from "@smithy/core/protocols";
import type { TypeRegistry } from "@smithy/core/schema";
import { NormalizedSchema } from "@smithy/core/schema";
import type {
  ClientProtocol,
  EndpointBearer,
  HandlerExecutionContext,
  HttpRequest as IHttpRequest,
  HttpResponse as IHttpResponse,
  MetadataBearer,
  OperationSchema,
  ResponseMetadata,
  SerdeFunctions,
  ShapeDeserializer,
  ShapeSerializer,
  TimestampDateTimeSchema,
} from "@smithy/types";

import type { AwsRestXmlProtocolDeclClass } from "./AwsRestXmlProtocolDeclClass";
import { ProtocolLib } from "../ProtocolLib";
import { loadRestXmlErrorCode } from "./parseXmlBody";
import type { XmlSettings } from "./XmlCodec";
import type { XmlCodec2 } from "./XmlCodec2";

/**
 * @public
 */
export interface AwsRestXmlProtocolOptions {
  defaultNamespace: string;
  xmlNamespace: string;
  errorTypeRegistries?: TypeRegistry[];
}

/**
 * @public
 */
export interface AwsRestXmlProtocolConstructor {
  new (options: AwsRestXmlProtocolOptions): AwsRestXmlProtocolDeclClass;
}

/**
 * @internal
 */
export type XmlCodec2Constructor = new (settings: XmlSettings) => XmlCodec2;

/**
 * Exposes the protected members, which the exported constructor type leaves out.
 *
 * @internal
 */
export type AwsRestXmlProtocolBaseConstructor = new (options: AwsRestXmlProtocolOptions) => AwsRestXmlProtocolBase;

/**
 * @internal
 */
export const bindAwsRestXmlProtocol = (XmlCodec2: XmlCodec2Constructor): AwsRestXmlProtocolBaseConstructor =>
  class AwsRestXmlProtocol extends AwsRestXmlProtocolBase {
    public constructor(options: AwsRestXmlProtocolOptions) {
      super(options, XmlCodec2);
    }
  };

/**
 * @internal
 */
export class AwsRestXmlProtocolBase extends (HttpBindingProtocol as typeof AwsRestXmlProtocolDeclClass) {
  private readonly codec: XmlCodec2;
  protected serializer: ShapeSerializer<string | Uint8Array>;
  protected deserializer: ShapeDeserializer<string | Uint8Array>;
  private readonly mixin = new ProtocolLib();

  public constructor(options: AwsRestXmlProtocolOptions, XmlCodec2: XmlCodec2Constructor) {
    super(options);
    const settings: XmlSettings = {
      timestampFormat: {
        useTrait: true,
        default: 5 as const satisfies TimestampDateTimeSchema,
      },
      httpBindings: true,
      xmlNamespace: options.xmlNamespace,
      serviceNamespace: options.defaultNamespace,
    };
    this.codec = new XmlCodec2(settings);
    this.serializer = new HttpInterceptingShapeSerializer(this.codec.createSerializer(), settings);
    this.deserializer = new HttpInterceptingShapeDeserializer(this.codec.createDeserializer(), settings);
  }

  public getPayloadCodec(): XmlCodec2 {
    return this.codec;
  }

  public getShapeId(): string {
    return "aws.protocols#restXml";
  }

  public async serializeRequest<Input extends object>(
    operationSchema: OperationSchema,
    input: Input,
    context: HandlerExecutionContext & SerdeFunctions & EndpointBearer
  ): Promise<IHttpRequest> {
    const request = await super.serializeRequest(operationSchema, input, context);
    const inputSchema = NormalizedSchema.of(operationSchema.input);

    if (!request.headers["content-type"]) {
      const contentType = this.mixin.resolveRestContentType(this.getDefaultContentType(), inputSchema);
      if (contentType) {
        request.headers["content-type"] = contentType;
      }
    }

    if (
      typeof request.body === "string" &&
      request.headers["content-type"] === this.getDefaultContentType() &&
      !request.body.startsWith("<?xml ") &&
      !this.hasUnstructuredPayloadBinding(inputSchema)
    ) {
      // string type excludes event streams.
      // if the body is a string, it is either XML serialized from a structure
      // or a text payload. We exclude text payloads by checking
      // whether the schema has a payload binding.
      request.body = '<?xml version="1.0" encoding="UTF-8"?>' + request.body;
    }

    // content-length header is set by the contentLengthMiddleware.

    return request;
  }

  public async deserializeResponse<Output extends MetadataBearer>(
    operationSchema: OperationSchema,
    context: HandlerExecutionContext & SerdeFunctions,
    response: IHttpResponse
  ): Promise<Output> {
    return super.deserializeResponse<Output>(operationSchema, context, response);
  }

  protected override async handleError(
    operationSchema: OperationSchema,
    context: HandlerExecutionContext & SerdeFunctions,
    response: IHttpResponse,
    dataObject: any,
    metadata: ResponseMetadata
  ): Promise<never> {
    const errorIdentifier = loadRestXmlErrorCode(response, dataObject) ?? "Unknown";
    this.mixin.compose(this.compositeErrorRegistry, errorIdentifier, this.options.defaultNamespace);

    // see https://smithy.io/2.0/aws/protocols/aws-restxml-protocol.html#error-response-serialization
    if (dataObject.Error && typeof dataObject.Error === "object") {
      for (const key of Object.keys(dataObject.Error)) {
        dataObject[key] = dataObject.Error[key];
        if (key.toLowerCase() === "message") {
          dataObject.message = dataObject.Error[key];
        }
      }
    }
    if (dataObject.RequestId && !metadata.requestId) {
      metadata.requestId = dataObject.RequestId;
    }

    const { errorSchema, errorMetadata } = await this.mixin.getErrorSchemaOrThrowBaseException(
      errorIdentifier,
      this.options.defaultNamespace,
      response,
      dataObject,
      metadata
    );

    const ns = NormalizedSchema.of(errorSchema);
    const message =
      dataObject.Error?.message ??
      dataObject.Error?.Message ??
      dataObject.message ??
      dataObject.Message ??
      "UnknownError";
    const ErrorCtor = this.compositeErrorRegistry.getErrorCtor(errorSchema) ?? Error;
    const exception = new ErrorCtor({});

    await this.deserializeHttpMessage(errorSchema, context, response, dataObject);
    const output = {} as any;
    const errorDeserializer = this.codec.createDeserializer();
    for (const [name, member] of ns.structIterator()) {
      const target = member.getMergedTraits().xmlName ?? name;
      const value = dataObject.Error?.[target] ?? dataObject[target];
      output[name] = errorDeserializer.readSchema(member, value);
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

  protected override getDefaultContentType(): string {
    return "application/xml";
  }

  private hasUnstructuredPayloadBinding(ns: NormalizedSchema): boolean {
    for (const [, member] of ns.structIterator()) {
      if (member.getMergedTraits().httpPayload) {
        // all struct members can be http payloads, but the serialization of
        // simple types are probably not in XML format.
        return !(member.isStructSchema() || member.isMapSchema() || member.isListSchema());
      }
    }
    return false;
  }
}
