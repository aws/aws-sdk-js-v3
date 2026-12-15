// smithy-typescript generated code
import { buildQueryString } from "@smithy/core/protocols";
import type { Encoder as __Encoder } from "@smithy/types";
import { expect, test as it } from "vitest";

import { AllQueryStringTypesCommand } from "../../src/commands/AllQueryStringTypesCommand";
import { ConstantAndVariableQueryStringCommand } from "../../src/commands/ConstantAndVariableQueryStringCommand";
import { ConstantQueryStringCommand } from "../../src/commands/ConstantQueryStringCommand";
import { DatetimeOffsetsCommand } from "../../src/commands/DatetimeOffsetsCommand";
import { DocumentTypeAsMapValueCommand } from "../../src/commands/DocumentTypeAsMapValueCommand";
import { DocumentTypeAsPayloadCommand } from "../../src/commands/DocumentTypeAsPayloadCommand";
import { DocumentTypeCommand } from "../../src/commands/DocumentTypeCommand";
import { DuplexStreamCommand } from "../../src/commands/DuplexStreamCommand";
import { DuplexStreamWithInitialMessagesCommand } from "../../src/commands/DuplexStreamWithInitialMessagesCommand";
import { EmptyInputAndEmptyOutputCommand } from "../../src/commands/EmptyInputAndEmptyOutputCommand";
import { EndpointOperationCommand } from "../../src/commands/EndpointOperationCommand";
import { EndpointWithHostLabelOperationCommand } from "../../src/commands/EndpointWithHostLabelOperationCommand";
import { FractionalSecondsCommand } from "../../src/commands/FractionalSecondsCommand";
import { GreetingWithErrorsCommand } from "../../src/commands/GreetingWithErrorsCommand";
import { HostWithPathOperationCommand } from "../../src/commands/HostWithPathOperationCommand";
import { HttpChecksumRequiredCommand } from "../../src/commands/HttpChecksumRequiredCommand";
import { HttpEmptyPrefixHeadersCommand } from "../../src/commands/HttpEmptyPrefixHeadersCommand";
import { HttpEnumPayloadCommand } from "../../src/commands/HttpEnumPayloadCommand";
import { HttpPayloadTraitsCommand } from "../../src/commands/HttpPayloadTraitsCommand";
import { HttpPayloadTraitsWithMediaTypeCommand } from "../../src/commands/HttpPayloadTraitsWithMediaTypeCommand";
import { HttpPayloadWithStructureCommand } from "../../src/commands/HttpPayloadWithStructureCommand";
import { HttpPayloadWithUnionCommand } from "../../src/commands/HttpPayloadWithUnionCommand";
import { HttpPrefixHeadersCommand } from "../../src/commands/HttpPrefixHeadersCommand";
import { HttpPrefixHeadersInResponseCommand } from "../../src/commands/HttpPrefixHeadersInResponseCommand";
import { HttpQueryParamsOnlyOperationCommand } from "../../src/commands/HttpQueryParamsOnlyOperationCommand";
import { HttpRequestWithFloatLabelsCommand } from "../../src/commands/HttpRequestWithFloatLabelsCommand";
import { HttpRequestWithGreedyLabelInPathCommand } from "../../src/commands/HttpRequestWithGreedyLabelInPathCommand";
import {
  HttpRequestWithLabelsAndTimestampFormatCommand,
} from "../../src/commands/HttpRequestWithLabelsAndTimestampFormatCommand";
import { HttpRequestWithLabelsCommand } from "../../src/commands/HttpRequestWithLabelsCommand";
import { HttpRequestWithRegexLiteralCommand } from "../../src/commands/HttpRequestWithRegexLiteralCommand";
import { HttpResponseCodeCommand } from "../../src/commands/HttpResponseCodeCommand";
import { HttpStringPayloadCommand } from "../../src/commands/HttpStringPayloadCommand";
import { IgnoreQueryParamsInResponseCommand } from "../../src/commands/IgnoreQueryParamsInResponseCommand";
import { InputAndOutputWithHeadersCommand } from "../../src/commands/InputAndOutputWithHeadersCommand";
import { InputStreamCommand } from "../../src/commands/InputStreamCommand";
import { InputStreamWithInitialRequestCommand } from "../../src/commands/InputStreamWithInitialRequestCommand";
import { JsonBlobsCommand } from "../../src/commands/JsonBlobsCommand";
import { JsonEnumsCommand } from "../../src/commands/JsonEnumsCommand";
import { JsonIntEnumsCommand } from "../../src/commands/JsonIntEnumsCommand";
import { JsonListsCommand } from "../../src/commands/JsonListsCommand";
import { JsonMapsCommand } from "../../src/commands/JsonMapsCommand";
import { JsonTimestampsCommand } from "../../src/commands/JsonTimestampsCommand";
import { JsonUnionsCommand } from "../../src/commands/JsonUnionsCommand";
import { MediaTypeHeaderCommand } from "../../src/commands/MediaTypeHeaderCommand";
import { NoInputAndNoOutputCommand } from "../../src/commands/NoInputAndNoOutputCommand";
import { NoInputAndOutputCommand } from "../../src/commands/NoInputAndOutputCommand";
import { NullAndEmptyHeadersClientCommand } from "../../src/commands/NullAndEmptyHeadersClientCommand";
import { OmitsNullSerializesEmptyStringCommand } from "../../src/commands/OmitsNullSerializesEmptyStringCommand";
import { OmitsSerializingEmptyListsCommand } from "../../src/commands/OmitsSerializingEmptyListsCommand";
import { OperationWithDefaultsCommand } from "../../src/commands/OperationWithDefaultsCommand";
import { OperationWithNestedStructureCommand } from "../../src/commands/OperationWithNestedStructureCommand";
import { OutputStreamCommand } from "../../src/commands/OutputStreamCommand";
import { OutputStreamWithInitialResponseCommand } from "../../src/commands/OutputStreamWithInitialResponseCommand";
import { PostPlayerActionCommand } from "../../src/commands/PostPlayerActionCommand";
import { PostUnionWithJsonNameCommand } from "../../src/commands/PostUnionWithJsonNameCommand";
import { PutWithContentEncodingCommand } from "../../src/commands/PutWithContentEncodingCommand";
import { QueryIdempotencyTokenAutoFillCommand } from "../../src/commands/QueryIdempotencyTokenAutoFillCommand";
import { QueryParamsAsStringListMapCommand } from "../../src/commands/QueryParamsAsStringListMapCommand";
import { QueryPrecedenceCommand } from "../../src/commands/QueryPrecedenceCommand";
import { RecursiveShapesCommand } from "../../src/commands/RecursiveShapesCommand";
import { SimpleScalarPropertiesCommand } from "../../src/commands/SimpleScalarPropertiesCommand";
import { SparseJsonListsCommand } from "../../src/commands/SparseJsonListsCommand";
import { SparseJsonMapsCommand } from "../../src/commands/SparseJsonMapsCommand";
import { StreamingTraitsCommand } from "../../src/commands/StreamingTraitsCommand";
import { StreamingTraitsRequireLengthCommand } from "../../src/commands/StreamingTraitsRequireLengthCommand";
import { StreamingTraitsWithMediaTypeCommand } from "../../src/commands/StreamingTraitsWithMediaTypeCommand";
import { TestBodyStructureCommand } from "../../src/commands/TestBodyStructureCommand";
import { TestGetNoInputNoPayloadCommand } from "../../src/commands/TestGetNoInputNoPayloadCommand";
import { TestGetNoPayloadCommand } from "../../src/commands/TestGetNoPayloadCommand";
import { TestPayloadBlobCommand } from "../../src/commands/TestPayloadBlobCommand";
import { TestPayloadStructureCommand } from "../../src/commands/TestPayloadStructureCommand";
import { TestPostNoInputNoPayloadCommand } from "../../src/commands/TestPostNoInputNoPayloadCommand";
import { TestPostNoPayloadCommand } from "../../src/commands/TestPostNoPayloadCommand";
import { TimestampFormatHeadersCommand } from "../../src/commands/TimestampFormatHeadersCommand";
import { UnitInputAndOutputCommand } from "../../src/commands/UnitInputAndOutputCommand";
import { RestJsonProtocolClient } from "../../src/RestJsonProtocolClient";
import { Readable } from "node:stream";
import { HttpRequest, HttpResponse, type HttpHandler } from "@smithy/core/protocols";
import type { Endpoint, HeaderBag, HttpHandlerOptions } from "@smithy/types";

/**
 * Throws an expected exception that contains the serialized request.
 */
class EXPECTED_REQUEST_SERIALIZATION_ERROR extends Error {
  constructor(readonly request: HttpRequest) {
    super();
  }
}

/**
 * Throws an EXPECTED_REQUEST_SERIALIZATION_ERROR error before sending a
 * request. The thrown exception contains the serialized request.
 */
class RequestSerializationTestHandler implements HttpHandler {
  handle(request: HttpRequest, options?: HttpHandlerOptions): Promise<{ response: HttpResponse }> {
    return Promise.reject(new EXPECTED_REQUEST_SERIALIZATION_ERROR(request));
  }
  updateHttpClientConfig(key: never, value: never): void {}
  httpHandlerConfigs() {
    return {};
  }
}

/**
 * Returns a resolved Promise of the specified response contents.
 */
class ResponseDeserializationTestHandler implements HttpHandler {
  isSuccess: boolean;
  code: number;
  headers: HeaderBag;
  body: string | Uint8Array;
  isBase64Body: boolean;

  constructor(isSuccess: boolean, code: number, headers?: HeaderBag, body?: string) {
    this.isSuccess = isSuccess;
    this.code = code;
    if (headers === undefined) {
      this.headers = {};
    } else {
      this.headers = headers;
    }
    if (body === undefined) {
      body = "";
    }
    this.body = body;
    this.isBase64Body = String(body).length > 0 && Buffer.from(String(body), "base64").toString("base64") === body;
  }

  handle(request: HttpRequest, options?: HttpHandlerOptions): Promise<{ response: HttpResponse }> {
    return Promise.resolve({
      response: new HttpResponse({
        statusCode: this.code,
        headers: this.headers,
        body: this.isBase64Body ? toBytes(this.body as string) : Readable.from([this.body]),
      }),
    });
  }

  updateHttpClientConfig(key: never, value: never): void {}

  httpHandlerConfigs() {
    return {};
  }
}

interface comparableParts {
  [key: string]: string;
}

/**
 * Generates a standard map of un-equal values given input parts.
 */
const compareParts = (expectedParts: comparableParts, generatedParts: comparableParts) => {
  const unequalParts: any = {};
  Object.keys(expectedParts).forEach((key) => {
    if (generatedParts[key] === undefined) {
      unequalParts[key] = { exp: expectedParts[key], gen: undefined };
    } else if (!equivalentContents(expectedParts[key], generatedParts[key])) {
      unequalParts[key] = { exp: expectedParts[key], gen: generatedParts[key] };
    }
  });

  Object.keys(generatedParts).forEach((key) => {
    if (expectedParts[key] === undefined) {
      unequalParts[key] = { exp: undefined, gen: generatedParts[key] };
    }
  });

  if (Object.keys(unequalParts).length !== 0) {
    return unequalParts;
  }
  return undefined;
};

/**
 * Compares all types for equivalent contents, doing nested
 * equality checks based on non-`$metadata`
 * properties that have defined values.
 */
const equivalentContents = (expected: any, generated: any): boolean => {
  if (typeof (global as any).expect === "function") {
    expect(normalizeByteArrayType(generated)).toEqual(normalizeByteArrayType(expected));
    return true;
  }

  let localExpected = expected;

  // Short circuit on equality.
  if (localExpected == generated) {
    return true;
  }

  if (typeof expected !== "object") {
    return expected === generated;
  }

  if (expected instanceof Date || generated instanceof Date) {
    return expected instanceof Date && generated instanceof Date && expected.getTime() === generated.getTime();
  }

  // If a test fails with an issue in the below 6 lines, it's likely
  // due to an issue in the nestedness or existence of the property
  // being compared.
  delete localExpected["$metadata"];
  delete generated["$metadata"];
  Object.keys(localExpected).forEach((key) => localExpected[key] === undefined && delete localExpected[key]);
  Object.keys(generated).forEach((key) => generated[key] === undefined && delete generated[key]);

  const expectedProperties = Object.getOwnPropertyNames(localExpected);
  const generatedProperties = Object.getOwnPropertyNames(generated);

  // Short circuit on different property counts.
  if (expectedProperties.length != generatedProperties.length) {
    return false;
  }

  // Compare properties directly.
  for (var index = 0; index < expectedProperties.length; index++) {
    const propertyName = expectedProperties[index];
    if (!equivalentContents(localExpected[propertyName], generated[propertyName])) {
      return false;
    }
  }

  return true;
};

const clientParams = {
  region: "us-west-2",
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
  apiKey: { apiKey: "apiKey" },
  endpoint: {
    url: new URL("https://localhost/"),
    headers: {
      "x-default-header": ["default-header-value"],
    },
  },
};

/**
 * A wrapper function that shadows `fail` from jest-jasmine2
 * (jasmine2 was replaced with circus in > v27 as the default test runner)
 */
const fail = (error?: any): never => {
  throw new Error(error);
};

/**
 * Hexadecimal to byteArray.
 */
const toBytes = (hex: string) => {
  return Buffer.from(hex, "base64");
};

function normalizeByteArrayType(data: any) {
  // normalize float32 errors
  if (typeof data === "number") {
    const u = new Uint8Array(4);
    const dv = new DataView(u.buffer, u.byteOffset, u.byteLength);
    dv.setFloat32(0, data);
    return dv.getFloat32(0);
  }
  if (!data || typeof data !== "object") {
    return data;
  }
  if (data instanceof Uint8Array) {
    return Uint8Array.from(data);
  }
  if (data instanceof Date) {
    return new Date(data.getTime());
  }
  if (data instanceof String || data instanceof Boolean || data instanceof Number) {
    return data.valueOf();
  }
  const output = {} as any;
  for (const key of Object.getOwnPropertyNames(data)) {
    output[key] = normalizeByteArrayType(data[key]);
  }
  return output;
}

/**
 * Serializes query string parameters with all supported types
 */
it("RestJsonAllQueryStringTypes:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryString: "Hello there",
      queryStringList: [
        "a",
        "b",
        "c",
      ],
      queryStringSet: [
        "a",
        "b",
        "c",
      ],
      queryByte: 1,
      queryShort: 2,
      queryInteger: 3,
      queryIntegerList: [
        1,
        2,
        3,
      ],
      queryIntegerSet: [
        1,
        2,
        3,
      ],
      queryLong: 4,
      queryFloat: 1.1,
      queryDouble: 1.1,
      queryDoubleList: [
        1.1,
        2.1,
        3.1,
      ],
      queryBoolean: true,
      queryBooleanList: [
        true,
        false,
        true,
      ],
      queryTimestamp: new Date(1000),
      queryTimestampList: [
        new Date(1000),
        new Date(2000),
        new Date(3000),
      ],
      queryEnum: "Foo",
      queryEnumList: [
        "Foo",
        "Baz",
        "Bar",
      ],
      queryIntegerEnum: 1,
      queryIntegerEnumList: [
        1,
        2,
        3,
      ],
      queryParamsMapOfStringList: {
        String: [
          "Hello there",
        ],
        StringList: [
          "a",
          "b",
          "c",
        ],
        StringSet: [
          "a",
          "b",
          "c",
        ],
        Byte: [
          "1",
        ],
        Short: [
          "2",
        ],
        Integer: [
          "3",
        ],
        IntegerList: [
          "1",
          "2",
          "3",
        ],
        IntegerSet: [
          "1",
          "2",
          "3",
        ],
        Long: [
          "4",
        ],
        Float: [
          "1.1",
        ],
        Double: [
          "1.1",
        ],
        DoubleList: [
          "1.1",
          "2.1",
          "3.1",
        ],
        Boolean: [
          "true",
        ],
        BooleanList: [
          "true",
          "false",
          "true",
        ],
        Timestamp: [
          "1970-01-01T00:00:01Z",
        ],
        TimestampList: [
          "1970-01-01T00:00:01Z",
          "1970-01-01T00:00:02Z",
          "1970-01-01T00:00:03Z",
        ],
        Enum: [
          "Foo",
        ],
        EnumList: [
          "Foo",
          "Baz",
          "Bar",
        ],
        IntegerEnum: [
          "1",
        ],
        IntegerEnumList: [
          "1",
          "2",
          "3",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("String=Hello%20there");
    expect(queryString).toContain("StringList=a");
    expect(queryString).toContain("StringList=b");
    expect(queryString).toContain("StringList=c");
    expect(queryString).toContain("StringSet=a");
    expect(queryString).toContain("StringSet=b");
    expect(queryString).toContain("StringSet=c");
    expect(queryString).toContain("Byte=1");
    expect(queryString).toContain("Short=2");
    expect(queryString).toContain("Integer=3");
    expect(queryString).toContain("IntegerList=1");
    expect(queryString).toContain("IntegerList=2");
    expect(queryString).toContain("IntegerList=3");
    expect(queryString).toContain("IntegerSet=1");
    expect(queryString).toContain("IntegerSet=2");
    expect(queryString).toContain("IntegerSet=3");
    expect(queryString).toContain("Long=4");
    expect(queryString).toContain("Float=1.1");
    expect(queryString).toContain("Double=1.1");
    expect(queryString).toContain("DoubleList=1.1");
    expect(queryString).toContain("DoubleList=2.1");
    expect(queryString).toContain("DoubleList=3.1");
    expect(queryString).toContain("Boolean=true");
    expect(queryString).toContain("BooleanList=true");
    expect(queryString).toContain("BooleanList=false");
    expect(queryString).toContain("BooleanList=true");
    expect(queryString).toContain("Timestamp=1970-01-01T00%3A00%3A01Z");
    expect(queryString).toContain("TimestampList=1970-01-01T00%3A00%3A01Z");
    expect(queryString).toContain("TimestampList=1970-01-01T00%3A00%3A02Z");
    expect(queryString).toContain("TimestampList=1970-01-01T00%3A00%3A03Z");
    expect(queryString).toContain("Enum=Foo");
    expect(queryString).toContain("EnumList=Foo");
    expect(queryString).toContain("EnumList=Baz");
    expect(queryString).toContain("EnumList=Bar");
    expect(queryString).toContain("IntegerEnum=1");
    expect(queryString).toContain("IntegerEnumList=1");
    expect(queryString).toContain("IntegerEnumList=2");
    expect(queryString).toContain("IntegerEnumList=3");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Handles query string maps
 */
it("RestJsonQueryStringMap:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryParamsMapOfStringList: {
        QueryParamsStringKeyA: [
          "Foo",
        ],
        QueryParamsStringKeyB: [
          "Bar",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("QueryParamsStringKeyA=Foo");
    expect(queryString).toContain("QueryParamsStringKeyB=Bar");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Handles escaping all required characters in the query string.
 */
it("RestJsonQueryStringEscaping:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryString: " %:/?#[]@!$&'()*+,;=😹",
      queryParamsMapOfStringList: {
        String: [
          " %:/?#[]@!$&'()*+,;=😹",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("String=%20%25%3A%2F%3F%23%5B%5D%40%21%24%26%27%28%29%2A%2B%2C%3B%3D%F0%9F%98%B9");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling NaN float query values.
 */
it("RestJsonSupportsNaNFloatQueryValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryFloat: NaN,
      queryDouble: NaN,
      queryParamsMapOfStringList: {
        Float: [
          "NaN",
        ],
        Double: [
          "NaN",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("Float=NaN");
    expect(queryString).toContain("Double=NaN");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling Infinity float query values.
 */
it("RestJsonSupportsInfinityFloatQueryValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryFloat: Infinity,
      queryDouble: Infinity,
      queryParamsMapOfStringList: {
        Float: [
          "Infinity",
        ],
        Double: [
          "Infinity",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("Float=Infinity");
    expect(queryString).toContain("Double=Infinity");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling -Infinity float query values.
 */
it("RestJsonSupportsNegativeInfinityFloatQueryValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryFloat: -Infinity,
      queryDouble: -Infinity,
      queryParamsMapOfStringList: {
        Float: [
          "-Infinity",
        ],
        Double: [
          "-Infinity",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("Float=-Infinity");
    expect(queryString).toContain("Double=-Infinity");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Query values of 0 and false are serialized
 */
it("RestJsonZeroAndFalseQueryValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new AllQueryStringTypesCommand(
    {
      queryInteger: 0,
      queryBoolean: false,
      queryParamsMapOfStringList: {
        Integer: [
          "0",
        ],
        Boolean: [
          "false",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/AllQueryStringTypesInput");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("Integer=0");
    expect(queryString).toContain("Boolean=false");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Mixes constant and variable query string parameters
 */
it("RestJsonConstantAndVariableQueryStringMissingOneValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new ConstantAndVariableQueryStringCommand(
    {
      baz: "bam",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/ConstantAndVariableQueryString");

    expect(
      r.query["maybeSet"],
      `Query key "maybeSet" should have been undefined in ${JSON.stringify(r.query)}`
    ).toBeUndefined();

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("foo=bar");
    expect(queryString).toContain("baz=bam");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Mixes constant and variable query string parameters
 */
it("RestJsonConstantAndVariableQueryStringAllValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new ConstantAndVariableQueryStringCommand(
    {
      baz: "bam",
      maybeSet: "yes",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/ConstantAndVariableQueryString");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("foo=bar");
    expect(queryString).toContain("baz=bam");
    expect(queryString).toContain("maybeSet=yes");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Includes constant query string parameters
 */
it("RestJsonConstantQueryString:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new ConstantQueryStringCommand(
    {
      hello: "hi",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/ConstantQueryString/hi");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("foo=bar");
    expect(queryString).toContain("hello");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Ensures that clients can correctly parse datetime (timestamps) with offsets
 */
it("RestJsonDateTimeWithNegativeOffset:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      "      {\n          \"datetime\": \"2019-12-16T22:48:18-01:00\"\n      }\n"
    ),
  });

  const params: any = {};
  const command = new DatetimeOffsetsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      datetime: new Date(1576540098 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that clients can correctly parse datetime (timestamps) with offsets
 */
it("RestJsonDateTimeWithPositiveOffset:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      "      {\n          \"datetime\": \"2019-12-17T00:48:18+01:00\"\n      }\n"
    ),
  });

  const params: any = {};
  const command = new DatetimeOffsetsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      datetime: new Date(1576540098 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes document types as part of the JSON request payload with no escaping.
 */
it("DocumentTypeInputWithObject:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeCommand(
    {
      stringValue: "string",
      documentValue: {
          "foo": "bar"
      },} as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentType");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringValue\": \"string\",\n    \"documentValue\": {\n        \"foo\": \"bar\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes document types using a string.
 */
it("DocumentInputWithString:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeCommand(
    {
      stringValue: "string",
      documentValue: "hello",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentType");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringValue\": \"string\",\n    \"documentValue\": \"hello\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes document types using a number.
 */
it("DocumentInputWithNumber:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeCommand(
    {
      stringValue: "string",
      documentValue: 10,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentType");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringValue\": \"string\",\n    \"documentValue\": 10\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes document types using a boolean.
 */
it("DocumentInputWithBoolean:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeCommand(
    {
      stringValue: "string",
      documentValue: true,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentType");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringValue\": \"string\",\n    \"documentValue\": true\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes document types using a list.
 */
it("DocumentInputWithList:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeCommand(
    {
      stringValue: "string",
      documentValue: [
        true,
        "hi",
        [
          1,
          2,
        ],
        {
            "foo": {
                "baz": [
                    3,
                    4
                ]
            }
        },],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentType");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringValue\": \"string\",\n    \"documentValue\": [\n        true,\n        \"hi\",\n        [\n            1,\n            2\n        ],\n        {\n            \"foo\": {\n                \"baz\": [\n                    3,\n                    4\n                ]\n            }\n        }\n    ]\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes documents as part of the JSON response payload with no escaping.
 */
it("DocumentOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": \"string\",\n    \"documentValue\": {\n        \"foo\": \"bar\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringValue: "string",
      documentValue: {
          "foo": "bar"
      },},
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Document types can be JSON scalars too.
 */
it("DocumentOutputString:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": \"string\",\n    \"documentValue\": \"hello\"\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringValue: "string",
      documentValue: "hello",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Document types can be JSON scalars too.
 */
it("DocumentOutputNumber:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": \"string\",\n    \"documentValue\": 10\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringValue: "string",
      documentValue: 10,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Document types can be JSON scalars too.
 */
it("DocumentOutputBoolean:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": \"string\",\n    \"documentValue\": false\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringValue: "string",
      documentValue: false,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Document types can be JSON arrays.
 */
it("DocumentOutputArray:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": \"string\",\n    \"documentValue\": [\n        true,\n        false\n    ]\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringValue: "string",
      documentValue: [
        true,
        false,
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a map that uses documents as the value.
 */
it("DocumentTypeAsMapValueInput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeAsMapValueCommand(
    {
      docValuedMap: {
        foo: {
            "f": 1,
            "o": 2
        },bar: [
          "b",
          "a",
          "r",
        ],
        baz: "BAZ",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentTypeAsMapValue");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"docValuedMap\": {\n        \"foo\": { \"f\": 1, \"o\": 2 },\n        \"bar\": [ \"b\", \"a\", \"r\" ],\n        \"baz\": \"BAZ\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a map that uses documents as the value.
 */
it("DocumentTypeAsMapValueOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"docValuedMap\": {\n        \"foo\": { \"f\": 1, \"o\": 2 },\n        \"bar\": [ \"b\", \"a\", \"r\" ],\n        \"baz\": \"BAZ\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeAsMapValueCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      docValuedMap: {
        foo: {
            "f": 1,
            "o": 2
        },bar: [
          "b",
          "a",
          "r",
        ],
        baz: "BAZ",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a document as the target of the httpPayload trait.
 */
it("DocumentTypeAsPayloadInput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeAsPayloadCommand(
    {
      documentValue: {
          "foo": "bar"
      },} as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentTypeAsPayload");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"foo\": \"bar\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a document as the target of the httpPayload trait using a string.
 */
it("DocumentTypeAsPayloadInputString:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new DocumentTypeAsPayloadCommand(
    {
      documentValue: "hello",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/DocumentTypeAsPayload");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "\"hello\"";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a document as the target of the httpPayload trait.
 */
it("DocumentTypeAsPayloadOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"foo\": \"bar\"\n}"
    ),
  });

  const params: any = {};
  const command = new DocumentTypeAsPayloadCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      documentValue: {
          "foo": "bar"
      },},
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a document as a payload string.
 */
it("DocumentTypeAsPayloadOutputString:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "\"hello\""
    ),
  });

  const params: any = {};
  const command = new DocumentTypeAsPayloadCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      documentValue: "hello",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

import { cbor } from "@smithy/core/cbor";
import { EventStreamCodec, Int64 } from "@smithy/core/event-streams";
import { fromUtf8, toUtf8 } from "@smithy/core/serde";
import type { Message, MessageHeaders } from "@smithy/types";

/**
 * Event header as written in the protocol test model. Binary values are
 * base64 and timestamps are epoch milliseconds.
 */
type EventHeaderSpec =
  | { type: "boolean"; value: boolean }
  | { type: "byte"; value: number }
  | { type: "short"; value: number }
  | { type: "integer"; value: number }
  | { type: "long"; value: number }
  | { type: "timestamp"; value: number }
  | { type: "binary"; value: string }
  | { type: "string"; value: string };

/**
 * Expected or scripted event stream message from the protocol test model.
 * Bodies are base64.
 */
interface EventMessageSpec {
  headers: Record<string, EventHeaderSpec>;
  body?: string;
  bodyMediaType?: string;
  bytes?: string;
  forbidHeaders?: string[];
  requireHeaders?: string[];
}

const eventStreamCodec = new EventStreamCodec(toUtf8, fromUtf8);

/**
 * Responds with the scripted event stream and records the request, decoding
 * its body as an event stream when the test sends events.
 */
class EventStreamTestHandler implements HttpHandler {
  public request?: HttpRequest;
  public requestMessages: Message[] = [];

  constructor(
    private readonly response: {
      statusCode: number;
      headers: Record<string, string>;
      body?: string;
      messages?: EventMessageSpec[];
      decodeRequestEvents: boolean;
    }
  ) {}

  async handle(request: HttpRequest, options?: HttpHandlerOptions): Promise<{ response: HttpResponse }> {
    this.request = request;
    if (this.response.decodeRequestEvents) {
      this.requestMessages = decodeEventStreamMessages(await collectBody(request.body));
    }
    const messages = this.response.messages;
    const body =
      this.response.body !== undefined
        ? Buffer.from(this.response.body, "base64")
        : messages
          ? Buffer.concat(messages.map((message) => Buffer.from(encodeEventStreamMessage(message))))
          : Buffer.from(cbor.serialize({}));
    return {
      response: new HttpResponse({
        statusCode: this.response.statusCode,
        headers: this.response.headers,
        body: Readable.from([body]),
      }),
    };
  }

  updateHttpClientConfig(key: never, value: never): void {}

  httpHandlerConfigs() {
    return {};
  }
}

function encodeEventStreamMessage(spec: EventMessageSpec): Uint8Array {
  if (spec.bytes !== undefined) {
    return Buffer.from(spec.bytes, "base64");
  }
  const headers: MessageHeaders = {};
  for (const [name, header] of Object.entries(spec.headers)) {
    headers[name] = toMessageHeaderValue(header);
  }
  return eventStreamCodec.encode({
    headers,
    body: spec.body ? Buffer.from(spec.body, "base64") : new Uint8Array(0),
  });
}

function toMessageHeaderValue(header: EventHeaderSpec): MessageHeaders[string] {
  switch (header.type) {
    case "long":
      return { type: "long", value: Int64.fromNumber(header.value) };
    case "timestamp":
      return { type: "timestamp", value: new Date(header.value) };
    case "binary":
      return { type: "binary", value: Buffer.from(header.value, "base64") };
    default:
      return header;
  }
}

function describeHeaderValue(header: MessageHeaders[string]): string {
  switch (header.type) {
    case "binary":
      return `binary:${Buffer.from(header.value).toString("base64")}`;
    case "timestamp":
      return `timestamp:${header.value.getTime()}`;
    default:
      return `${header.type}:${String(header.value)}`;
  }
}

async function collectBody(body: unknown): Promise<Uint8Array> {
  const chunks: Uint8Array[] = [];
  for await (const chunk of body as AsyncIterable<Uint8Array | string>) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

function decodeEventStreamMessages(bytes: Uint8Array): Message[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const messages: Message[] = [];
  for (let offset = 0; offset < bytes.byteLength;) {
    const length = view.getUint32(offset);
    const message = eventStreamCodec.decode(bytes.subarray(offset, offset + length));
    offset += length;
    if (message.headers[":chunk-signature"]) {
      // SigV4 event stream signing wraps each message in a signed frame and ends with an empty signed frame.
      messages.push(...decodeEventStreamMessages(message.body));
    } else {
      messages.push(message);
    }
  }
  return messages;
}

function assertEventStreamMessages(actual: Message[], expected: EventMessageSpec[]) {
  expect.soft(actual.length, "number of event stream messages").toBe(expected.length);
  expected.forEach((spec, index) => {
    if (actual[index]) {
      assertEventStreamMessage(actual[index], spec, index);
    }
  });
}

function assertEventStreamMessage(actual: Message, expected: EventMessageSpec, index: number) {
  const label = `message ${index}`;
  for (const [name, header] of Object.entries(expected.headers)) {
    const actualHeader = actual.headers[name];
    expect.soft(actualHeader, `${label} header ${name}`).toBeDefined();
    if (actualHeader) {
      expect
        .soft(describeHeaderValue(actualHeader), `${label} header ${name}`)
        .toEqual(describeHeaderValue(toMessageHeaderValue(header)));
    }
  }
  for (const name of expected.forbidHeaders ?? []) {
    expect.soft(actual.headers[name], `${label} forbidden header ${name}`).toBeUndefined();
  }
  for (const name of expected.requireHeaders ?? []) {
    expect.soft(actual.headers[name], `${label} required header ${name}`).toBeDefined();
  }
  if (expected.body !== undefined) {
    assertEventBody(actual.body, Buffer.from(expected.body, "base64"), expected.bodyMediaType, label);
  }
}

function assertEventBody(actual: Uint8Array, expected: Uint8Array, mediaType: string | undefined, label: string) {
  if (expected.byteLength === 0) {
    expect.soft(actual.byteLength, `${label} body`).toBe(0);
  } else if (mediaType === "application/cbor") {
    expect.soft(cbor.deserialize(actual), `${label} body`).toEqual(cbor.deserialize(expected));
  } else if (mediaType === "application/json") {
    expect.soft(JSON.parse(toUtf8(actual)), `${label} body`).toEqual(JSON.parse(toUtf8(expected)));
  } else {
    expect
      .soft(Buffer.from(actual).toString("base64"), `${label} body`)
      .toEqual(Buffer.from(expected).toString("base64"));
  }
}

function assertInitialHttpRequest(
  request: HttpRequest | undefined,
  expected: {
    method?: string;
    uri?: string;
    headers?: Record<string, string>;
    forbidHeaders?: string[];
    requireHeaders?: string[];
  }
) {
  expect(request, "the handler should have received a request").toBeDefined();
  if (expected.method !== undefined) {
    expect.soft(request!.method).toBe(expected.method);
  }
  if (expected.uri !== undefined) {
    expect.soft(request!.path).toBe(expected.uri);
  }
  const headers = Object.fromEntries(Object.entries(request!.headers).map(([k, v]) => [k.toLowerCase(), v]));
  for (const [name, value] of Object.entries(expected.headers ?? {})) {
    expect.soft(headers[name.toLowerCase()], `request header ${name}`).toBe(value);
  }
  for (const name of expected.forbidHeaders ?? []) {
    expect.soft(headers[name.toLowerCase()], `forbidden request header ${name}`).toBeUndefined();
  }
  for (const name of expected.requireHeaders ?? []) {
    expect.soft(headers[name.toLowerCase()], `required request header ${name}`).toBeDefined();
  }
}

it("DuplexBooleanHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "booleanHeader": { type: "boolean", value: true },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgC4J9Ws",
    },
  ]);
});

it.skip("DuplexByteHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        byteHeader: 1,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "byteHeader": { type: "byte", value: 1 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASQAAADlvxG1ZDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYnl0ZUhlYWRlcgIBKFTmjg==",
    },
  ]);
});

it.skip("DuplexShortHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        shortHeader: 2,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "shortHeader": { type: "short", value: 2 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMLc2hvcnRIZWFkZXIDAAL1ETsK",
    },
  ]);
});

it("DuplexIntegerHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        intHeader: 3,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "intHeader": { type: "integer", value: 3 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMJaW50SGVhZGVyBAAAAAPlyUrb",
    },
  ]);
});

it("DuplexLongHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        longHeader: 4294967294,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
        "longHeader": { type: "long", value: 4294967294 },
      },
      bytes: "AAAAUAAAAEAr7VEyDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKbG9uZ0hlYWRlcgUAAAAA/////udnd/I=",
    },
  ]);
});

it("DuplexBlobHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        blobHeader: Uint8Array.from("foo", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "blobHeader": { type: "binary", value: "Zm9v" },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAATQAAAD2dKQ+ADTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYmxvYkhlYWRlcgYAA2Zvb5sbbGM=",
    },
  ]);
});

it("DuplexStringHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        stringHeader: "foo",
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
        "stringHeader": { type: "string", value: "foo" },
      },
      bytes: "AAAATwAAAD8J5z3MDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMMc3RyaW5nSGVhZGVyBwADZm9vxT+2MA==",
    },
  ]);
});

it("DuplexTimestampHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        timestampHeader: new Date("2024-10-31T14:15:14Z"),
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "timestampHeader": { type: "timestamp", value: 1730384114000 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAAVQAAAEWTZyrNDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMPdGltZXN0YW1wSGVhZGVyCAAAAZLi7jFQ6uV3Eg==",
    },
  ]);
});

it("DuplexMultipleHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
        stringHeader: "foo",
        blobHeader: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "blobHeader": { type: "binary", value: "YmFy" },
        "booleanHeader": { type: "boolean", value: true },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
        "stringHeader": { type: "string", value: "foo" },
      },
      bytes: "AAAAbwAAAF+FlHOQDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgAMc3RyaW5nSGVhZGVyBwADZm9vCmJsb2JIZWFkZXIGAANiYXIDXbo7",
    },
  ]);
});

it("DuplexStringPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      stringPayload: {
        payload: "foo",
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "stringPayload" },
        ":content-type": { type: "string", value: "text/plain" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "Zm9v",
      bodyMediaType: "text/plain",
      bytes: "AAAAYAAAAE30fZUJDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADXN0cmluZ1BheWxvYWQNOmNvbnRlbnQtdHlwZQcACnRleHQvcGxhaW5mb29G1ELr",
    },
  ]);
});

it("DuplexBlobPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      blobPayload: {
        payload: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "blobPayload" },
        ":content-type": { type: "string", value: "application/octet-stream" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "YmFy",
      bodyMediaType: "application/octet-stream",
      bytes: "AAAAbAAAAFkrV6x1DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAC2Jsb2JQYXlsb2FkDTpjb250ZW50LXR5cGUHABhhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW1iYXJv5nGJ",
    },
  ]);
});

it("DuplexStructurePayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      structurePayload: {
        payload: {
          structureMember: "foo",
        } as any,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "structurePayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJmb28ifQ==",
      bodyMediaType: "application/json",
      bytes: "AAAAfwAAAFacqFy2DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAEHN0cnVjdHVyZVBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257InN0cnVjdHVyZU1lbWJlciI6ImZvbyJ9rcIRVA==",
    },
  ]);
});

it("DuplexUnionPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      unionPayload: {
        payload: {
          unionMember: "bar",
        } as any,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "unionPayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJ1bmlvbk1lbWJlciI6ImJhciJ9",
      bodyMediaType: "application/json",
      bytes: "AAAAdwAAAFKrtdNuDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADHVuaW9uUGF5bG9hZA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbnsidW5pb25NZW1iZXIiOiJiYXIifcZDMD4=",
    },
  ]);
});

it("DuplexHeadersAndExplicitPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        } as any,
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "header": { type: "string", value: "foo" },
        ":event-type": { type: "string", value: "headersAndExplicitPayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
      bodyMediaType: "application/json",
      bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifTafKXs=",
    },
  ]);
});

it("DuplexHeadersAndImplicitPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headersAndImplicitPayload: {
        header: "foo",
        payload: "bar",
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "header": { type: "string", value: "foo" },
        ":event-type": { type: "string", value: "headersAndImplicitPayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJwYXlsb2FkIjoiYmFyIn0=",
      bodyMediaType: "application/json",
      bytes: "AAAAjQAAAGxoUIY5DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRJbXBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJwYXlsb2FkIjoiYmFyIn15lZtT",
    },
  ]);
});

it("DuplexClientErrorInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      error: {
        message: "foo",
      } as any,
    } as any,
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":exception-type": { type: "string", value: "error" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "exception" },
      },
      body: "eyJtZXNzYWdlIjoiZm9vIn0=",
      bodyMediaType: "application/json",
      bytes: "AAAAdAAAAFObEpkoDTptZXNzYWdlLXR5cGUHAAlleGNlcHRpb24POmV4Y2VwdGlvbi10eXBlBwAFZXJyb3INOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257Im1lc3NhZ2UiOiJmb28ifTua1S8=",
    },
  ]);
});

it("DuplexBooleanHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "booleanHeader": { type: "boolean", value: true },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgC4J9Ws",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexByteHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "byteHeader": { type: "byte", value: 1 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASQAAADlvxG1ZDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYnl0ZUhlYWRlcgIBKFTmjg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        byteHeader: 1,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexShortHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "shortHeader": { type: "short", value: 2 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMLc2hvcnRIZWFkZXIDAAL1ETsK",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        shortHeader: 2,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexIntegerHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "intHeader": { type: "integer", value: 3 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMJaW50SGVhZGVyBAAAAAPlyUrb",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        intHeader: 3,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexLongHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
          "longHeader": { type: "long", value: 4294967294 },
        },
        bytes: "AAAAUAAAAEAr7VEyDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKbG9uZ0hlYWRlcgUAAAAA/////udnd/I=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        longHeader: BigInt("4294967294"),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexBlobHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "blobHeader": { type: "binary", value: "Zm9v" },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAATQAAAD2dKQ+ADTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYmxvYkhlYWRlcgYAA2Zvb5sbbGM=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        blobHeader: Uint8Array.from("foo", (c) => c.charCodeAt(0)),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexStringHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
          "stringHeader": { type: "string", value: "foo" },
        },
        bytes: "AAAATwAAAD8J5z3MDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMMc3RyaW5nSGVhZGVyBwADZm9vxT+2MA==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        stringHeader: "foo",
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexTimestampHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "timestampHeader": { type: "timestamp", value: 1730384114000 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAAVQAAAEWTZyrNDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMPdGltZXN0YW1wSGVhZGVyCAAAAZLi7jFQ6uV3Eg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        timestampHeader: new Date("2024-10-31T14:15:14Z"),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexMultipleHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "blobHeader": { type: "binary", value: "YmFy" },
          "booleanHeader": { type: "boolean", value: true },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
          "stringHeader": { type: "string", value: "foo" },
        },
        bytes: "AAAAbwAAAF+FlHOQDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgAMc3RyaW5nSGVhZGVyBwADZm9vCmJsb2JIZWFkZXIGAANiYXIDXbo7",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
        stringHeader: "foo",
        blobHeader: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexStringPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "stringPayload" },
          ":content-type": { type: "string", value: "text/plain" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "Zm9v",
        bodyMediaType: "text/plain",
        bytes: "AAAAYAAAAE30fZUJDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADXN0cmluZ1BheWxvYWQNOmNvbnRlbnQtdHlwZQcACnRleHQvcGxhaW5mb29G1ELr",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      stringPayload: {
        payload: "foo",
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexBlobPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "blobPayload" },
          ":content-type": { type: "string", value: "application/octet-stream" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "YmFy",
        bodyMediaType: "application/octet-stream",
        bytes: "AAAAbAAAAFkrV6x1DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAC2Jsb2JQYXlsb2FkDTpjb250ZW50LXR5cGUHABhhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW1iYXJv5nGJ",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      blobPayload: {
        payload: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexStructurePayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "structurePayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJmb28ifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAfwAAAFacqFy2DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAEHN0cnVjdHVyZVBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257InN0cnVjdHVyZU1lbWJlciI6ImZvbyJ9rcIRVA==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      structurePayload: {
        payload: {
          structureMember: "foo",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexUnionPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "unionPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJ1bmlvbk1lbWJlciI6ImJhciJ9",
        bodyMediaType: "application/json",
        bytes: "AAAAdwAAAFKrtdNuDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADHVuaW9uUGF5bG9hZA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbnsidW5pb25NZW1iZXIiOiJiYXIifcZDMD4=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      unionPayload: {
        payload: {
          unionMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexHeadersAndExplicitPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndExplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifTafKXs=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexHeadersAndImplicitPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndImplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJwYXlsb2FkIjoiYmFyIn0=",
        bodyMediaType: "application/json",
        bytes: "AAAAjQAAAGxoUIY5DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRJbXBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJwYXlsb2FkIjoiYmFyIn15lZtT",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headersAndImplicitPayload: {
        header: "foo",
        payload: "bar",
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("DuplexClientErrorOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":exception-type": { type: "string", value: "error" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "exception" },
        },
        body: "eyJtZXNzYWdlIjoiZm9vIn0=",
        bodyMediaType: "application/json",
        bytes: "AAAAdAAAAFObEpkoDTptZXNzYWdlLXR5cGUHAAlleGNlcHRpb24POmV4Y2VwdGlvbi10eXBlBwAFZXJyb3INOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257Im1lc3NhZ2UiOiJmb28ifTua1S8=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  expect(thrown.name).toBe("ErrorEvent");
  const expectedError: any = [
    {
      message: "foo",
    },
  ][0];
  Object.keys(expectedError).forEach((key) => expect(thrown[key]).toEqual(expectedError[key]));
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must be able to handle structured, but unmodeled errors.
 */
it("DuplexClientUnexpectedErrorOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":error-code": { type: "string", value: "internal-error" },
          ":message-type": { type: "string", value: "error" },
          ":error-message": { type: "string", value: "An unknown error occurred." },
        },
        bytes: "AAAAbwAAAF+FlHOQDTptZXNzYWdlLXR5cGUHAAVlcnJvcgs6ZXJyb3ItY29kZQcADmludGVybmFsLWVycm9yDjplcnJvci1tZXNzYWdlBwAaQW4gdW5rbm93biBlcnJvciBvY2N1cnJlZC4kun0t",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must reject events that don't contain a :message-type header.
 */
it("DuplexMissingMessageTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndExplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAfwAAAFacqFy2CzpldmVudC10eXBlBwAZaGVhZGVyc0FuZEV4cGxpY2l0UGF5bG9hZA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbgZoZWFkZXIHAANmb297InN0cnVjdHVyZU1lbWJlciI6ImJhciJ98LexJg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Client must reject events that contain a malformed :message-type header.
 */
it("DuplexMalformedMessageTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndExplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "binary", value: "ZXZlbnQ=" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUGAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifVwdfzU=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must reject message events that don't contain an :event-type header.
 */
it("DuplexMissingEventTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAbQAAAER1MekcDTptZXNzYWdlLXR5cGUHAAVldmVudA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbgZoZWFkZXIHAANmb297InN0cnVjdHVyZU1lbWJlciI6ImJhciJ9riy0Gg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must reject message events that contain a malformed :event-type header.
 */
it.skip("DuplexMalformedEventTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "binary", value: "aGVhZGVyc0FuZEV4cGxpY2l0UGF5bG9hZA==" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQYAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifcP6KLk=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

it("DuplexInitialRequestInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = [
    {
      initialRequestMember: "foo",
    } as any,
  ][0];
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamWithInitialMessagesCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  assertInitialHttpRequest(handler.request, {"method":"POST","uri":"/DuplexStreamWithInitialMessages","headers":{"initial-request-member":"foo"}});
});

it("DuplexInitialResponseOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {"initial-response-member":"foo"},
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamWithInitialMessagesCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  expect(output).toBeDefined();
  const expectedInitialResponse: any = [
    {
      initialResponseMember: "foo",
    },
  ][0];
  Object.keys(expectedInitialResponse).forEach((key) => expect(output[key]).toEqual(expectedInitialResponse[key]));
});

it.skip("DuplexMissingRequiredInitialResponseOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "booleanHeader": { type: "boolean", value: true },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgC4J9Ws",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamWithInitialMessagesCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

it("DuplexModeledProtocolError:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 500,
    headers: {"content-type":"application/json","x-amzn-errortype":"ServiceUnavailableError"},
    body: "eyJtZXNzYWdlIjogImZvbyJ9",
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamWithInitialMessagesCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  expect(thrown.name).toBe("ServiceUnavailableError");
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

it("DuplexUnmodeledProtocolError:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 500,
    headers: {"content-type":"text/plain"},
    body: "c2VydmljZSB1bmF2YWlsYWJsZQ==",
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
  ];
  const command = new DuplexStreamWithInitialMessagesCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients should not serialize a JSON payload when no parameters
 * are given that are sent in the body. A service will tolerate
 * clients that omit a payload or that send a JSON object.
 */
it("RestJsonEmptyInputAndEmptyOutput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new EmptyInputAndEmptyOutputCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/EmptyInputAndEmptyOutput");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * As of January 2021, server implementations are expected to
 * respond with a JSON object regardless of if the output
 * parameters are empty.
 */
it("RestJsonEmptyInputAndEmptyOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{}"
    ),
  });

  const params: any = {};
  const command = new EmptyInputAndEmptyOutputCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * This test ensures that clients can gracefully handle
 * situations where a service omits a JSON payload entirely.
 */
it("RestJsonEmptyInputAndEmptyOutputJsonObjectOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      ""
    ),
  });

  const params: any = {};
  const command = new EmptyInputAndEmptyOutputCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * Operations can prepend to the given host if they define the
 * endpoint trait.
 */
it("RestJsonEndpointTrait:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    endpoint: "https://example.com",
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new EndpointOperationCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/EndpointOperation");

    expect(r.headers["host"]).toBe("foo.example.com");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Operations can prepend to the given host if they define the
 * endpoint trait, and can use the host label trait to define
 * further customization based on user input.
 */
it("RestJsonEndpointTraitWithHostLabel:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    endpoint: "https://example.com",
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new EndpointWithHostLabelOperationCommand(
    {
      label: "bar",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/EndpointWithHostLabelOperation");

    expect(r.headers["host"]).toBe("foo.bar.example.com");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\"label\": \"bar\"}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that clients can correctly parse datetime timestamps with fractional seconds
 */
it("RestJsonDateTimeWithFractionalSeconds:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      "      {\n          \"datetime\": \"2000-01-02T20:34:56.123Z\"\n      }\n"
    ),
  });

  const params: any = {};
  const command = new FractionalSecondsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      datetime: new Date(9.46845296123E8 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that operations with errors successfully know how
 * to deserialize a successful response. As of January 2021,
 * server implementations are expected to respond with a
 * JSON object regardless of if the output parameters are
 * empty.
 */
it("RestJsonGreetingWithErrors:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-greeting": "Hello",
      },
      "{}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      greeting: "Hello",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * This test is similar to RestJsonGreetingWithErrors, but it
 * ensures that clients can gracefully deal with a server
 * omitting a response payload.
 */
it("RestJsonGreetingWithErrorsNoPayload:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-greeting": "Hello",
      },
      ""
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      greeting: "Hello",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Parses simple JSON errors
 */
it("RestJsonInvalidGreetingError:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      400,
      {
        "x-amzn-errortype": "InvalidGreeting",
        "content-type": "application/json",
      },
      "{\n    \"Message\": \"Hi\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "InvalidGreeting") {
      console.log(err);
      fail(`Expected a InvalidGreeting to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(400);
    const paramsToValidate: any = [
      {
        message: "Hi",
      },
    ][0];
    Object.keys(paramsToValidate).forEach((param) => {
      expect(
        r[param],
        `The output field ${param} should have been defined in ${JSON.stringify(
          r,
          (_, v) => (typeof v === "bigint" ? v.toString() : v),
          2
        )}`
      ).toBeDefined();
      expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
    });
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Serializes a complex error with no message member
 */
it("RestJsonComplexErrorWithNoMessage:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      403,
      {
        "x-amzn-errortype": "ComplexError",
        "x-header": "Header",
        "content-type": "application/json",
      },
      "{\n    \"TopLevel\": \"Top level\",\n    \"Nested\": {\n        \"Fooooo\": \"bar\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "ComplexError") {
      console.log(err);
      fail(`Expected a ComplexError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(403);
    const paramsToValidate: any = [
      {
        Header: "Header",
        TopLevel: "Top level",
        Nested: {
          Foo: "bar",
        },
      },
    ][0];
    Object.keys(paramsToValidate).forEach((param) => {
      expect(
        r[param],
        `The output field ${param} should have been defined in ${JSON.stringify(
          r,
          (_, v) => (typeof v === "bigint" ? v.toString() : v),
          2
        )}`
      ).toBeDefined();
      expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
    });
    return;
  }
  fail("Expected an exception to be thrown from response");
});

it("RestJsonEmptyComplexErrorWithNoMessage:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      403,
      {
        "x-amzn-errortype": "ComplexError",
        "content-type": "application/json",
      },
      "{}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "ComplexError") {
      console.log(err);
      fail(`Expected a ComplexError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(403);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Serializes the X-Amzn-ErrorType header. For an example service, see Amazon EKS.
 */
it("RestJsonFooErrorUsingXAmznErrorType:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "x-amzn-errortype": "FooError",
      }
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some X-Amzn-Errortype headers contain URLs. Clients need to split the URL on ':' and take only the first half of the string. For
 * example, 'ValidationException:http://internal.amazon.com/coral/com.amazon.coral.validate/'
 * is to be interpreted as 'ValidationException'.
 *
 * For an example service see Amazon Polly.
 */
it("RestJsonFooErrorUsingXAmznErrorTypeWithUri:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "x-amzn-errortype": "FooError:http://internal.amazon.com/coral/com.amazon.coral.validate/",
      }
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * X-Amzn-Errortype might contain a URL and a namespace. Client should extract only the shape name. This is a pathalogical case that might
 * not actually happen in any deployed AWS service.
 */
it("RestJsonFooErrorUsingXAmznErrorTypeWithUriAndNamespace:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "x-amzn-errortype": "aws.protocoltests.restjson#FooError:http://internal.amazon.com/coral/com.amazon.coral.validate/",
      }
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Because namespace and URL are ignored, an unrecognized namespace should not make a difference.
 */
it("RestJsonFooErrorUsingXAmznErrorTypeWithUriAndDifferentNamespace:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "x-amzn-errortype": "aws.different.namespace#FooError:http://internal.amazon.com/coral/com.amazon.coral.validate/",
      }
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * This example uses the 'code' property in the output rather than X-Amzn-Errortype. Some services do this though it's preferable to send
 * the X-Amzn-Errortype. Client implementations must first check for the X-Amzn-Errortype and then check for a top-level 'code' property.
 *
 * For example service see Amazon S3 Glacier.
 */
it("RestJsonFooErrorUsingCode:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"code\": \"FooError\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some services serialize errors using code, and it might contain a namespace. Clients should just take the last part of the string after
 * '#'.
 */
it("RestJsonFooErrorUsingCodeAndNamespace:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"code\": \"aws.protocoltests.restjson#FooError\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some services serialize errors using code, and it might contain a namespace. It also might contain a URI. Clients should just take the
 * last part of the string after '#' and before ":". This is a pathalogical case that might not occur in any deployed AWS service.
 */
it("RestJsonFooErrorUsingCodeUriAndNamespace:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"code\": \"aws.protocoltests.restjson#FooError:http://internal.amazon.com/coral/com.amazon.coral.validate/\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some services serialize errors using __type.
 */
it("RestJsonFooErrorWithDunderType:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"__type\": \"FooError\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some services serialize errors using __type, and it might contain a namespace. Clients should just take the last part of the string
 * after '#'.
 */
it("RestJsonFooErrorWithDunderTypeAndNamespace:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"__type\": \"aws.protocoltests.restjson#FooError\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some services serialize errors using __type, and it might contain a namespace. It also might contain a URI. Clients should just take
 * the last part of the string after '#' and before ":". This is a pathalogical case that might not occur in any deployed AWS service.
 */
it("RestJsonFooErrorWithDunderTypeUriAndNamespace:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"__type\": \"aws.protocoltests.restjson#FooError:http://internal.amazon.com/coral/com.amazon.coral.validate/\"\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Some services serialize errors using __type, and if the response includes additional shapes that belong to a different namespace
 * there'll be a nested __type property that must not be considered when determining which error to be surfaced.
 *
 * For an example service see Amazon DynamoDB.
 */
it("RestJsonFooErrorWithNestedTypeProperty:Error:GreetingWithErrors", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      false,
      500,
      {
        "content-type": "application/json",
      },
      "{\n    \"__type\": \"aws.protocoltests.restjson#FooError\",\n    \"ErrorDetails\": [\n      {\n          \"__type\": \"com.amazon.internal#ErrorDetails\",\n          \"reason\": \"Some reason\"\n      }\n    ]\n}"
    ),
  });

  const params: any = {};
  const command = new GreetingWithErrorsCommand(params);

  try {
    await client.send(command);
  } catch (err) {
    if (err.name !== "FooError") {
      console.log(err);
      fail(`Expected a FooError to be thrown, got ${err.name} instead`);
      return;
    }
    const r: any = err;
    expect(r.$metadata.httpStatusCode).toBe(500);
    return;
  }
  fail("Expected an exception to be thrown from response");
});

/**
 * Custom endpoints supplied by users can have paths
 */
it("RestJsonHostWithPath:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    endpoint: "https://example.com/custom",
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HostWithPathOperationCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/custom/HostWithPathOperation");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Adds Content-MD5 header
 */
it("RestJsonHttpChecksumRequired:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpChecksumRequiredCommand(
    {
      foo: "base64 encoded md5 checksum",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/HttpChecksumRequired");

    expect(r.headers["content-md5"]).toBe("iB0/3YSo7maijL0IGOgA9g==");
    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"foo\":\"base64 encoded md5 checksum\"\n}\n";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes all request headers, using specific when present
 */
it("RestJsonHttpEmptyPrefixHeadersRequestClient:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpEmptyPrefixHeadersCommand(
    {
      prefixHeaders: {
        "x-foo": "Foo",
        hello: "Hello",
      } as any,
      specificHeader: "There",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpEmptyPrefixHeaders");

    expect(r.headers["hello"]).toBe("There");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Deserializes all response headers with the same for prefix and specific
 */
it("RestJsonHttpEmptyPrefixHeadersResponseClient:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        hello: "There",
      }
    ),
  });

  const params: any = {};
  const command = new HttpEmptyPrefixHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      prefixHeaders: {
        "x-foo": "Foo",
        hello: "There",
      },
      specificHeader: "There",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

it("RestJsonEnumPayloadRequest:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpEnumPayloadCommand(
    {
      payload: "enumvalue",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/EnumPayload");

    expect(r.headers["content-type"]).toBe("text/plain");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "enumvalue";
    const unequalParts: any = compareEquivalentUnknownTypeBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

it("RestJsonEnumPayloadResponse:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "text/plain",
      },
      "enumvalue"
    ),
  });

  const params: any = {};
  const command = new HttpEnumPayloadCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      payload: "enumvalue",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a blob in the HTTP payload
 */
it("RestJsonHttpPayloadTraitsWithBlob:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPayloadTraitsCommand(
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/HttpPayloadTraits");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/octet-stream");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "blobby blob blob";
    const unequalParts: any = compareEquivalentOctetStreamBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes an empty blob in the HTTP payload
 */
it("RestJsonHttpPayloadTraitsWithNoBlobBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPayloadTraitsCommand(
    {
      foo: "Foo",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/HttpPayloadTraits");

    expect(r.headers["x-foo"]).toBe("Foo");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a blob in the HTTP payload
 */
it("RestJsonHttpPayloadTraitsWithBlob:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
      },
      "blobby blob blob"
    ),
  });

  const params: any = {};
  const command = new HttpPayloadTraitsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes an empty blob in the HTTP payload
 */
it("RestJsonHttpPayloadTraitsWithNoBlobBody:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
      },
      ""
    ),
  });

  const params: any = {};
  const command = new HttpPayloadTraitsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a blob in the HTTP payload with a content-type
 */
it("RestJsonHttpPayloadTraitsWithMediaTypeWithBlob:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPayloadTraitsWithMediaTypeCommand(
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/HttpPayloadTraitsWithMediaType");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("text/plain");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "blobby blob blob";
    const unequalParts: any = compareEquivalentOctetStreamBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a blob in the HTTP payload with a content-type
 */
it("RestJsonHttpPayloadTraitsWithMediaTypeWithBlob:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        "content-type": "text/plain",
      },
      "blobby blob blob"
    ),
  });

  const params: any = {};
  const command = new HttpPayloadTraitsWithMediaTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a structure in the payload
 */
it("RestJsonHttpPayloadWithStructure:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPayloadWithStructureCommand(
    {
      nested: {
        greeting: "hello",
        name: "Phreddy",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/HttpPayloadWithStructure");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"greeting\": \"hello\",\n    \"name\": \"Phreddy\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a structure in the payload
 */
it("RestJsonHttpPayloadWithStructure:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"greeting\": \"hello\",\n    \"name\": \"Phreddy\"\n}"
    ),
  });

  const params: any = {};
  const command = new HttpPayloadWithStructureCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      nested: {
        greeting: "hello",
        name: "Phreddy",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a structure in the payload
 */
it.skip("RestJsonHttpPayloadWithStructureAndEmptyResponseBody:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      ""
    ),
  });

  const params: any = {};
  const command = new HttpPayloadWithStructureCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      nested: null,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a union in the payload.
 */
it("RestJsonHttpPayloadWithUnion:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPayloadWithUnionCommand(
    {
      nested: {
        greeting: "hello",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/HttpPayloadWithUnion");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"greeting\": \"hello\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * No payload is sent if the union has no value.
 */
it("RestJsonHttpPayloadWithUnsetUnion:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPayloadWithUnionCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/HttpPayloadWithUnion");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a union in the payload.
 */
it("RestJsonHttpPayloadWithUnion:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"greeting\": \"hello\"\n}"
    ),
  });

  const params: any = {};
  const command = new HttpPayloadWithUnionCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      nested: {
        greeting: "hello",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * No payload is sent if the union has no value.
 */
it("RestJsonHttpPayloadWithUnsetUnion:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-length": "0",
      },
      ""
    ),
  });

  const params: any = {};
  const command = new HttpPayloadWithUnionCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * Adds headers by prefix
 */
it("RestJsonHttpPrefixHeadersArePresent:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPrefixHeadersCommand(
    {
      foo: "Foo",
      fooMap: {
        abc: "Abc value",
        def: "Def value",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpPrefixHeaders");

    expect(r.headers["x-foo"]).toBe("Foo");
    expect(r.headers["x-foo-abc"]).toBe("Abc value");
    expect(r.headers["x-foo-def"]).toBe("Def value");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * No prefix headers are serialized because the value is not present
 */
it("RestJsonHttpPrefixHeadersAreNotPresent:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPrefixHeadersCommand(
    {
      foo: "Foo",
      fooMap: {
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpPrefixHeaders");

    expect(r.headers["x-foo"]).toBe("Foo");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serialize prefix headers were the value is present but empty
 */
it("RestJsonHttpPrefixEmptyHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpPrefixHeadersCommand(
    {
      fooMap: {
        abc: "",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpPrefixHeaders");

    expect(r.headers["x-foo-abc"]).toBe("");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Adds headers by prefix
 */
it("RestJsonHttpPrefixHeadersArePresent:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        "x-foo-abc": "Abc value",
        "x-foo-def": "Def value",
      }
    ),
  });

  const params: any = {};
  const command = new HttpPrefixHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
      fooMap: {
        abc: "Abc value",
        def: "Def value",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * (de)serializes all response headers
 */
it("HttpPrefixHeadersResponse:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        hello: "Hello",
      }
    ),
  });

  const params: any = {};
  const command = new HttpPrefixHeadersInResponseCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      prefixHeaders: {
        "x-foo": "Foo",
        hello: "Hello",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Test that httpQueryParams are included in request when no other query parameters exist
 */
it("HttpQueryParamsOnlyRequest:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpQueryParamsOnlyOperationCommand(
    {
      queryMap: {
        a: "b",
        c: "d",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/http-query-params-only");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("a=b");
    expect(queryString).toContain("c=d");

  }
});

/**
 * Test that empty httpQueryParams map results in no query parameters
 */
it("HttpQueryParamsOnlyEmptyRequest:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpQueryParamsOnlyOperationCommand(
    {
      queryMap: {
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/http-query-params-only");

  }
});

/**
 * Supports handling NaN float label values.
 */
it("RestJsonSupportsNaNFloatLabels:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithFloatLabelsCommand(
    {
      float: NaN,
      double: NaN,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/FloatHttpLabels/NaN/NaN");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling Infinity float label values.
 */
it("RestJsonSupportsInfinityFloatLabels:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithFloatLabelsCommand(
    {
      float: Infinity,
      double: Infinity,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/FloatHttpLabels/Infinity/Infinity");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling -Infinity float label values.
 */
it("RestJsonSupportsNegativeInfinityFloatLabels:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithFloatLabelsCommand(
    {
      float: -Infinity,
      double: -Infinity,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/FloatHttpLabels/-Infinity/-Infinity");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes greedy labels and normal labels
 */
it("RestJsonHttpRequestWithGreedyLabelInPath:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithGreedyLabelInPathCommand(
    {
      foo: "hello/escape",
      baz: "there/guy",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpRequestWithGreedyLabelInPath/foo/hello%2Fescape/baz/there/guy");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Sends a GET request that uses URI label bindings
 */
it("RestJsonInputWithHeadersAndAllParams:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithLabelsCommand(
    {
      string: "string",
      short: 1,
      integer: 2,
      long: 3,
      float: 4.1,
      double: 5.1,
      boolean: true,
      timestamp: new Date(1576540098000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpRequestWithLabels/string/1/2/3/4.1/5.1/true/2019-12-16T23%3A48%3A18Z");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Sends a GET request that uses URI label bindings
 */
it("RestJsonHttpRequestLabelEscaping:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithLabelsCommand(
    {
      string: " %:/?#[]@!$&'()*+,;=😹",
      short: 1,
      integer: 2,
      long: 3,
      float: 4.1,
      double: 5.1,
      boolean: true,
      timestamp: new Date(1576540098000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpRequestWithLabels/%20%25%3A%2F%3F%23%5B%5D%40%21%24%26%27%28%29%2A%2B%2C%3B%3D%F0%9F%98%B9/1/2/3/4.1/5.1/true/2019-12-16T23%3A48%3A18Z");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes different timestamp formats in URI labels
 */
it("RestJsonHttpRequestWithLabelsAndTimestampFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithLabelsAndTimestampFormatCommand(
    {
      memberEpochSeconds: new Date(1576540098000),
      memberHttpDate: new Date(1576540098000),
      memberDateTime: new Date(1576540098000),
      defaultFormat: new Date(1576540098000),
      targetEpochSeconds: new Date(1576540098000),
      targetHttpDate: new Date(1576540098000),
      targetDateTime: new Date(1576540098000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/HttpRequestWithLabelsAndTimestampFormat/1576540098/Mon%2C%2016%20Dec%202019%2023%3A48%3A18%20GMT/2019-12-16T23%3A48%3A18Z/2019-12-16T23%3A48%3A18Z/1576540098/Mon%2C%2016%20Dec%202019%2023%3A48%3A18%20GMT/2019-12-16T23%3A48%3A18Z");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Path matching is not broken by regex expressions in literal segments
 */
it("RestJsonToleratesRegexCharsInSegments:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpRequestWithRegexLiteralCommand(
    {
      str: "abc",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/ReDosLiteral/abc/(a+)+");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Binds the http response code to an output structure. Note that
 * even though all members are bound outside of the payload, an
 * empty JSON object is serialized in the response. However,
 * clients should be able to handle an empty JSON object or an
 * empty payload without failing to deserialize a response.
 */
it("RestJsonHttpResponseCode:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      201,
      {
        "content-type": "application/json",
      },
      "{}"
    ),
  });

  const params: any = {};
  const command = new HttpResponseCodeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(201);
  const paramsToValidate: any = [
    {
      Status: 201,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * This test ensures that clients gracefully handle cases where
 * the service responds with no payload rather than an empty JSON
 * object.
 */
it("RestJsonHttpResponseCodeWithNoPayload:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      201,
      undefined,
      ""
    ),
  });

  const params: any = {};
  const command = new HttpResponseCodeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(201);
  const paramsToValidate: any = [
    {
      Status: 201,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

it("RestJsonStringPayloadRequest:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new HttpStringPayloadCommand(
    {
      payload: "rawstring",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StringPayload");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("text/plain");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "rawstring";
    const unequalParts: any = compareEquivalentTextBodies(bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

it("RestJsonStringPayloadResponse:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "text/plain",
      },
      "rawstring"
    ),
  });

  const params: any = {};
  const command = new HttpStringPayloadCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      payload: "rawstring",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Query parameters must be ignored when serializing the output
 * of an operation. As of January 2021, server implementations
 * are expected to respond with a JSON object regardless of
 * if the output parameters are empty.
 */
it("RestJsonIgnoreQueryParamsInResponse:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\"baz\":\"bam\"}"
    ),
  });

  const params: any = {};
  const command = new IgnoreQueryParamsInResponseCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      baz: "bam",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests requests with string header bindings
 */
it("RestJsonInputAndOutputWithStringHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerString: "Hello",
      headerStringList: [
        "a",
        "b",
        "c",
      ],
      headerStringSet: [
        "a",
        "b",
        "c",
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-string"]).toBe("Hello");
    expect(r.headers["x-stringlist"]).toBe("a, b, c");
    expect(r.headers["x-stringset"]).toBe("a, b, c");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests requests with string list header bindings that require quoting
 */
it("RestJsonInputAndOutputWithQuotedStringHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerStringList: [
        "b,c",
        "\"def\"",
        "a",
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-stringlist"]).toBe("\"b,c\", \"\\\"def\\\"\", a");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests requests with numeric header bindings
 */
it("RestJsonInputAndOutputWithNumericHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerByte: 1,
      headerShort: 123,
      headerInteger: 123,
      headerLong: 123,
      headerFloat: 1.1,
      headerDouble: 1.1,
      headerIntegerList: [
        1,
        2,
        3,
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-byte"]).toBe("1");
    expect(r.headers["x-double"]).toBe("1.1");
    expect(r.headers["x-float"]).toBe("1.1");
    expect(r.headers["x-integer"]).toBe("123");
    expect(r.headers["x-integerlist"]).toBe("1, 2, 3");
    expect(r.headers["x-long"]).toBe("123");
    expect(r.headers["x-short"]).toBe("123");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests requests with boolean header bindings
 */
it("RestJsonInputAndOutputWithBooleanHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerTrueBool: true,
      headerFalseBool: false,
      headerBooleanList: [
        true,
        false,
        true,
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-boolean1"]).toBe("true");
    expect(r.headers["x-boolean2"]).toBe("false");
    expect(r.headers["x-booleanlist"]).toBe("true, false, true");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests requests with timestamp header bindings
 */
it("RestJsonInputAndOutputWithTimestampHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerTimestampList: [
        new Date(1576540098000),
        new Date(1576540098000),
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-timestamplist"]).toBe("Mon, 16 Dec 2019 23:48:18 GMT, Mon, 16 Dec 2019 23:48:18 GMT");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests requests with enum header bindings
 */
it("RestJsonInputAndOutputWithEnumHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerEnum: "Foo",
      headerEnumList: [
        "Foo",
        "Bar",
        "Baz",
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-enum"]).toBe("Foo");
    expect(r.headers["x-enumlist"]).toBe("Foo, Bar, Baz");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests requests with intEnum header bindings
 */
it("RestJsonInputAndOutputWithIntEnumHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerIntegerEnum: 1,
      headerIntegerEnumList: [
        1,
        2,
        3,
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-integerenum"]).toBe("1");
    expect(r.headers["x-integerenumlist"]).toBe("1, 2, 3");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling NaN float header values.
 */
it("RestJsonSupportsNaNFloatHeaderInputs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerFloat: NaN,
      headerDouble: NaN,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-double"]).toBe("NaN");
    expect(r.headers["x-float"]).toBe("NaN");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling Infinity float header values.
 */
it("RestJsonSupportsInfinityFloatHeaderInputs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerFloat: Infinity,
      headerDouble: Infinity,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-double"]).toBe("Infinity");
    expect(r.headers["x-float"]).toBe("Infinity");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports handling -Infinity float header values.
 */
it("RestJsonSupportsNegativeInfinityFloatHeaderInputs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new InputAndOutputWithHeadersCommand(
    {
      headerFloat: -Infinity,
      headerDouble: -Infinity,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/InputAndOutputWithHeaders");

    expect(r.headers["x-double"]).toBe("-Infinity");
    expect(r.headers["x-float"]).toBe("-Infinity");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests responses with string header bindings
 */
it("RestJsonInputAndOutputWithStringHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-stringlist": "a, b, c",
        "x-stringset": "a, b, c",
        "x-string": "Hello",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerString: "Hello",
      headerStringList: [
        "a",
        "b",
        "c",
      ],
      headerStringSet: [
        "a",
        "b",
        "c",
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests responses with string list header bindings that require quoting
 */
it("RestJsonInputAndOutputWithQuotedStringHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-stringlist": "\"b,c\", \"\\\"def\\\"\", a",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerStringList: [
        "b,c",
        "\"def\"",
        "a",
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests responses with numeric header bindings
 */
it("RestJsonInputAndOutputWithNumericHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-float": "1.1",
        "x-byte": "1",
        "x-long": "123",
        "x-integer": "123",
        "x-integerlist": "1, 2, 3",
        "x-double": "1.1",
        "x-short": "123",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerByte: 1,
      headerShort: 123,
      headerInteger: 123,
      headerLong: 123,
      headerFloat: 1.1,
      headerDouble: 1.1,
      headerIntegerList: [
        1,
        2,
        3,
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests responses with boolean header bindings
 */
it("RestJsonInputAndOutputWithBooleanHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-booleanlist": "true, false, true",
        "x-boolean1": "true",
        "x-boolean2": "false",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerTrueBool: true,
      headerFalseBool: false,
      headerBooleanList: [
        true,
        false,
        true,
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests responses with timestamp header bindings
 */
it("RestJsonInputAndOutputWithTimestampHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-timestamplist": "Mon, 16 Dec 2019 23:48:18 GMT, Mon, 16 Dec 2019 23:48:18 GMT",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerTimestampList: [
        new Date(1576540098 * 1000),
        new Date(1576540098 * 1000),
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests responses with enum header bindings
 */
it("RestJsonInputAndOutputWithEnumHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-enumlist": "Foo, Bar, Baz",
        "x-enum": "Foo",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerEnum: "Foo",
      headerEnumList: [
        "Foo",
        "Bar",
        "Baz",
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests responses with intEnum header bindings
 */
it("RestJsonInputAndOutputWithIntEnumHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-integerenum": "1",
        "x-integerenumlist": "1, 2, 3",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerIntegerEnum: 1,
      headerIntegerEnumList: [
        1,
        2,
        3,
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Supports handling NaN float header values.
 */
it("RestJsonSupportsNaNFloatHeaderOutputs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-float": "NaN",
        "x-double": "NaN",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerFloat: NaN,
      headerDouble: NaN,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Supports handling Infinity float header values.
 */
it("RestJsonSupportsInfinityFloatHeaderOutputs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-float": "Infinity",
        "x-double": "Infinity",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerFloat: Infinity,
      headerDouble: Infinity,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Supports handling -Infinity float header values.
 */
it("RestJsonSupportsNegativeInfinityFloatHeaderOutputs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-float": "-Infinity",
        "x-double": "-Infinity",
      }
    ),
  });

  const params: any = {};
  const command = new InputAndOutputWithHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      headerFloat: -Infinity,
      headerDouble: -Infinity,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

it("BooleanHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "booleanHeader": { type: "boolean", value: true },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgC4J9Ws",
    },
  ]);
});

it.skip("ByteHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        byteHeader: 1,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "byteHeader": { type: "byte", value: 1 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASQAAADlvxG1ZDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYnl0ZUhlYWRlcgIBKFTmjg==",
    },
  ]);
});

it.skip("ShortHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        shortHeader: 2,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "shortHeader": { type: "short", value: 2 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMLc2hvcnRIZWFkZXIDAAL1ETsK",
    },
  ]);
});

it("IntegerHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        intHeader: 3,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "intHeader": { type: "integer", value: 3 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMJaW50SGVhZGVyBAAAAAPlyUrb",
    },
  ]);
});

it("LongHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        longHeader: 4294967294,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
        "longHeader": { type: "long", value: 4294967294 },
      },
      bytes: "AAAAUAAAAEAr7VEyDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKbG9uZ0hlYWRlcgUAAAAA/////udnd/I=",
    },
  ]);
});

it("BlobHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        blobHeader: Uint8Array.from("foo", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "blobHeader": { type: "binary", value: "Zm9v" },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAATQAAAD2dKQ+ADTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYmxvYkhlYWRlcgYAA2Zvb5sbbGM=",
    },
  ]);
});

it("StringHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        stringHeader: "foo",
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
        "stringHeader": { type: "string", value: "foo" },
      },
      bytes: "AAAATwAAAD8J5z3MDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMMc3RyaW5nSGVhZGVyBwADZm9vxT+2MA==",
    },
  ]);
});

it("TimestampHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        timestampHeader: new Date("2024-10-31T14:15:14Z"),
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "timestampHeader": { type: "timestamp", value: 1730384114000 },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
      },
      bytes: "AAAAVQAAAEWTZyrNDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMPdGltZXN0YW1wSGVhZGVyCAAAAZLi7jFQ6uV3Eg==",
    },
  ]);
});

it("MultipleHeaderInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
        stringHeader: "foo",
        blobHeader: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "blobHeader": { type: "binary", value: "YmFy" },
        "booleanHeader": { type: "boolean", value: true },
        ":event-type": { type: "string", value: "headers" },
        ":message-type": { type: "string", value: "event" },
        "stringHeader": { type: "string", value: "foo" },
      },
      bytes: "AAAAbwAAAF+FlHOQDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgAMc3RyaW5nSGVhZGVyBwADZm9vCmJsb2JIZWFkZXIGAANiYXIDXbo7",
    },
  ]);
});

it("StringPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      stringPayload: {
        payload: "foo",
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "stringPayload" },
        ":content-type": { type: "string", value: "text/plain" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "Zm9v",
      bodyMediaType: "text/plain",
      bytes: "AAAAYAAAAE30fZUJDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADXN0cmluZ1BheWxvYWQNOmNvbnRlbnQtdHlwZQcACnRleHQvcGxhaW5mb29G1ELr",
    },
  ]);
});

it("BlobPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      blobPayload: {
        payload: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "blobPayload" },
        ":content-type": { type: "string", value: "application/octet-stream" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "YmFy",
      bodyMediaType: "application/octet-stream",
      bytes: "AAAAbAAAAFkrV6x1DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAC2Jsb2JQYXlsb2FkDTpjb250ZW50LXR5cGUHABhhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW1iYXJv5nGJ",
    },
  ]);
});

it("StructurePayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      structurePayload: {
        payload: {
          structureMember: "foo",
        } as any,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "structurePayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJmb28ifQ==",
      bodyMediaType: "application/json",
      bytes: "AAAAfwAAAFacqFy2DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAEHN0cnVjdHVyZVBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257InN0cnVjdHVyZU1lbWJlciI6ImZvbyJ9rcIRVA==",
    },
  ]);
});

it("UnionPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      unionPayload: {
        payload: {
          unionMember: "bar",
        } as any,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":event-type": { type: "string", value: "unionPayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJ1bmlvbk1lbWJlciI6ImJhciJ9",
      bodyMediaType: "application/json",
      bytes: "AAAAdwAAAFKrtdNuDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADHVuaW9uUGF5bG9hZA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbnsidW5pb25NZW1iZXIiOiJiYXIifcZDMD4=",
    },
  ]);
});

it("HeadersAndExplicitPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        } as any,
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "header": { type: "string", value: "foo" },
        ":event-type": { type: "string", value: "headersAndExplicitPayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
      bodyMediaType: "application/json",
      bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifTafKXs=",
    },
  ]);
});

it("HeadersAndImplicitPayloadInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      headersAndImplicitPayload: {
        header: "foo",
        payload: "bar",
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        "header": { type: "string", value: "foo" },
        ":event-type": { type: "string", value: "headersAndImplicitPayload" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "event" },
      },
      body: "eyJwYXlsb2FkIjoiYmFyIn0=",
      bodyMediaType: "application/json",
      bytes: "AAAAjQAAAGxoUIY5DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRJbXBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJwYXlsb2FkIjoiYmFyIn15lZtT",
    },
  ]);
});

it("ClientErrorInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: true,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const requestEvents: any[] = [
    {
      error: {
        message: "foo",
      } as any,
    } as any,
  ];
  const command = new InputStreamCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {});
  assertEventStreamMessages(handler.requestMessages, [
    {
      headers: {
        ":exception-type": { type: "string", value: "error" },
        ":content-type": { type: "string", value: "application/json" },
        ":message-type": { type: "string", value: "exception" },
      },
      body: "eyJtZXNzYWdlIjoiZm9vIn0=",
      bodyMediaType: "application/json",
      bytes: "AAAAdAAAAFObEpkoDTptZXNzYWdlLXR5cGUHAAlleGNlcHRpb24POmV4Y2VwdGlvbi10eXBlBwAFZXJyb3INOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257Im1lc3NhZ2UiOiJmb28ifTua1S8=",
    },
  ]);
});

it("InitialRequestInput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = [
    {
      initialRequestMember: "foo",
    } as any,
  ][0];
  const requestEvents: any[] = [
  ];
  const command = new InputStreamWithInitialRequestCommand({ ...initialRequestParams, stream: (async function* () { yield* requestEvents; })() });
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  assertInitialHttpRequest(handler.request, {"method":"POST","uri":"/InputStreamWithInitialRequest","headers":{"initial-request-member":"foo"}});
});

/**
 * Blobs are base64 encoded
 */
it("RestJsonJsonBlobs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonBlobsCommand(
    {
      data: Uint8Array.from("value", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonBlobs");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"data\": \"dmFsdWU=\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Blobs are base64 encoded
 */
it("RestJsonJsonBlobs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"data\": \"dmFsdWU=\"\n}"
    ),
  });

  const params: any = {};
  const command = new JsonBlobsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      data: Uint8Array.from("value", (c) => c.charCodeAt(0)),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes simple scalar properties
 */
it("RestJsonJsonEnums:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonEnumsCommand(
    {
      fooEnum1: "Foo",
      fooEnum2: "0",
      fooEnum3: "1",
      fooEnumList: [
        "Foo",
        "0",
      ],
      fooEnumSet: [
        "Foo",
        "0",
      ],
      fooEnumMap: {
        hi: "Foo",
        zero: "0",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonEnums");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"fooEnum1\": \"Foo\",\n    \"fooEnum2\": \"0\",\n    \"fooEnum3\": \"1\",\n    \"fooEnumList\": [\n        \"Foo\",\n        \"0\"\n    ],\n    \"fooEnumSet\": [\n        \"Foo\",\n        \"0\"\n    ],\n    \"fooEnumMap\": {\n        \"hi\": \"Foo\",\n        \"zero\": \"0\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes simple scalar properties
 */
it("RestJsonJsonEnums:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"fooEnum1\": \"Foo\",\n    \"fooEnum2\": \"0\",\n    \"fooEnum3\": \"1\",\n    \"fooEnumList\": [\n        \"Foo\",\n        \"0\"\n    ],\n    \"fooEnumSet\": [\n        \"Foo\",\n        \"0\"\n    ],\n    \"fooEnumMap\": {\n        \"hi\": \"Foo\",\n        \"zero\": \"0\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonEnumsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      fooEnum1: "Foo",
      fooEnum2: "0",
      fooEnum3: "1",
      fooEnumList: [
        "Foo",
        "0",
      ],
      fooEnumSet: [
        "Foo",
        "0",
      ],
      fooEnumMap: {
        hi: "Foo",
        zero: "0",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes intEnums as integers
 */
it("RestJsonJsonIntEnums:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonIntEnumsCommand(
    {
      integerEnum1: 1,
      integerEnum2: 2,
      integerEnum3: 3,
      integerEnumList: [
        1,
        2,
        3,
      ],
      integerEnumSet: [
        1,
        2,
      ],
      integerEnumMap: {
        abc: 1,
        def: 2,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonIntEnums");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"integerEnum1\": 1,\n    \"integerEnum2\": 2,\n    \"integerEnum3\": 3,\n    \"integerEnumList\": [\n        1,\n        2,\n        3\n    ],\n    \"integerEnumSet\": [\n        1,\n        2\n    ],\n    \"integerEnumMap\": {\n        \"abc\": 1,\n        \"def\": 2\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes intEnums as integers
 */
it("RestJsonJsonIntEnums:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"integerEnum1\": 1,\n    \"integerEnum2\": 2,\n    \"integerEnum3\": 3,\n    \"integerEnumList\": [\n        1,\n        2,\n        3\n    ],\n    \"integerEnumSet\": [\n        1,\n        2\n    ],\n    \"integerEnumMap\": {\n        \"abc\": 1,\n        \"def\": 2\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonIntEnumsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      integerEnum1: 1,
      integerEnum2: 2,
      integerEnum3: 3,
      integerEnumList: [
        1,
        2,
        3,
      ],
      integerEnumSet: [
        1,
        2,
      ],
      integerEnumMap: {
        abc: 1,
        def: 2,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes JSON lists
 */
it("RestJsonLists:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonListsCommand(
    {
      stringList: [
        "foo",
        "bar",
      ],
      stringSet: [
        "foo",
        "bar",
      ],
      integerList: [
        1,
        2,
      ],
      booleanList: [
        true,
        false,
      ],
      timestampList: [
        new Date(1398796238000),
        new Date(1398796238000),
      ],
      enumList: [
        "Foo",
        "0",
      ],
      intEnumList: [
        1,
        2,
      ],
      nestedStringList: [
        [
          "foo",
          "bar",
        ],
        [
          "baz",
          "qux",
        ],
      ],
      structureList: [
        {
          a: "1",
          b: "2",
        } as any,
        {
          a: "3",
          b: "4",
        } as any,
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonLists");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringList\": [\n        \"foo\",\n        \"bar\"\n    ],\n    \"stringSet\": [\n        \"foo\",\n        \"bar\"\n    ],\n    \"integerList\": [\n        1,\n        2\n    ],\n    \"booleanList\": [\n        true,\n        false\n    ],\n    \"timestampList\": [\n        1398796238,\n        1398796238\n    ],\n    \"enumList\": [\n        \"Foo\",\n        \"0\"\n    ],\n    \"intEnumList\": [\n        1,\n        2\n    ],\n    \"nestedStringList\": [\n        [\n            \"foo\",\n            \"bar\"\n        ],\n        [\n            \"baz\",\n            \"qux\"\n        ]\n    ],\n    \"myStructureList\": [\n        {\n            \"value\": \"1\",\n            \"other\": \"2\"\n        },\n        {\n            \"value\": \"3\",\n            \"other\": \"4\"\n        }\n    ]\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes empty JSON lists
 */
it("RestJsonListsEmpty:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonListsCommand(
    {
      stringList: [
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonLists");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringList\": []\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes JSON lists
 */
it("RestJsonLists:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringList\": [\n        \"foo\",\n        \"bar\"\n    ],\n    \"stringSet\": [\n        \"foo\",\n        \"bar\"\n    ],\n    \"integerList\": [\n        1,\n        2\n    ],\n    \"booleanList\": [\n        true,\n        false\n    ],\n    \"timestampList\": [\n        1398796238,\n        1398796238\n    ],\n    \"enumList\": [\n        \"Foo\",\n        \"0\"\n    ],\n    \"intEnumList\": [\n        1,\n        2\n    ],\n    \"nestedStringList\": [\n        [\n            \"foo\",\n            \"bar\"\n        ],\n        [\n            \"baz\",\n            \"qux\"\n        ]\n    ],\n    \"myStructureList\": [\n        {\n            \"value\": \"1\",\n            \"other\": \"2\"\n        },\n        {\n            \"value\": \"3\",\n            \"other\": \"4\"\n        }\n    ]\n}"
    ),
  });

  const params: any = {};
  const command = new JsonListsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringList: [
        "foo",
        "bar",
      ],
      stringSet: [
        "foo",
        "bar",
      ],
      integerList: [
        1,
        2,
      ],
      booleanList: [
        true,
        false,
      ],
      timestampList: [
        new Date(1398796238 * 1000),
        new Date(1398796238 * 1000),
      ],
      enumList: [
        "Foo",
        "0",
      ],
      intEnumList: [
        1,
        2,
      ],
      nestedStringList: [
        [
          "foo",
          "bar",
        ],
        [
          "baz",
          "qux",
        ],
      ],
      structureList: [
        {
          a: "1",
          b: "2",
        },
        {
          a: "3",
          b: "4",
        },
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes empty JSON lists
 */
it("RestJsonListsEmpty:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringList\": []\n}"
    ),
  });

  const params: any = {};
  const command = new JsonListsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      stringList: [
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes JSON maps
 */
it("RestJsonJsonMaps:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonMapsCommand(
    {
      denseStructMap: {
        foo: {
          hi: "there",
        } as any,
        baz: {
          hi: "bye",
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"denseStructMap\": {\n        \"foo\": {\n            \"hi\": \"there\"\n        },\n        \"baz\": {\n            \"hi\": \"bye\"\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensure that 0 and false are sent over the wire in all maps and lists
 */
it("RestJsonSerializesZeroValuesInMaps:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonMapsCommand(
    {
      denseNumberMap: {
        x: 0,
      } as any,
      denseBooleanMap: {
        x: false,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"denseNumberMap\": {\n        \"x\": 0\n    },\n    \"denseBooleanMap\": {\n        \"x\": false\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * A request that contains a dense map of sets.
 */
it("RestJsonSerializesDenseSetMap:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonMapsCommand(
    {
      denseSetMap: {
        x: [
        ],
        y: [
          "a",
          "b",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"denseSetMap\": {\n        \"x\": [],\n        \"y\": [\"a\", \"b\"]\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Deserializes JSON maps
 */
it("RestJsonJsonMaps:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"denseStructMap\": {\n        \"foo\": {\n            \"hi\": \"there\"\n        },\n        \"baz\": {\n            \"hi\": \"bye\"\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      denseStructMap: {
        foo: {
          hi: "there",
        },
        baz: {
          hi: "bye",
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensure that 0 and false are sent over the wire in all maps and lists
 */
it("RestJsonDeserializesZeroValuesInMaps:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"denseNumberMap\": {\n        \"x\": 0\n    },\n    \"denseBooleanMap\": {\n        \"x\": false\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      denseNumberMap: {
        x: 0,
      },
      denseBooleanMap: {
        x: false,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * A response that contains a dense map of sets.
 */
it("RestJsonDeserializesDenseSetMap:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"denseSetMap\": {\n        \"x\": [],\n        \"y\": [\"a\", \"b\"]\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      denseSetMap: {
        x: [
        ],
        y: [
          "a",
          "b",
        ],
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests how normal timestamps are serialized
 */
it("RestJsonJsonTimestamps:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      normal: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"normal\": 1398796238\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that the timestampFormat of date-time works like normal timestamps
 */
it("RestJsonJsonTimestampsWithDateTimeFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      dateTime: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"dateTime\": \"2014-04-29T18:30:38Z\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that the timestampFormat of date-time on the target shape works like normal timestamps
 */
it("RestJsonJsonTimestampsWithDateTimeOnTargetFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      dateTimeOnTarget: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"dateTimeOnTarget\": \"2014-04-29T18:30:38Z\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that the timestampFormat of epoch-seconds works
 */
it("RestJsonJsonTimestampsWithEpochSecondsFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      epochSeconds: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"epochSeconds\": 1398796238\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that the timestampFormat of epoch-seconds on the target shape works
 */
it("RestJsonJsonTimestampsWithEpochSecondsOnTargetFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      epochSecondsOnTarget: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"epochSecondsOnTarget\": 1398796238\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that the timestampFormat of http-date works
 */
it("RestJsonJsonTimestampsWithHttpDateFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      httpDate: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"httpDate\": \"Tue, 29 Apr 2014 18:30:38 GMT\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensures that the timestampFormat of http-date on the target shape works
 */
it("RestJsonJsonTimestampsWithHttpDateOnTargetFormat:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonTimestampsCommand(
    {
      httpDateOnTarget: new Date(1398796238000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/JsonTimestamps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"httpDateOnTarget\": \"Tue, 29 Apr 2014 18:30:38 GMT\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Tests how normal timestamps are serialized
 */
it("RestJsonJsonTimestamps:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"normal\": 1398796238\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      normal: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that the timestampFormat of date-time works like normal timestamps
 */
it("RestJsonJsonTimestampsWithDateTimeFormat:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"dateTime\": \"2014-04-29T18:30:38Z\"\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      dateTime: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that the timestampFormat of date-time on the target shape works like normal timestamps
 */
it("RestJsonJsonTimestampsWithDateTimeOnTargetFormat:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"dateTimeOnTarget\": \"2014-04-29T18:30:38Z\"\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      dateTimeOnTarget: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that the timestampFormat of epoch-seconds works
 */
it("RestJsonJsonTimestampsWithEpochSecondsFormat:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"epochSeconds\": 1398796238\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      epochSeconds: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that the timestampFormat of epoch-seconds on the target shape works
 */
it("RestJsonJsonTimestampsWithEpochSecondsOnTargetFormat:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"epochSecondsOnTarget\": 1398796238\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      epochSecondsOnTarget: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that the timestampFormat of http-date works
 */
it("RestJsonJsonTimestampsWithHttpDateFormat:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"httpDate\": \"Tue, 29 Apr 2014 18:30:38 GMT\"\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      httpDate: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensures that the timestampFormat of http-date on the target shape works
 */
it("RestJsonJsonTimestampsWithHttpDateOnTargetFormat:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"httpDateOnTarget\": \"Tue, 29 Apr 2014 18:30:38 GMT\"\n}"
    ),
  });

  const params: any = {};
  const command = new JsonTimestampsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      httpDateOnTarget: new Date(1398796238 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a string union value
 */
it("RestJsonSerializeStringUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        stringValue: "foo",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"stringValue\": \"foo\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a boolean union value
 */
it("RestJsonSerializeBooleanUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        booleanValue: true,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"booleanValue\": true\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a number union value
 */
it("RestJsonSerializeNumberUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        numberValue: 1,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"numberValue\": 1\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a blob union value
 */
it("RestJsonSerializeBlobUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        blobValue: Uint8Array.from("foo", (c) => c.charCodeAt(0)),
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"blobValue\": \"Zm9v\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a timestamp union value
 */
it("RestJsonSerializeTimestampUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        timestampValue: new Date(1398796238000),
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"timestampValue\": 1398796238\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes an enum union value
 */
it("RestJsonSerializeEnumUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        enumValue: "Foo",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"enumValue\": \"Foo\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a list union value
 */
it("RestJsonSerializeListUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        listValue: [
          "foo",
          "bar",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"listValue\": [\"foo\", \"bar\"]\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a map union value
 */
it("RestJsonSerializeMapUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        mapValue: {
          foo: "bar",
          spam: "eggs",
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"mapValue\": {\n            \"foo\": \"bar\",\n            \"spam\": \"eggs\"\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a structure union value
 */
it("RestJsonSerializeStructureUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        structureValue: {
          hi: "hello",
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"structureValue\": {\n            \"hi\": \"hello\"\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a renamed structure union value
 */
it("RestJsonSerializeRenamedStructureUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        renamedStructureValue: {
          salutation: "hello!",
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"renamedStructureValue\": {\n            \"salutation\": \"hello!\"\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a nested union value
 */
it("RestJsonSerializeNestedUnionValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new JsonUnionsCommand(
    {
      contents: {
        unionValue: {
          stringValue: "foo",
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/JsonUnions");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"contents\": {\n        \"unionValue\": {\n            \"stringValue\": \"foo\"\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Deserializes a string union value
 */
it("RestJsonDeserializeStringUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"stringValue\": \"foo\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        stringValue: "foo",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a boolean union value
 */
it("RestJsonDeserializeBooleanUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"booleanValue\": true\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        booleanValue: true,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a number union value
 */
it("RestJsonDeserializeNumberUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"numberValue\": 1\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        numberValue: 1,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a blob union value
 */
it("RestJsonDeserializeBlobUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"blobValue\": \"Zm9v\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        blobValue: Uint8Array.from("foo", (c) => c.charCodeAt(0)),
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a timestamp union value
 */
it("RestJsonDeserializeTimestampUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"timestampValue\": 1398796238\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        timestampValue: new Date(1398796238 * 1000),
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes an enum union value
 */
it("RestJsonDeserializeEnumUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"enumValue\": \"Foo\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        enumValue: "Foo",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a list union value
 */
it("RestJsonDeserializeListUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"listValue\": [\"foo\", \"bar\"]\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        listValue: [
          "foo",
          "bar",
        ],
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a map union value
 */
it("RestJsonDeserializeMapUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"mapValue\": {\n            \"foo\": \"bar\",\n            \"spam\": \"eggs\"\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        mapValue: {
          foo: "bar",
          spam: "eggs",
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a structure union value
 */
it("RestJsonDeserializeStructureUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"structureValue\": {\n            \"hi\": \"hello\"\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        structureValue: {
          hi: "hello",
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes a nested union value
 */
it("RestJsonDeserializeNestedUnionValue:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"unionValue\": {\n            \"stringValue\": \"foo\"\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        unionValue: {
          stringValue: "foo",
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ignores an unrecognized __type property
 */
it("RestJsonDeserializeIgnoreType:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"contents\": {\n        \"__type\": \"aws.protocoltests.json10#MyUnion\",\n        \"structureValue\": {\n            \"hi\": \"hello\"\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new JsonUnionsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      contents: {
        structureValue: {
          hi: "hello",
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Headers that target strings with a mediaType are base64 encoded
 */
it("MediaTypeHeaderInputBase64:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new MediaTypeHeaderCommand(
    {
      json: "true",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/MediaTypeHeader");

    expect(r.headers["x-json"]).toBe("dHJ1ZQ==");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Headers that target strings with a mediaType are base64 encoded
 */
it("MediaTypeHeaderOutputBase64:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-json": "dHJ1ZQ==",
      }
    ),
  });

  const params: any = {};
  const command = new MediaTypeHeaderCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      json: "true",
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * No input serializes no payload. When clients do not need to
 * serialize any data in the payload, they should omit a payload
 * altogether.
 */
it("RestJsonNoInputAndNoOutput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new NoInputAndNoOutputCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/NoInputAndNoOutput");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * When an operation does not define output, the service will respond
 * with an empty payload, and may optionally include the content-type
 * header.
 */
it("RestJsonNoInputAndNoOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      ""
    ),
  });

  const params: any = {};
  const command = new NoInputAndNoOutputCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * No input serializes no payload. When clients do not need to
 * serialize any data in the payload, they should omit a payload
 * altogether.
 */
it("RestJsonNoInputAndOutput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new NoInputAndOutputCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/NoInputAndOutputOutput");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Operations that define output and do not bind anything to
 * the payload return a JSON object in the response.
 */
it("RestJsonNoInputAndOutputWithJson:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{}"
    ),
  });

  const params: any = {};
  const command = new NoInputAndOutputCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * This test is similar to RestJsonNoInputAndOutputWithJson, but
 * it ensures that clients can gracefully handle responses that
 * omit a JSON payload.
 */
it("RestJsonNoInputAndOutputNoPayload:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      ""
    ),
  });

  const params: any = {};
  const command = new NoInputAndOutputCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * Do not send null values, but do send empty strings and empty lists over the wire in headers
 */
it("RestJsonNullAndEmptyHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new NullAndEmptyHeadersClientCommand(
    {
      a: null,
      b: "",
      c: [
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/NullAndEmptyHeadersClient");

    expect(
      r.headers["x-a"],
      `Header key "x-a" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(r.headers["x-b"]).toBe("");
    expect(r.headers["x-c"]).toBe("");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Omits null query values
 */
it("RestJsonOmitsNullQuery:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OmitsNullSerializesEmptyStringCommand(
    {
      nullValue: null,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/OmitsNullSerializesEmptyString");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes empty query strings
 */
it("RestJsonSerializesEmptyQueryValue:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OmitsNullSerializesEmptyStringCommand(
    {
      emptyString: "",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/OmitsNullSerializesEmptyString");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("Empty=");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Supports omitting empty lists.
 */
it("RestJsonOmitsEmptyListQueryValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OmitsSerializingEmptyListsCommand(
    {
      queryStringList: [
      ],
      queryIntegerList: [
      ],
      queryDoubleList: [
      ],
      queryBooleanList: [
      ],
      queryTimestampList: [
      ],
      queryEnumList: [
      ],
      queryIntegerEnumList: [
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OmitsSerializingEmptyLists");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Client populates default values in input.
 */
it.skip("RestJsonClientPopulatesDefaultValuesInInput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OperationWithDefaultsCommand(
    {
      defaults: {
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OperationWithDefaults");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"defaults\": {\n        \"defaultString\": \"hi\",\n        \"defaultBoolean\": true,\n        \"defaultList\": [],\n        \"defaultDocumentMap\": {},\n        \"defaultDocumentString\": \"hi\",\n        \"defaultDocumentBoolean\": true,\n        \"defaultDocumentList\": [],\n        \"defaultTimestamp\": 0,\n        \"defaultBlob\": \"YWJj\",\n        \"defaultByte\": 1,\n        \"defaultShort\": 1,\n        \"defaultInteger\": 10,\n        \"defaultLong\": 100,\n        \"defaultFloat\": 1.0,\n        \"defaultDouble\": 1.0,\n        \"defaultMap\": {},\n        \"defaultEnum\": \"FOO\",\n        \"defaultIntEnum\": 1,\n        \"emptyString\": \"\",\n        \"falseBoolean\": false,\n        \"emptyBlob\": \"\",\n        \"zeroByte\": 0,\n        \"zeroShort\": 0,\n        \"zeroInteger\": 0,\n        \"zeroLong\": 0,\n        \"zeroFloat\": 0.0,\n        \"zeroDouble\": 0.0\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Client skips top level default values in input.
 */
it.skip("RestJsonClientSkipsTopLevelDefaultValuesInInput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OperationWithDefaultsCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OperationWithDefaults");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Client uses explicitly provided member values over defaults
 */
it.skip("RestJsonClientUsesExplicitlyProvidedMemberValuesOverDefaults:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OperationWithDefaultsCommand(
    {
      defaults: {
        defaultString: "bye",
        defaultBoolean: true,
        defaultList: [
          "a",
        ],
        defaultDocumentMap: {
            "name": "Jack"
        },defaultDocumentString: "bye",
        defaultDocumentBoolean: true,
        defaultDocumentList: [
          "b",
        ],
        defaultNullDocument: "notNull",
        defaultTimestamp: new Date(1000),
        defaultBlob: Uint8Array.from("hi", (c) => c.charCodeAt(0)),
        defaultByte: 2,
        defaultShort: 2,
        defaultInteger: 20,
        defaultLong: 200,
        defaultFloat: 2.0,
        defaultDouble: 2.0,
        defaultMap: {
          name: "Jack",
        } as any,
        defaultEnum: "BAR",
        defaultIntEnum: 2,
        emptyString: "foo",
        falseBoolean: true,
        emptyBlob: Uint8Array.from("hi", (c) => c.charCodeAt(0)),
        zeroByte: 1,
        zeroShort: 1,
        zeroInteger: 1,
        zeroLong: 1,
        zeroFloat: 1.0,
        zeroDouble: 1.0,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OperationWithDefaults");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"defaults\": {\n        \"defaultString\": \"bye\",\n        \"defaultBoolean\": true,\n        \"defaultList\": [\"a\"],\n        \"defaultDocumentMap\": {\"name\": \"Jack\"},\n        \"defaultDocumentString\": \"bye\",\n        \"defaultDocumentBoolean\": true,\n        \"defaultDocumentList\": [\"b\"],\n        \"defaultNullDocument\": \"notNull\",\n        \"defaultTimestamp\": 1,\n        \"defaultBlob\": \"aGk=\",\n        \"defaultByte\": 2,\n        \"defaultShort\": 2,\n        \"defaultInteger\": 20,\n        \"defaultLong\": 200,\n        \"defaultFloat\": 2.0,\n        \"defaultDouble\": 2.0,\n        \"defaultMap\": {\"name\": \"Jack\"},\n        \"defaultEnum\": \"BAR\",\n        \"defaultIntEnum\": 2,\n        \"emptyString\": \"foo\",\n        \"falseBoolean\": true,\n        \"emptyBlob\": \"aGk=\",\n        \"zeroByte\": 1,\n        \"zeroShort\": 1,\n        \"zeroInteger\": 1,\n        \"zeroLong\": 1,\n        \"zeroFloat\": 1.0,\n        \"zeroDouble\": 1.0\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Any time a value is provided for a member in the top level of input, it is used, regardless of if its the default.
 */
it.skip("RestJsonClientUsesExplicitlyProvidedValuesInTopLevel:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OperationWithDefaultsCommand(
    {
      topLevelDefault: "hi",
      otherTopLevelDefault: 0,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OperationWithDefaults");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"topLevelDefault\": \"hi\",\n    \"otherTopLevelDefault\": 0\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Typically, non top-level members would have defaults filled in, but if they have the clientOptional trait, the defaults should be
 * ignored.
 */
it.skip("RestJsonClientIgnoresNonTopLevelDefaultsOnMembersWithClientOptional:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OperationWithDefaultsCommand(
    {
      clientOptionalDefaults: {
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OperationWithDefaults");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"clientOptionalDefaults\": {}\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Client populates default values when missing in response.
 */
it.skip("RestJsonClientPopulatesDefaultsValuesWhenMissingInResponse:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{}"
    ),
  });

  const params: any = {};
  const command = new OperationWithDefaultsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      defaultString: "hi",
      defaultBoolean: true,
      defaultList: [
      ],
      defaultDocumentMap: {},defaultDocumentString: "hi",
      defaultDocumentBoolean: true,
      defaultDocumentList: [
      ],
      defaultTimestamp: new Date(0 * 1000),
      defaultBlob: Uint8Array.from("abc", (c) => c.charCodeAt(0)),
      defaultByte: 1,
      defaultShort: 1,
      defaultInteger: 10,
      defaultLong: 100,
      defaultFloat: 1.0,
      defaultDouble: 1.0,
      defaultMap: {
      },
      defaultEnum: "FOO",
      defaultIntEnum: 1,
      emptyString: "",
      falseBoolean: false,
      emptyBlob: Uint8Array.from("", (c) => c.charCodeAt(0)),
      zeroByte: 0,
      zeroShort: 0,
      zeroInteger: 0,
      zeroLong: 0,
      zeroFloat: 0.0,
      zeroDouble: 0.0,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Client ignores default values if member values are present in the response.
 */
it.skip("RestJsonClientIgnoresDefaultValuesIfMemberValuesArePresentInResponse:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"defaultString\": \"bye\",\n    \"defaultBoolean\": false,\n    \"defaultList\": [\"a\"],\n    \"defaultDocumentMap\": {\"name\": \"Jack\"},\n    \"defaultDocumentString\": \"bye\",\n    \"defaultDocumentBoolean\": false,\n    \"defaultDocumentList\": [\"b\"],\n    \"defaultNullDocument\": \"notNull\",\n    \"defaultTimestamp\": 2,\n    \"defaultBlob\": \"aGk=\",\n    \"defaultByte\": 2,\n    \"defaultShort\": 2,\n    \"defaultInteger\": 20,\n    \"defaultLong\": 200,\n    \"defaultFloat\": 2.0,\n    \"defaultDouble\": 2.0,\n    \"defaultMap\": {\"name\": \"Jack\"},\n    \"defaultEnum\": \"BAR\",\n    \"defaultIntEnum\": 2,\n    \"emptyString\": \"foo\",\n    \"falseBoolean\": true,\n    \"emptyBlob\": \"aGk=\",\n    \"zeroByte\": 1,\n    \"zeroShort\": 1,\n    \"zeroInteger\": 1,\n    \"zeroLong\": 1,\n    \"zeroFloat\": 1.0,\n    \"zeroDouble\": 1.0\n}"
    ),
  });

  const params: any = {};
  const command = new OperationWithDefaultsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      defaultString: "bye",
      defaultBoolean: false,
      defaultList: [
        "a",
      ],
      defaultDocumentMap: {
          "name": "Jack"
      },defaultDocumentString: "bye",
      defaultDocumentBoolean: false,
      defaultDocumentList: [
        "b",
      ],
      defaultNullDocument: "notNull",
      defaultTimestamp: new Date(2 * 1000),
      defaultBlob: Uint8Array.from("hi", (c) => c.charCodeAt(0)),
      defaultByte: 2,
      defaultShort: 2,
      defaultInteger: 20,
      defaultLong: 200,
      defaultFloat: 2.0,
      defaultDouble: 2.0,
      defaultMap: {
        name: "Jack",
      },
      defaultEnum: "BAR",
      defaultIntEnum: 2,
      emptyString: "foo",
      falseBoolean: true,
      emptyBlob: Uint8Array.from("hi", (c) => c.charCodeAt(0)),
      zeroByte: 1,
      zeroShort: 1,
      zeroInteger: 1,
      zeroLong: 1,
      zeroFloat: 1.0,
      zeroDouble: 1.0,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Client populates nested default values when missing.
 */
it.skip("RestJsonClientPopulatesNestedDefaultValuesWhenMissing:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new OperationWithNestedStructureCommand(
    {
      topLevel: {
        dialog: {
          language: "en",
        } as any,
        dialogList: [
          {
          } as any,
          {
            farewell: {
            } as any,
          } as any,
          {
            language: "it",
            greeting: "ciao",
            farewell: {
              phrase: "arrivederci",
            } as any,
          } as any,
        ],
        dialogMap: {
          emptyDialog: {
          } as any,
          partialEmptyDialog: {
            language: "en",
            farewell: {
            } as any,
          } as any,
          nonEmptyDialog: {
            greeting: "konnichiwa",
            farewell: {
              phrase: "sayonara",
            } as any,
          } as any,
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/OperationWithNestedStructure");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"topLevel\": {\n        \"dialog\": {\n            \"language\": \"en\",\n            \"greeting\": \"hi\"\n        },\n        \"dialogList\": [\n            {\n                \"greeting\": \"hi\"\n            },\n            {\n                \"greeting\": \"hi\",\n                \"farewell\": {\n                    \"phrase\": \"bye\"\n                }\n            },\n            {\n                \"language\": \"it\",\n                \"greeting\": \"ciao\",\n                \"farewell\": {\n                    \"phrase\": \"arrivederci\"\n                }\n            }\n        ],\n        \"dialogMap\": {\n            \"emptyDialog\": {\n                \"greeting\": \"hi\"\n            },\n            \"partialEmptyDialog\": {\n                \"language\": \"en\",\n                \"greeting\": \"hi\",\n                \"farewell\": {\n                    \"phrase\": \"bye\"\n                }\n            },\n            \"nonEmptyDialog\": {\n                \"greeting\": \"konnichiwa\",\n                \"farewell\": {\n                    \"phrase\": \"sayonara\"\n                }\n            }\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Client populates nested default values when missing in response body.
 */
it.skip("RestJsonClientPopulatesNestedDefaultsWhenMissingInResponseBody:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"dialog\": {\n        \"language\": \"en\"\n    },\n    \"dialogList\": [\n        {\n        },\n        {\n            \"farewell\": {}\n        },\n        {\n            \"language\": \"it\",\n            \"greeting\": \"ciao\",\n            \"farewell\": {\n                \"phrase\": \"arrivederci\"\n            }\n        }\n    ],\n    \"dialogMap\": {\n        \"emptyDialog\": {\n        },\n        \"partialEmptyDialog\": {\n            \"language\": \"en\",\n            \"farewell\": {}\n        },\n        \"nonEmptyDialog\": {\n            \"greeting\": \"konnichiwa\",\n            \"farewell\": {\n                \"phrase\": \"sayonara\"\n            }\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new OperationWithNestedStructureCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      dialog: {
        language: "en",
        greeting: "hi",
      },
      dialogList: [
        {
          greeting: "hi",
        },
        {
          greeting: "hi",
          farewell: {
            phrase: "bye",
          },
        },
        {
          language: "it",
          greeting: "ciao",
          farewell: {
            phrase: "arrivederci",
          },
        },
      ],
      dialogMap: {
        emptyDialog: {
          greeting: "hi",
        },
        partialEmptyDialog: {
          language: "en",
          greeting: "hi",
          farewell: {
            phrase: "bye",
          },
        },
        nonEmptyDialog: {
          greeting: "konnichiwa",
          farewell: {
            phrase: "sayonara",
          },
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

it("BooleanHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "booleanHeader": { type: "boolean", value: true },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgC4J9Ws",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("ByteHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "byteHeader": { type: "byte", value: 1 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASQAAADlvxG1ZDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYnl0ZUhlYWRlcgIBKFTmjg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        byteHeader: 1,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("ShortHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "shortHeader": { type: "short", value: 2 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMLc2hvcnRIZWFkZXIDAAL1ETsK",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        shortHeader: 2,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("IntegerHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "intHeader": { type: "integer", value: 3 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMJaW50SGVhZGVyBAAAAAPlyUrb",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        intHeader: 3,
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("LongHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
          "longHeader": { type: "long", value: 4294967294 },
        },
        bytes: "AAAAUAAAAEAr7VEyDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKbG9uZ0hlYWRlcgUAAAAA/////udnd/I=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        longHeader: BigInt("4294967294"),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("BlobHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "blobHeader": { type: "binary", value: "Zm9v" },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAATQAAAD2dKQ+ADTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMKYmxvYkhlYWRlcgYAA2Zvb5sbbGM=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        blobHeader: Uint8Array.from("foo", (c) => c.charCodeAt(0)),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("StringHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
          "stringHeader": { type: "string", value: "foo" },
        },
        bytes: "AAAATwAAAD8J5z3MDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMMc3RyaW5nSGVhZGVyBwADZm9vxT+2MA==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        stringHeader: "foo",
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("TimestampHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "timestampHeader": { type: "timestamp", value: 1730384114000 },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAAVQAAAEWTZyrNDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMPdGltZXN0YW1wSGVhZGVyCAAAAZLi7jFQ6uV3Eg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        timestampHeader: new Date("2024-10-31T14:15:14Z"),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("MultipleHeaderOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "blobHeader": { type: "binary", value: "YmFy" },
          "booleanHeader": { type: "boolean", value: true },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
          "stringHeader": { type: "string", value: "foo" },
        },
        bytes: "AAAAbwAAAF+FlHOQDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgAMc3RyaW5nSGVhZGVyBwADZm9vCmJsb2JIZWFkZXIGAANiYXIDXbo7",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
        stringHeader: "foo",
        blobHeader: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("StringPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "stringPayload" },
          ":content-type": { type: "string", value: "text/plain" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "Zm9v",
        bodyMediaType: "text/plain",
        bytes: "AAAAYAAAAE30fZUJDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADXN0cmluZ1BheWxvYWQNOmNvbnRlbnQtdHlwZQcACnRleHQvcGxhaW5mb29G1ELr",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      stringPayload: {
        payload: "foo",
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("BlobPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "blobPayload" },
          ":content-type": { type: "string", value: "application/octet-stream" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "YmFy",
        bodyMediaType: "application/octet-stream",
        bytes: "AAAAbAAAAFkrV6x1DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAC2Jsb2JQYXlsb2FkDTpjb250ZW50LXR5cGUHABhhcHBsaWNhdGlvbi9vY3RldC1zdHJlYW1iYXJv5nGJ",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      blobPayload: {
        payload: Uint8Array.from("bar", (c) => c.charCodeAt(0)),
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("StructurePayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "structurePayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJmb28ifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAfwAAAFacqFy2DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAEHN0cnVjdHVyZVBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257InN0cnVjdHVyZU1lbWJlciI6ImZvbyJ9rcIRVA==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      structurePayload: {
        payload: {
          structureMember: "foo",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("UnionPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":event-type": { type: "string", value: "unionPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJ1bmlvbk1lbWJlciI6ImJhciJ9",
        bodyMediaType: "application/json",
        bytes: "AAAAdwAAAFKrtdNuDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcADHVuaW9uUGF5bG9hZA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbnsidW5pb25NZW1iZXIiOiJiYXIifcZDMD4=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      unionPayload: {
        payload: {
          unionMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("HeadersAndExplicitPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndExplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifTafKXs=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("HeadersAndImplicitPayloadOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndImplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJwYXlsb2FkIjoiYmFyIn0=",
        bodyMediaType: "application/json",
        bytes: "AAAAjQAAAGxoUIY5DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRJbXBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJwYXlsb2FkIjoiYmFyIn15lZtT",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
    {
      headersAndImplicitPayload: {
        header: "foo",
        payload: "bar",
      },
    },
  ];
  expect(received).toEqual(expectedEvents);
});

it("ClientErrorOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":exception-type": { type: "string", value: "error" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "exception" },
        },
        body: "eyJtZXNzYWdlIjoiZm9vIn0=",
        bodyMediaType: "application/json",
        bytes: "AAAAdAAAAFObEpkoDTptZXNzYWdlLXR5cGUHAAlleGNlcHRpb24POmV4Y2VwdGlvbi10eXBlBwAFZXJyb3INOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb257Im1lc3NhZ2UiOiJmb28ifTua1S8=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  expect(thrown.name).toBe("ErrorEvent");
  const expectedError: any = [
    {
      message: "foo",
    },
  ][0];
  Object.keys(expectedError).forEach((key) => expect(thrown[key]).toEqual(expectedError[key]));
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must be able to handle structured, but unmodeled errors.
 */
it("ClientUnexpectedErrorOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          ":error-code": { type: "string", value: "internal-error" },
          ":message-type": { type: "string", value: "error" },
          ":error-message": { type: "string", value: "An unknown error occurred." },
        },
        bytes: "AAAAbwAAAF+FlHOQDTptZXNzYWdlLXR5cGUHAAVlcnJvcgs6ZXJyb3ItY29kZQcADmludGVybmFsLWVycm9yDjplcnJvci1tZXNzYWdlBwAaQW4gdW5rbm93biBlcnJvciBvY2N1cnJlZC4kun0t",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must reject events that don't contain a :message-type header.
 */
it("MissingMessageTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndExplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAfwAAAFacqFy2CzpldmVudC10eXBlBwAZaGVhZGVyc0FuZEV4cGxpY2l0UGF5bG9hZA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbgZoZWFkZXIHAANmb297InN0cnVjdHVyZU1lbWJlciI6ImJhciJ98LexJg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Client must reject events that contain a malformed :message-type header.
 */
it("MalformedMessageTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "string", value: "headersAndExplicitPayload" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "binary", value: "ZXZlbnQ=" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUGAAVldmVudAs6ZXZlbnQtdHlwZQcAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifVwdfzU=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must reject message events that don't contain an :event-type header.
 */
it("MissingEventTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAbQAAAER1MekcDTptZXNzYWdlLXR5cGUHAAVldmVudA06Y29udGVudC10eXBlBwAQYXBwbGljYXRpb24vanNvbgZoZWFkZXIHAANmb297InN0cnVjdHVyZU1lbWJlciI6ImJhciJ9riy0Gg==",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Clients must reject message events that contain a malformed :event-type header.
 */
it.skip("MalformedEventTypeOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "header": { type: "string", value: "foo" },
          ":event-type": { type: "binary", value: "aGVhZGVyc0FuZEV4cGxpY2l0UGF5bG9hZA==" },
          ":content-type": { type: "string", value: "application/json" },
          ":message-type": { type: "string", value: "event" },
        },
        body: "eyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifQ==",
        bodyMediaType: "application/json",
        bytes: "AAAAlQAAAGw4wFp6DTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQYAGWhlYWRlcnNBbmRFeHBsaWNpdFBheWxvYWQNOmNvbnRlbnQtdHlwZQcAEGFwcGxpY2F0aW9uL2pzb24GaGVhZGVyBwADZm9veyJzdHJ1Y3R1cmVNZW1iZXIiOiJiYXIifcP6KLk=",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headersAndExplicitPayload: {
        header: "foo",
        payload: {
          structureMember: "bar",
        },
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

it("ModeledProtocolError:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 500,
    headers: {"content-type":"application/json","x-amzn-errortype":"ServiceUnavailableError"},
    body: "eyJtZXNzYWdlIjogImZvbyJ9",
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  expect(thrown.name).toBe("ServiceUnavailableError");
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

it("UnmodeledProtocolError:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 500,
    headers: {"content-type":"text/plain"},
    body: "c2VydmljZSB1bmF2YWlsYWJsZQ==",
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

it("InitialResponseOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {"initial-response-member":"foo"},
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamWithInitialResponseCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  if (thrown) { throw thrown; }
  const expectedEvents: any[] = [
  ];
  expect(received).toEqual(expectedEvents);
  expect(output).toBeDefined();
  const expectedInitialResponse: any = [
    {
      initialResponseMember: "foo",
    },
  ][0];
  Object.keys(expectedInitialResponse).forEach((key) => expect(output[key]).toEqual(expectedInitialResponse[key]));
});

it.skip("MissingRequiredInitialResponseOutput:EventStream", async () => {
  const handler = new EventStreamTestHandler({
    statusCode: 200,
    headers: {},
    messages: [
      {
        headers: {
          "booleanHeader": { type: "boolean", value: true },
          ":event-type": { type: "string", value: "headers" },
          ":message-type": { type: "string", value: "event" },
        },
        bytes: "AAAASwAAADv7Cl8VDTptZXNzYWdlLXR5cGUHAAVldmVudAs6ZXZlbnQtdHlwZQcAB2hlYWRlcnMNYm9vbGVhbkhlYWRlcgC4J9Ws",
      },
    ],
    decodeRequestEvents: false,
  });
  const client = new RestJsonProtocolClient({ ...clientParams, requestHandler: handler });
  const initialRequestParams: any = {};
  const command = new OutputStreamWithInitialResponseCommand(initialRequestParams);
  let output: any;
  let thrown: any;
  const received: any[] = [];
  try {
    output = await client.send(command);
    for await (const event of output.stream) { received.push(event); }
  }
   catch (err) {
    thrown = err;
  }
  expect(thrown, "the operation should have failed").toBeDefined();
  const expectedEvents: any[] = [
    {
      headers: {
        booleanHeader: true,
      },
    },
  ];
  expect(received).toEqual(expectedEvents.slice(0, received.length));
});

/**
 * Unit types in unions are serialized like normal structures in requests.
 */
it("RestJsonInputUnionWithUnitMember:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new PostPlayerActionCommand(
    {
      action: {
        quit: {
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/PostPlayerAction");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"action\": {\n        \"quit\": {}\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Unit types in unions are serialized like normal structures in responses.
 */
it("RestJsonOutputUnionWithUnitMember:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"action\": {\n        \"quit\": {}\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new PostPlayerActionCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      action: {
        quit: {
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests that jsonName works with union members.
 */
it("PostUnionWithJsonNameRequest1:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new PostUnionWithJsonNameCommand(
    {
      value: {
        foo: "hi",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/PostUnionWithJsonName");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"value\": {\n        \"FOO\": \"hi\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Tests that jsonName works with union members.
 */
it("PostUnionWithJsonNameRequest2:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new PostUnionWithJsonNameCommand(
    {
      value: {
        baz: "hi",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/PostUnionWithJsonName");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"value\": {\n        \"_baz\": \"hi\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Tests that jsonName works with union members.
 */
it("PostUnionWithJsonNameRequest3:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new PostUnionWithJsonNameCommand(
    {
      value: {
        bar: "hi",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/PostUnionWithJsonName");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"value\": {\n        \"bar\": \"hi\"\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Tests that jsonName works with union members.
 */
it("PostUnionWithJsonNameResponse1:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"value\": {\n        \"FOO\": \"hi\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new PostUnionWithJsonNameCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      value: {
        foo: "hi",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests that jsonName works with union members.
 */
it("PostUnionWithJsonNameResponse2:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"value\": {\n        \"_baz\": \"hi\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new PostUnionWithJsonNameCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      value: {
        baz: "hi",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Tests that jsonName works with union members.
 */
it("PostUnionWithJsonNameResponse3:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"value\": {\n        \"bar\": \"hi\"\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new PostUnionWithJsonNameCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      value: {
        bar: "hi",
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Compression algorithm encoding is appended to the Content-Encoding header.
 */
it("SDKAppliedContentEncoding_restJson1:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new PutWithContentEncodingCommand(
    {
      data: "RjCEL3kBwqPivZUXGiyA5JCujtWgJAkKRlnTEsNYfBRGOS0f7LT6R3bCSOXeJ4auSHzQ4BEZZTklUyj5\n1HEojihShQC2jkQJrNdGOZNSW49yRO0XbnGmeczUHbZqZRelLFKW4xjru9uTuB8lFCtwoGgciFsgqTF8\n5HYcoqINTRxuAwGuRUMoNO473QT0BtCQoKUkAyVaypG0hBZdGNoJhunBfW0d3HWTYlzz9pXElyZhq3C1\n2PDB17GEoOYXmTxDecysmPOdo5z6T0HFhujfeJFIQQ8dirmXcG4F3v0bZdf6AZ3jsiVh6RnEXIPxPbOi\ngIXDWTMUr4Pg3f2LdYCM01eAb2qTdgsEN0MUDhEIfn68I2tnWvcozyUFpg1ez6pyWP8ssWVfFrckREIM\nMb0cTUVqSVSM8bnFiF9SoXM6ZoGMKfX1mT708OYk7SqZ1JlCTkecDJDoR5ED2q2MWKUGR6jjnEV0GtD8\nWJO6AcF0DptY9Hk16Bav3z6c5FeBvrGDrxTFVgRUk8SychzjrcqJ4qskwN8rL3zslC0oqobQRnLFOvwJ\nprSzBIwdH2yAuxokXAdVRa1u9NGNRvfWJfKkwbbVz8yV76RUF9KNhAUmwyYDrLnxNj8ROl8B7dv8Gans\n7Bit52wcdiJyjBW1pAodB7zqqVwtBx5RaSpF7kEMXexYXp9N0J1jlXzdeg5Wgg4pO7TJNr2joiPVAiFf\nefwMMCNBkYx2z7cRxVxCJZMXXzxSKMGgdTN24bJ5UgE0TxyV52RC0wGWG49S1x5jGrvmxKCIgYPs0w3Z\n0I3XcdB0WEj4x4xRztB9Cx2Mc4qFYQdzS9kOioAgNBti1rBySZ8lFZM2zqxvBsJTTJsmcKPr1crqiXjM\noVWdM4ObOO6QA7Pu4c1hT68CrTmbcecjFcxHkgsqdixnFtN6keMGL9Z2YMjZOjYYzbUEwLJqUVWalkIB\nBkgBRqZpzxx5nB5t0qDH35KjsfKM5cinQaFoRq9y9Z82xdCoKZOsUbxZkk1kVmy1jPDCBhkhixkc5PKS\nFoSKTbeK7kuCEZCtR9OfF2k2MqbygGFsFu2sgb1Zn2YdDbaRwRGeaLhswta09UNSMUo8aTixgoYVHxwy\nvraLB6olPSPegeLOnmBeWyKmEfPdbpdGm4ev4vA2AUFuLIeFz0LkCSN0NgQMrr8ALEm1UNpJLReg1ZAX\nzZh7gtQTZUaBVdMJokaJpLk6FPxSA6zkwB5TegSqhrFIsmvpY3VNWmTUq7H0iADdh3dRQ8Is97bTsbwu\nvAEOjh4FQ9wPSFzEtcSJeYQft5GfWYPisDImjjvHVFshFFkNy2nN18pJmhVPoJc456tgbdfEIdGhIADC\n6UPcSSzE1FxlPpILqZrp3i4NvvKoiOa4a8tnALd2XRHHmsvALn2Wmfu07b86gZlu4yOyuUFNoWI6tFvd\nbHnqSJYNQlFESv13gJw609DBzNnrIgBGYBAcDRrIGAnflRKwVDUnDFrUQmE8xNG6jRlyb1p2Y2RrfBtG\ncKqhuGNiT2DfxpY89ektZ98waPhJrFEPJToNH8EADzBorh3T0h4YP1IeLmaI7SOxeuVrk1kjRqMK0rUB\nlUJgJNtCE35jCyoHMwPQlyi78ZaVv8COVQ24zcGpw0MTy6JUsDzAC3jLNY6xCb40SZV9XzG7nWvXA5Ej\nYC1gTXxF4AtFexIdDZ4RJbtYMyXt8LsEJerwwpkfqvDwsiFuqYC6vIn9RoZO5kI0F35XtUITDQYKZ4eq\nWBV0itxTyyR5Rp6g30pZEmEqOusDaIh96CEmHpOBYAQZ7u1QTfzRdysIGMpzbx5gj9Dxm2PO1glWzY7P\nlVqQiBlXSGDOkBkrB6SkiAxknt9zsPdTTsf3r3nid4hdiPrZmGWNgjOO1khSxZSzBdltrCESNnQmlnP5\nZOHA0eSYXwy8j4od5ZmjA3IpFOEPW2MutMbxIbJpg5dIx2x7WxespftenRLgl3CxcpPDcnb9w8LCHBg7\nSEjrEer6Y8wVLFWsQiv6nTdCPZz9cGqwgtCaiHRy8lTWFgdfWd397vw9rduGld3uUFeFRGjYrphqEmHi\nhiG0GhE6wRFVUsGJtvOCYkVREvbEdxPFeJvlAvOcs9HKbtptlTusvYB86vR2bNcIY4f5JZu2X6sGa354\n7LRk0ps2zqYjat3hMR7XDC8KiKceBteFsXoDjfVxTYKelpedTxqWAafrKhaoAVuNM98PSnkuIWGzjSUC\nNsDJTt6vt1D1afBVPWVmnQ7ZQdtEtLIEwAWYjemAztreELIr1E9fPEILm1Ke4KctP9I0I72Dh4eylNZD\n0DEr2Hg7cWFckuZ0Av5d0IPRARXikEGDHl8uh12TXL9v2Uh0ZVSJMEYvxGSbZvkWz8TjWSk3hKA2a7GL\nJm3Ho7e1C34gE1XRGcEthxvURxt4OKBqN3ZNaMIuDTWinoQAutMcUqtm4MoL7RGPiCHUrvTwQPSirsmA\nQmOEu8nOpnP77Fivh9jLGx5ta7nL6jrsWUsBqiN1lzpdPYLRR4mUIAj6sNWiDEk4pkbHSMEcqbWw6Zl7\npsEyPDHalCNhWMA3RSK3skURzQDZ0oBV5W7vjVIZ4d3uCKsk6zrzEI9u5mx7p9RdNKodXfzqYt0ULdtc\n3RW0hIfw2KvrO3BD2QrtgAkfrFBGVvlJSUoh0MvLz8DeXxfuiuq9Ttu7wvsqVI4Piah6WNEXtHHGPJO3\nGhc75Bnv2To4VS2v8rmyKAPIIVTuYBHZN6sZ4FhFzbrslCIdk0eadaU60naqiNWU3CsxplIYGyeThmJ7\n9u4h6Y2OmiPZjFPS2bAzwgAozYTVefII9aEaWZ0hxHZeu1FW7r79dkdO73ZqRfas9u8Z7LLBPCw5pV0F\n5I0pHDgNb6MogoxF4NZJfVtIX1vCHhhVLrXjrYNJU2fD9Fw8kT8Ie2HDBJnqAvYKmryQ1r9ulo3Me3rH\nq9s2Y5uCDxu9iQNhnpwIm57WYGFeqd2fnQeY2IziD3Jgx0KSrmOH0jgi0RwJyfGXaORPq3bQQqljuACo\nkO6io9t5VI8PbNxSHTRbtYiPciUslbT0g7SpCLrRPOBRJ4DDk56pjghpeoUagJ5xJ4wjBzBuXnAGkNnP\nTfpiuz2r3oSBAi8sB9wiYK2z9sp4gZyQsqdVNzAEgKatOxBRBmJCBYpjO98ZQrF83XApPpfFg0ujB2PW\n1iYF9NkgwIKB5oB6KVTOmSKJk11mVermPgeugHbzdd2zUP6fP8fWbhseqk2t8ahGvqjs2CDHFIWXl5jc\nfCknbykE3ANt7lnAfJQ2ddduLGiqrX4HWx6jcWw08Es6BkleO0IDbaWrb95d5isvFlzJsf0TyDIXF4uq\nbBDCi0XPWqtRJ2iqmnJa2GbBe9GmAOWMkBFSilMyC4sR395WSDpD56fx0NGoU6cHrRu9xF2Bgh7RGSfl\nch2GXEeE02fDpSHFNvJBlOEqqfkIX6oCa6KY9NThqeIjYsT184XR2ZI7akXRaw1gMOGpk4FmUxk6WIuX\n4ei1SLQgSdl7OEdRtJklZ76eFrMbkJQ2TDhu8f7mVuiy53GUMIvCrP9xYGZGmCIDm2e4U2BDi3F7C5xK\n3bDZXwlQp6z4BSqTy2OVEWxXUJfjPMOL5Mc7AvDeKtxAS73pVIv0HgHIa4NBAdC7uLG0zXuu1FF6z2XY\nyUhk03fMZhYe7vVxsul3WE7U01fuN8z2y0eKwBW1RFBE1eKIaR9Y01sIWQWbSrfHfDrdZiElhmhHehfs\n0EfrR4sLYdQshJuvhTeKGJDaEhtPQwwJ9mUYGtuCL9RozWx1XI4bHNlzBTW0BVokYiJGlPe7wdxNzJD7\nJgS7Lwv6jGKngVf86imGZyzqwiteWFPdNUoWdTvUPSMO5xIUK9mo5QpwbBOAmyYzVq42o3Qs90N9khEV\nU36LB99fw8PtGHH5wsCHshfauwnNPj0blGXzke0kQ4JNCVH7Jtn0Y0aeejkSxFtwtxoYs6zHl1Lxxpsd\nsw5vBy49CEtoltDW367lVAwDjWdx20msGB7qJCkEDrzu7EXSO22782QX9NBRcN9ppX0C25I0FMA4Wnhz\n9zIpiXRrsTH35jzM8Cjt4EVLGNU3O0HuEvAer3cENnMJtngdrT86ox3fihMQbiuy4Bh4DEcP5in2VjbT\n3qbnoCNvOi8Fmmf7KlGlWAOceL5OHVE5lljjQEMzEQOCEgrk5mDKgwSBJQBNauIDSC1a5iEQjB8Xxp4C\nqeKyyWY9IOntNrtU5ny4lNprHJd36dKFeBLKcGCOvgHBXdOZloMF0YTRExw7hreEO9IoTGVHJ4teWsNr\nHdtagUHjkeZkdMMfnUGNv5aBNtFMqhcZH6EitEa9lGPkKBbJpoom3u8D8EHSIF1H5EZqqx9TLY5hWAIG\nPwJ4qwkpCGw5rCLVrjw7ARKukIFzNULANqjHUMcJ002TlUosJM4xJ4aAgckpLVGOGuPDhGAAexEcQmbg\nUsZdmqQrtuVUyyLteLbLbqtR6CTlcAIwY3xyMCmPgyefE0FEUODBoxQtRUuYTL9RC5o1sYb2PvcxUQfb\niJFi2CAl99pAzcckU2qVCxniARslIxM5pmMRGsQX9ZzYAfZrbg6ce6S74I8UMlgRQ2QVyvUjKKOE6IrJ\nLng370emHfe5m6LZULD5YiZutkD5ipjL2Bz77DvTE5kNPUhuoKBcTJcUgytfXAKUTWOcRKNlq0GImrxM\nJfr7AWbLFFNKGLeTrVDBwpcokJCv0zcOKWe8fd2xkeXkZTdmM66IgM27cyYmtQ6YF26Kd0qrWJeVZJV9\n3fyLYYvKN5csbRY2BHoYE5ERARRW65IrpkXMf48OrCXMtDIP0Z7wxI9DiTeKKeH4uuguhCJnwzR3WxLA\nVU6eBJEd7ZjS6JA83w7decq8uDI7LGKjcz1FySp3B7fE9DkHRGXxbsL7Fjar6vW2mAv8CuvI20B6jctp\n2yLDs24sPfB3sSxrrlhbuT1m6DZqiN0dl6umKx7NGZhmOTVGr20jfcxhqPQwTJfd7kel4rvxip4BqkvT\n7STy8knJ2BXGyJeNgwo1PXUZRDVy0LCTsSF1RFuRZe8cktHl9lgw8ntdPn1pVFL0MwJkJfdXBNUp5gNv\n50FTkrpo1t6wq4CVbcfj2XOrOzvBUzNH26sXGABI1gGxCdp2jEZrHgqQaWIaTJVTuguZhxqDvdYsrwFW\nYN58uuNcKHIrGdRSigyZInwQDYk0pjcqdSeU0WVU3Y9htzZBR7XRaCJr5YTZvq7fwermb5tuwb37lPLq\nB2IGg0iftkVbXaSyfCwVaRbfLBb88so0QqpmJGirFu8FcDiXOV1zTr8yW9XLdYQuUjh43xrXLdgsuYff\nCagInUk1eU1aLjVZoJRsNmStmOEpAqlYMwTvx7w6j2f421Cxr5cNZBIVlAxlXN2QiDqJ9v3sHhHkTanc\nlQuH8ptUyX8qncpBuXXBn7cSez9N0EoxCBl1GHUagbjstgJo4gzLvTmVIY6MiWYOBitzNUHfyqKwtKUr\nVoSCdZcGeA9lHUPA7PUprRRaT3m1hGKPyshtVS2ikG48w3oVerln1N1qGdtz46gZCrndw3LZ1B362RfW\nzDPuXbpsyLsRMTt1Rz1oKHRXp3iE41hkhQH6pxlvyCW2INnHt5XU8zRamOB3oW0udOhMpQFDjRkOcy06\nb4t0QTHvoRqmBna3WXzIMZyeK3GChF5eF8oDXRbjhk7BB6YKCgqwWUzEJ5K47HMSlhFkBUjaPRjdGM0z\nzOMwhW6b1NvSwP7XM1P5yi1oPvOspts1vr29SXqrMMrBhVogeodWyd69NqrO4jkyBxKmlXifoTowpfiY\n2cUCE0XMZqxUN39LCP09JqZifaEcBEo3mgtm1tWu5QR2GNq7UyQf4RIPSDOpDCAtwoPhRgdT1lJdcj4U\nlnH0wrJ8Uwu7c08L7ErnIrDATqCrOjpSbzGP1xHENABYONC4TknFPrJ8pe40A8fzGT0qBw9mAM1SKcHO\nfoiLcMC9AjHTqJzDG3xplSLPG9or2rMeq7Fzp9r0y7uJRMxgg51EbjfvYlH466A3ggvL2WQlDXjJqPW3\nBJGWAWDNN9LK8f46bADKPxakpkx23S9O47rGSXfDhVSIZsDympxWX1UOzWwMZRHkofVeKqizgbKkGgUT\nWykE9gRoRAOd9wfHZDYKa9i0LaPDiaUMvnU1gdBIqIoiVsdJ9swX47oxvMtOxtcS0zlD6llDkBuIiU5g\nPwRCYmtkkb25c8iRJXwGFPjI1wJ34I1z1ENicPdosPiUe9ZC2jnXIKzEdv01x2ER7DNDF3yxOwOhxNxI\nGqsmC92j25UQQFu9ZstOZ28AoCkuOYs0Uycm5u8jR1T39dMBwrko09rC65ENLnsxM8oebmyFCPiGJ1ED\n5Xqc9qZ237f1OnETAoEOwqUSvrdPTv56U7hV91EMTyC812MLQpr2710E3VVpsUCUMNhIxdt7UXZ1UNFb\njgzpZLXnf4DHrv6B7kq6UI50KMxcw1HZE2GpODfUTzNFLaqdrvzxKe5eUWdcojBaRbD4fFdVYJTElYDH\nNNVh6ofkoeWcs9CWGFmSBe0T4K8phFeygQg0prKMELNEy6qENzVtG9ZDcqj3a7L6ZLtvq50anWp7fAVu\nfwz55g4iM2Z2fA0pnwHDL7tt67zTxGITvsnJsZSpeq1EQsZcwtkBV9liu7Rl7jiVT1IIRtchB8TsTiaA\nwVHIQQ9RIOTiPQdKNqi1kC9iGlUqWK93gblNWlBw1eYB9Wk8FQogutwTf0caNMx8D4nPbANcmOOlskIy\nzALh15OlTrWnhP95rf08AN2J026zDE2DUF9k0eCevYBQIDjqKNW4XCZnjbHoIcKzbY5VzPbMs3ZyMz8K\nSucBmgPg6wrSK5ykbkapS5vuqvXc9GbjQJ8bPNzoxoWGyjbZvDs2OBrIqBmcQb2DLJ8v38McQ4mC4UsS\njf4PyfSCtpk274QZjvLCZbLiCBxQegk7jUU0NmTFJAcYCxd9xMWdlFkiszcltT2YzwuFFz7iA6aa4n5L\nHpBNfUA01GcAi1aCMYhmooS4zSlYcSOZkovMz36U3Fd9WtqIEOJLi7HMgHQDgNMdK6DTzAdHQtxerxVF\nHJnPrfNVG7270r3bp0bPnLNYLhObbAn6zqSAUeLtI2Y4KJDjBKCAh2vvYGbu0e2REYJWRj7MkGevsSSy\nb1kCXLt6tKGWAb7lt5c0xyJgUIJW7pdtnwgT0ZCa24BecCAwNnG5U2EwQbcjZGsFxqNGfaemd3oFEhES\nBaE0Fxms9UKTnMafu8wvZ2xymMrUduuRzOjDeX7oD5YsLC88V8CGMLxbbxIpt94KGykbr6e7L0R4oZl1\ntKMgFwQ2p9Txdbp0Y293LcsJymKizqI0F2xEp7y4SmWOJqHZtsbz80wVV9nv41CvtfxuSoGZJ5cNB7pI\nBgzNcQCeH3Jt0RaGGwboxxpuFbzilmkMFXxJm87tD4WNgu01nHfGCKeQcySEBZpVfJgi6sDFJ8uWnvKm\n9mPLHurtWzEfKqUEa1iC71bXjw5wrvhv9BYW8JSUELHmDquftQyKdq0DZXhULMHGQLf4e95WIaoA14LL\nbThz77kuhKULPTu2MNrBUKGorurhGugo5gs4ZUezSsUOe3KxYdrFMdGgny1GgTxMSMTp2RAZytKjv4kQ\nVx7XgzvpQLIbDjUPAkJv6lScwIRq1W3Ne0Rh0V6Bmn6U5uIuWnJjULmbaQiSODj3z0mAZvak0mSWIGwT\nTX83HztcC4W7e1f6a1thmcc5K61Icehla2hBELWPpixTkyC4eEVmk9Rq0m0ZXtx0JX2ZQXqXDEyePyMe\nJ70sdSzXk72zusqhY4yuOMGgbYNHqxOToK6NxujR7e4dV3Wk5JnSUthym8scjcPeCiKDNY4cHfTMnDXJ\n9zLVy01LtNKYpJ1s8FxVxigmxQNKEbIamxhx6yqwGC4aiISVOOUEjvNOdaUfXfUsE6jEwtwxyGxjlRK1\ncLyxXttq4QWN6PehgHv7jXykzPjInbEysebFvvPOOMdunmJvcCNMSvjUda8fL6xfGo0FDrLg8XZipd6S\noPVdYtyIM1Dg40KbBA3JuumPYtXuJaHrZnjZmdnM5OVo4ZNxktfCVT0c6bnD4bAeyn4bYt1ZPaX6hQHh\nJtvNYfpD0ONYlmqKuToQAMlz52Fh6bj45EbX89L5eLlSpWeyBlGotzriB0EPlclrGi5l2B5oPb1aB1ag\nyyYuu44l0F1oOVYnBIZsxIsHVITxi9lEuVPFkWASOUNuVQXfM4n5hxWR9qtuKnIcPsvbJsv1U10XlKh3\nKisqPhHU15xrCLr5gwFxPUKiNTLUBrkzgBOHXPVsHcLCiSD0YU56TRGfvEom43TWUKPPfl9Z54tgVQuT\njCRlaljAzeniQIcbbHZnn3f0HxbDG3DFYqWSxNrXabHhRsIOhhUHSPENyhGSTVO5t0XX5CdMspJPCd02\n3Oqv32ccbUK4O3YH6LEvp0WO3kSl5n50odVkI9B0i0iq4UPFGMkM8bEQJbgJoOH71P10vtdevJFQE4g2\nyhimiM53ZJRWgSZveHtENZc0Gjo0F9eioak9BnPpY1QxAFPC817svuhEstcU69bLCA4D1rO5R8AuIIBq\nyQJcifFLvbpAEYTLKJqysZrU8EEl3TSdC13A9hZvk4NC8VGEDAxcNrKw313dZp17kZPO5HSd1y6sljAW\nA9M1d6FMYV5SlBWf3WZNCUPS7qKNlda2YBsC6IUVB363f5RLGQOQHwbaijBSRCkrVoRxBHtc0Bd5J9V9\nP5uMTXkpZOxRcCQvImGgcmGuxxLb5zTqfS2xu7v3Sf3IIesSt9tVzcEcdbEvLGVJkLk4mb3G30DbIbri\nPZ09JkweDvMaQ3bxT2nfkz3Ilihkw9jqikkCCCz7E8h6z6KbhQErEW9VzJZzMCgJsyPjFam6iNwpe07S\nhyOvNVw2t9wpzL5xM11DvVzQwDaWEytNRHzDBs4KwEtpI2IpjUyVZHSwA0UGqqkzoCgrJFlNOvPlXqcS\nIcREouUIBmuttkrhPWJtSxOOgpsdvBR3kTOzAXNzSKxoaBAb0c5SDMUc6FIyGA8x5wg5DkUgjFUUodEt\nOYaB2VHVePW9mxHeBTdKWLzJow4ZZvjnoBuVigXljKCNh137ckV2y3Yg3Xi4UzJEI2V5Rw9AfnMs7xUw\nVHOFCg189maD3bmZAe7b4eaGZhyy4HVKjqCXmIH7vsEjRvbnfB0SQxxpuqBDJbHNCtW4vM643ZQQBVPP\na7oXSQIq9w2dHp0A7dtkocCZdQp9FKR9XdJAFIbVSHzIF1ZogeZlc0pXuNE0tagvD57xwDRFkAuoQyMu\nYDdZasXrpSmEE5UjHVkyYsISn8QsfXurzDybX468aoRoks654jjmRY5zi1oB8TcMdC2c3sicNaqfeuhd\nH1nPX7l4RpdqWMR7gGx9slXtG8S3KxpOi4qCD7yg3saD66nun4dzksQURoTUdXyrJR5UpHsfIlTF1aJa\nMdXyQtQnrkl00TeghQd00rRFZsCnhi0qrCSKiBfB2EVrd9RPpbgwJGZHuIQecdBmNetc2ylSEClqVBPR\nGOPPIxrnswEZjmnS0jxKW9VSM1QVxSPJnPFswCqT95SoKD6CP4xdX28WIUGiNaIKodXXJHEIsXBCxLsr\nPwWPCtoplC6hhpKmW5dQo92iCTyY2KioKzO8XR6FKm6qonMKVEwQNtlYE9c97KMtEnp25VOdMP46SQXS\nYsSVp7vm8LP87VYI8SOKcW3s2oedYFtt45rvDzoTF0GmS6wELQ9uo98HhjQAI1Dt91cgjJOwygNmLoZE\nX5K2zQiNA163uMCl5xzaBqY4YTL0wgALg3IFdYSp0RFYLWdt6IxoGI1tnoxcjlUEPo5eGIc3mS3SmaLn\nOdumfUQQ4Jgmgaa5anUVQsfBDrlAN5oaX7O0JO71SSPSWiHBsT9WIPy2J1Cace9ZZLRxblFPSXcvsuHh\nhvnhWQltEDAe7MgvkFQ8lGVFa8jhzijoF9kLmMhMILSzYnfXnZPNP7TlAAwlLHK1RqlpHskJqb6CPpGP\nQvOAhEMsM3zJ2KejZx0esxkjxA0ZufVvGAMN3vTUMplQaF4RiQkp9fzBXf3CMk01dWjOMMIEXTeKzIQe\nEcffzjixWU9FpAyGp2rVl4ETRgqljOGw4UgK31r0ZIEGnH0xGz1FtbW1OcQM008JVujRqulCucEMmntr\n",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/requestcompression/putcontentwithencoding");

    expect(r.headers["content-encoding"]).toBe("gzip");

  }
});

/**
 * Compression algorithm encoding is appended to the Content-Encoding header, and the
 * user-provided content-encoding is in the Content-Encoding header before the
 * request compression encoding from the HTTP binding.
 *
 */
it("SDKAppendedGzipAfterProvidedEncoding_restJson1:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new PutWithContentEncodingCommand(
    {
      encoding: "custom",
      data: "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\n",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/requestcompression/putcontentwithencoding");

    expect(r.headers["content-encoding"]).toBe("custom, gzip");

  }
});

/**
 * Automatically adds idempotency token when not set
 */
it("RestJsonQueryIdempotencyTokenAutoFill:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new QueryIdempotencyTokenAutoFillCommand(
    {
      token: "00000000-0000-4000-8000-000000000000",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/QueryIdempotencyTokenAutoFill");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("token=00000000-0000-4000-8000-000000000000");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Uses the given idempotency token as-is
 */
it("RestJsonQueryIdempotencyTokenAutoFillIsSet:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new QueryIdempotencyTokenAutoFillCommand(
    {
      token: "00000000-0000-4000-8000-000000000000",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/QueryIdempotencyTokenAutoFill");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("token=00000000-0000-4000-8000-000000000000");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serialize query params from map of list strings
 */
it("RestJsonQueryParamsStringListMap:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new QueryParamsAsStringListMapCommand(
    {
      qux: "named",
      foo: {
        baz: [
          "bar",
          "qux",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StringListMap");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("corge=named");
    expect(queryString).toContain("baz=bar");
    expect(queryString).toContain("baz=qux");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Prefer named query parameters when serializing
 */
it("RestJsonQueryPrecedence:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new QueryPrecedenceCommand(
    {
      foo: "named",
      baz: {
        bar: "fromMap",
        qux: "alsoFromMap",
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/Precedence");

    const queryString = buildQueryString(r.query);
    expect(queryString).toContain("bar=named");
    expect(queryString).toContain("qux=alsoFromMap");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes recursive structures
 */
it("RestJsonRecursiveShapes:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new RecursiveShapesCommand(
    {
      nested: {
        foo: "Foo1",
        nested: {
          bar: "Bar1",
          recursiveMember: {
            foo: "Foo2",
            nested: {
              bar: "Bar2",
            } as any,
          } as any,
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/RecursiveShapes");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"nested\": {\n        \"foo\": \"Foo1\",\n        \"nested\": {\n            \"bar\": \"Bar1\",\n            \"recursiveMember\": {\n                \"foo\": \"Foo2\",\n                \"nested\": {\n                    \"bar\": \"Bar2\"\n                }\n            }\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes recursive structures
 */
it("RestJsonRecursiveShapes:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"nested\": {\n        \"foo\": \"Foo1\",\n        \"nested\": {\n            \"bar\": \"Bar1\",\n            \"recursiveMember\": {\n                \"foo\": \"Foo2\",\n                \"nested\": {\n                    \"bar\": \"Bar2\"\n                }\n            }\n        }\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new RecursiveShapesCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      nested: {
        foo: "Foo1",
        nested: {
          bar: "Bar1",
          recursiveMember: {
            foo: "Foo2",
            nested: {
              bar: "Bar2",
            },
          },
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes simple scalar properties
 */
it("RestJsonSimpleScalarProperties:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SimpleScalarPropertiesCommand(
    {
      foo: "Foo",
      stringValue: "string",
      trueBooleanValue: true,
      falseBooleanValue: false,
      byteValue: 1,
      shortValue: 2,
      integerValue: 3,
      longValue: 4,
      floatValue: 5.5,
      doubleValue: 6.5,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/SimpleScalarProperties");

    expect(r.headers["content-type"]).toBe("application/json");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"stringValue\": \"string\",\n    \"trueBooleanValue\": true,\n    \"falseBooleanValue\": false,\n    \"byteValue\": 1,\n    \"shortValue\": 2,\n    \"integerValue\": 3,\n    \"longValue\": 4,\n    \"floatValue\": 5.5,\n    \"DoubleDribble\": 6.5\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Rest Json should not serialize null structure values
 */
it("RestJsonDoesntSerializeNullStructureValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SimpleScalarPropertiesCommand(
    {
      stringValue: null,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/SimpleScalarProperties");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Supports handling NaN float values.
 */
it("RestJsonSupportsNaNFloatInputs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SimpleScalarPropertiesCommand(
    {
      floatValue: NaN,
      doubleValue: NaN,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/SimpleScalarProperties");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"floatValue\": \"NaN\",\n    \"DoubleDribble\": \"NaN\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Supports handling Infinity float values.
 */
it("RestJsonSupportsInfinityFloatInputs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SimpleScalarPropertiesCommand(
    {
      floatValue: Infinity,
      doubleValue: Infinity,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/SimpleScalarProperties");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"floatValue\": \"Infinity\",\n    \"DoubleDribble\": \"Infinity\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Supports handling -Infinity float values.
 */
it("RestJsonSupportsNegativeInfinityFloatInputs:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SimpleScalarPropertiesCommand(
    {
      floatValue: -Infinity,
      doubleValue: -Infinity,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/SimpleScalarProperties");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"floatValue\": \"-Infinity\",\n    \"DoubleDribble\": \"-Infinity\"\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes simple scalar properties
 */
it("RestJsonSimpleScalarProperties:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": \"string\",\n    \"trueBooleanValue\": true,\n    \"falseBooleanValue\": false,\n    \"byteValue\": 1,\n    \"shortValue\": 2,\n    \"integerValue\": 3,\n    \"longValue\": 4,\n    \"floatValue\": 5.5,\n    \"DoubleDribble\": 6.5\n}"
    ),
  });

  const params: any = {};
  const command = new SimpleScalarPropertiesCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
      stringValue: "string",
      trueBooleanValue: true,
      falseBooleanValue: false,
      byteValue: 1,
      shortValue: 2,
      integerValue: 3,
      longValue: 4,
      floatValue: 5.5,
      doubleValue: 6.5,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Rest Json should not deserialize null structure values
 */
it("RestJsonDoesntDeserializeNullStructureValues:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"stringValue\": null\n}"
    ),
  });

  const params: any = {};
  const command = new SimpleScalarPropertiesCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * Supports handling NaN float values.
 */
it("RestJsonSupportsNaNFloatInputs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"floatValue\": \"NaN\",\n    \"DoubleDribble\": \"NaN\"\n}"
    ),
  });

  const params: any = {};
  const command = new SimpleScalarPropertiesCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      floatValue: NaN,
      doubleValue: NaN,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Supports handling Infinity float values.
 */
it("RestJsonSupportsInfinityFloatInputs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"floatValue\": \"Infinity\",\n    \"DoubleDribble\": \"Infinity\"\n}"
    ),
  });

  const params: any = {};
  const command = new SimpleScalarPropertiesCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      floatValue: Infinity,
      doubleValue: Infinity,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Supports handling -Infinity float values.
 */
it("RestJsonSupportsNegativeInfinityFloatInputs:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"floatValue\": \"-Infinity\",\n    \"DoubleDribble\": \"-Infinity\"\n}"
    ),
  });

  const params: any = {};
  const command = new SimpleScalarPropertiesCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      floatValue: -Infinity,
      doubleValue: -Infinity,
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes null values in sparse lists
 */
it("RestJsonSparseListsSerializeNull:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SparseJsonListsCommand(
    {
      sparseStringList: [
        null,
        "hi",
      ],
      sparseShortList: [
        null,
        2,
      ],
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("PUT");
    expect(r.path).toBe("/SparseJsonLists");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"sparseStringList\": [\n        null,\n        \"hi\"\n    ],\n    \"sparseShortList\": [\n        null,\n        2\n    ]\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes null values in sparse lists
 */
it("RestJsonSparseListsSerializeNull:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"sparseStringList\": [\n        null,\n        \"hi\"\n    ],\n    \"sparseShortList\": [\n        null,\n        2\n    ]\n}"
    ),
  });

  const params: any = {};
  const command = new SparseJsonListsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      sparseStringList: [
        null,
        "hi",
      ],
      sparseShortList: [
        null,
        2,
      ],
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes JSON maps
 */
it("RestJsonSparseJsonMaps:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SparseJsonMapsCommand(
    {
      sparseStructMap: {
        foo: {
          hi: "there",
        } as any,
        baz: {
          hi: "bye",
        } as any,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/SparseJsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"sparseStructMap\": {\n        \"foo\": {\n            \"hi\": \"there\"\n        },\n        \"baz\": {\n            \"hi\": \"bye\"\n        }\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes JSON map values in sparse maps
 */
it("RestJsonSerializesSparseNullMapValues:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SparseJsonMapsCommand(
    {
      sparseBooleanMap: {
        x: null,
      } as any,
      sparseNumberMap: {
        x: null,
      } as any,
      sparseStringMap: {
        x: null,
      } as any,
      sparseStructMap: {
        x: null,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/SparseJsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"sparseBooleanMap\": {\n        \"x\": null\n    },\n    \"sparseNumberMap\": {\n        \"x\": null\n    },\n    \"sparseStringMap\": {\n        \"x\": null\n    },\n    \"sparseStructMap\": {\n        \"x\": null\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Ensure that 0 and false are sent over the wire in all maps and lists
 */
it("RestJsonSerializesZeroValuesInSparseMaps:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SparseJsonMapsCommand(
    {
      sparseNumberMap: {
        x: 0,
      } as any,
      sparseBooleanMap: {
        x: false,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/SparseJsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"sparseNumberMap\": {\n        \"x\": 0\n    },\n    \"sparseBooleanMap\": {\n        \"x\": false\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * A request that contains a sparse map of sets
 */
it("RestJsonSerializesSparseSetMap:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SparseJsonMapsCommand(
    {
      sparseSetMap: {
        x: [
        ],
        y: [
          "a",
          "b",
        ],
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/SparseJsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"sparseSetMap\": {\n        \"x\": [],\n        \"y\": [\"a\", \"b\"]\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * A request that contains a sparse map of sets.
 */
it("RestJsonSerializesSparseSetMapAndRetainsNull:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new SparseJsonMapsCommand(
    {
      sparseSetMap: {
        x: [
        ],
        y: [
          "a",
          "b",
        ],
        z: null,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/SparseJsonMaps");

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\n    \"sparseSetMap\": {\n        \"x\": [],\n        \"y\": [\"a\", \"b\"],\n        \"z\": null\n    }\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Deserializes JSON maps
 */
it("RestJsonSparseJsonMaps:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"sparseStructMap\": {\n        \"foo\": {\n            \"hi\": \"there\"\n        },\n        \"baz\": {\n            \"hi\": \"bye\"\n        }\n   }\n}"
    ),
  });

  const params: any = {};
  const command = new SparseJsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      sparseStructMap: {
        foo: {
          hi: "there",
        },
        baz: {
          hi: "bye",
        },
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Deserializes null JSON map values
 */
it("RestJsonDeserializesSparseNullMapValues:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"sparseBooleanMap\": {\n        \"x\": null\n    },\n    \"sparseNumberMap\": {\n        \"x\": null\n    },\n    \"sparseStringMap\": {\n        \"x\": null\n    },\n    \"sparseStructMap\": {\n        \"x\": null\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new SparseJsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      sparseBooleanMap: {
        x: null,
      },
      sparseNumberMap: {
        x: null,
      },
      sparseStringMap: {
        x: null,
      },
      sparseStructMap: {
        x: null,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Ensure that 0 and false are sent over the wire in all maps and lists
 */
it("RestJsonDeserializesZeroValuesInSparseMaps:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"sparseNumberMap\": {\n        \"x\": 0\n    },\n    \"sparseBooleanMap\": {\n        \"x\": false\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new SparseJsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      sparseNumberMap: {
        x: 0,
      },
      sparseBooleanMap: {
        x: false,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * A response that contains a sparse map of sets
 */
it("RestJsonDeserializesSparseSetMap:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"sparseSetMap\": {\n        \"x\": [],\n        \"y\": [\"a\", \"b\"]\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new SparseJsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      sparseSetMap: {
        x: [
        ],
        y: [
          "a",
          "b",
        ],
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * A response that contains a sparse map of sets.
 */
it("RestJsonDeserializesSparseSetMapAndRetainsNull:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "content-type": "application/json",
      },
      "{\n    \"sparseSetMap\": {\n        \"x\": [],\n        \"y\": [\"a\", \"b\"],\n        \"z\": null\n    }\n}"
    ),
  });

  const params: any = {};
  const command = new SparseJsonMapsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      sparseSetMap: {
        x: [
        ],
        y: [
          "a",
          "b",
        ],
        z: null,
      },
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * Serializes a blob in the HTTP payload
 */
it("RestJsonStreamingTraitsWithBlob:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new StreamingTraitsCommand(
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StreamingTraits");

    expect(r.headers["content-type"]).toBe("application/octet-stream");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "blobby blob blob";
    const unequalParts: any = compareEquivalentOctetStreamBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes an empty blob in the HTTP payload
 */
it("RestJsonStreamingTraitsWithNoBlobBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new StreamingTraitsCommand(
    {
      foo: "Foo",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StreamingTraits");

    expect(r.headers["x-foo"]).toBe("Foo");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a blob in the HTTP payload
 */
it("RestJsonStreamingTraitsWithBlob:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        "content-type": "application/octet-stream",
      },
      "blobby blob blob"
    ),
  });

  const params: any = {};
  const command = new StreamingTraitsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    },
  ][0];
  const comparableBlob = await client.config.streamCollector(r["blob"]);
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    if (param === "blob") {
      expect(equivalentContents(paramsToValidate[param], comparableBlob)).toBe(true);

    } else {
      expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
    }
  });
});

/**
 * Serializes an empty blob in the HTTP payload
 */
it("RestJsonStreamingTraitsWithNoBlobBody:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
      },
      ""
    ),
  });

  const params: any = {};
  const command = new StreamingTraitsCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
    },
  ][0];
  const comparableBlob = await client.config.streamCollector(r["blob"]);
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    if (param === "blob") {
      expect(equivalentContents(paramsToValidate[param], comparableBlob)).toBe(true);

    } else {
      expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
    }
  });
});

/**
 * Serializes a blob in the HTTP payload with a required length
 */
it("RestJsonStreamingTraitsRequireLengthWithBlob:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new StreamingTraitsRequireLengthCommand(
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StreamingTraitsRequireLength");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/octet-stream");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "blobby blob blob";
    const unequalParts: any = compareEquivalentOctetStreamBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes an empty blob in the HTTP payload
 */
it("RestJsonStreamingTraitsRequireLengthWithNoBlobBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new StreamingTraitsRequireLengthCommand(
    {
      foo: "Foo",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StreamingTraitsRequireLength");

    expect(r.headers["x-foo"]).toBe("Foo");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a blob in the HTTP payload with a content-type
 */
it("RestJsonStreamingTraitsWithMediaTypeWithBlob:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new StreamingTraitsWithMediaTypeCommand(
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/StreamingTraitsWithMediaType");

    expect(r.headers["content-type"]).toBe("text/plain");
    expect(r.headers["x-foo"]).toBe("Foo");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "blobby blob blob";
    const unequalParts: any = compareEquivalentOctetStreamBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a blob in the HTTP payload with a content-type
 */
it("RestJsonStreamingTraitsWithMediaTypeWithBlob:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-foo": "Foo",
        "content-type": "text/plain",
      },
      "blobby blob blob"
    ),
  });

  const params: any = {};
  const command = new StreamingTraitsWithMediaTypeCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      foo: "Foo",
      blob: Uint8Array.from("blobby blob blob", (c) => c.charCodeAt(0)),
    },
  ][0];
  const comparableBlob = await client.config.streamCollector(r["blob"]);
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    if (param === "blob") {
      expect(equivalentContents(paramsToValidate[param], comparableBlob)).toBe(true);

    } else {
      expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
    }
  });
});

/**
 * Serializes a structure
 */
it("RestJsonTestBodyStructure:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestBodyStructureCommand(
    {
      testConfig: {
        timeout: 10,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/body");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\"testConfig\":\n    {\"timeout\": 10}\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes an empty structure in the body
 */
it("RestJsonHttpWithEmptyBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestBodyStructureCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/body");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a GET request for an operation with no input, and therefore no modeled body
 */
it("RestJsonHttpGetWithNoInput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestGetNoInputNoPayloadCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/no_input_no_payload");

    expect(
      r.headers["content-type"],
      `Header key "content-type" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a GET request with no modeled body
 */
it("RestJsonHttpGetWithNoModeledBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestGetNoPayloadCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/no_payload");

    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();
    expect(
      r.headers["content-type"],
      `Header key "content-type" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a GET request with header member but no modeled body
 */
it("RestJsonHttpGetWithHeaderMemberNoModeledBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestGetNoPayloadCommand(
    {
      testId: "t-12345",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("GET");
    expect(r.path).toBe("/no_payload");

    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();
    expect(
      r.headers["content-type"],
      `Header key "content-type" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(r.headers["x-amz-test-id"]).toBe("t-12345");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a payload targeting an empty blob
 */
it("RestJsonHttpWithEmptyBlobPayload:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPayloadBlobCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/blob_payload");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a payload targeting a blob
 */
it("RestJsonTestPayloadBlob:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPayloadBlobCommand(
    {
      contentType: "image/jpg",
      data: Uint8Array.from("1234", (c) => c.charCodeAt(0)),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/blob_payload");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("image/jpg");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "1234";
    const unequalParts: any = compareEquivalentUnknownTypeBodies(utf8Encoder, bodyString, r.body);
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a payload targeting an empty structure
 */
it("RestJsonHttpWithEmptyStructurePayload:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPayloadStructureCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/payload");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a payload targeting a structure
 */
it("RestJsonTestPayloadStructure:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPayloadStructureCommand(
    {
      payloadConfig: {
        data: 25,
      } as any,
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/payload");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{\"data\": 25\n}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes an request with header members but no payload
 */
it("RestJsonHttpWithHeadersButNoPayload:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPayloadStructureCommand(
    {
      testId: "t-12345",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/payload");
    expect(
      r.headers["content-length"],
      `Header key "content-length" should have been defined in ${JSON.stringify(r.headers)}`
    ).toBeDefined();

    expect(r.headers["content-type"]).toBe("application/json");
    expect(r.headers["x-amz-test-id"]).toBe("t-12345");

    expect(r.body, `Body was undefined.`).toBeDefined();
    const utf8Encoder = client.config.utf8Encoder;
    const bodyString = "{}";
    const unequalParts: any = compareEquivalentJsonBodies(bodyString, r.body.toString());
    expect(unequalParts).toBeUndefined();
  }
});

/**
 * Serializes a POST request for an operation with no input, and therefore no modeled body
 */
it("RestJsonHttpPostWithNoInput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPostNoInputNoPayloadCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/no_input_no_payload");

    expect(
      r.headers["content-type"],
      `Header key "content-type" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a POST request with no modeled body
 */
it("RestJsonHttpPostWithNoModeledBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPostNoPayloadCommand(
    {
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/no_payload");

    expect(
      r.headers["content-type"],
      `Header key "content-type" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Serializes a POST request with header member but no modeled body
 */
it("RestJsonHttpWithPostHeaderMemberNoModeledBody:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TestPostNoPayloadCommand(
    {
      testId: "t-12345",
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/no_payload");

    expect(
      r.headers["content-type"],
      `Header key "content-type" should have been undefined in ${JSON.stringify(r.headers)}`
    ).toBeUndefined();

    expect(r.headers["x-amz-test-id"]).toBe("t-12345");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests how timestamp request headers are serialized
 */
it("RestJsonTimestampFormatHeaders:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new TimestampFormatHeadersCommand(
    {
      memberEpochSeconds: new Date(1576540098000),
      memberHttpDate: new Date(1576540098000),
      memberDateTime: new Date(1576540098000),
      defaultFormat: new Date(1576540098000),
      targetEpochSeconds: new Date(1576540098000),
      targetHttpDate: new Date(1576540098000),
      targetDateTime: new Date(1576540098000),
    } as any,
  );
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/TimestampFormatHeaders");

    expect(r.headers["x-defaultformat"]).toBe("Mon, 16 Dec 2019 23:48:18 GMT");
    expect(r.headers["x-memberdatetime"]).toBe("2019-12-16T23:48:18Z");
    expect(r.headers["x-memberepochseconds"]).toBe("1576540098");
    expect(r.headers["x-memberhttpdate"]).toBe("Mon, 16 Dec 2019 23:48:18 GMT");
    expect(r.headers["x-targetdatetime"]).toBe("2019-12-16T23:48:18Z");
    expect(r.headers["x-targetepochseconds"]).toBe("1576540098");
    expect(r.headers["x-targethttpdate"]).toBe("Mon, 16 Dec 2019 23:48:18 GMT");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * Tests how timestamp response headers are serialized
 */
it("RestJsonTimestampFormatHeaders:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      {
        "x-targetepochseconds": "1576540098",
        "x-memberdatetime": "2019-12-16T23:48:18Z",
        "x-defaultformat": "Mon, 16 Dec 2019 23:48:18 GMT",
        "x-memberepochseconds": "1576540098",
        "x-targethttpdate": "Mon, 16 Dec 2019 23:48:18 GMT",
        "x-memberhttpdate": "Mon, 16 Dec 2019 23:48:18 GMT",
        "x-targetdatetime": "2019-12-16T23:48:18Z",
      }
    ),
  });

  const params: any = {};
  const command = new TimestampFormatHeadersCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
  const paramsToValidate: any = [
    {
      memberEpochSeconds: new Date(1576540098 * 1000),
      memberHttpDate: new Date(1576540098 * 1000),
      memberDateTime: new Date(1576540098 * 1000),
      defaultFormat: new Date(1576540098 * 1000),
      targetEpochSeconds: new Date(1576540098 * 1000),
      targetHttpDate: new Date(1576540098 * 1000),
      targetDateTime: new Date(1576540098 * 1000),
    },
  ][0];
  Object.keys(paramsToValidate).forEach((param) => {
    expect(
      r[param],
      `The output field ${param} should have been defined in ${JSON.stringify(
        r,
        (_, v) => (typeof v === "bigint" ? v.toString() : v),
        2
      )}`
    ).toBeDefined();
    expect(equivalentContents(paramsToValidate[param], r[param])).toBe(true);
  });
});

/**
 * A unit type input serializes no payload. When clients do not
 * need to serialize any data in the payload, they should omit
 * a payload altogether.
 */
it("RestJsonUnitInputAndOutput:Request", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new RequestSerializationTestHandler(),
  });

  const command = new UnitInputAndOutputCommand({});
  try {
    await client.send(command);
    fail("Expected an EXPECTED_REQUEST_SERIALIZATION_ERROR to be thrown");
    return;
  } catch (err) {
    if (!(err instanceof EXPECTED_REQUEST_SERIALIZATION_ERROR)) {
      fail(err);
      return;
    }
    const r = err.request;
    expect(r.method).toBe("POST");
    expect(r.path).toBe("/UnitInputAndOutput");

    expect(!r.body || r.body === `{}`).toBeTruthy();
  }
});

/**
 * When an operation defines Unit output, the service will respond
 * with an empty payload, and may optionally include the content-type
 * header.
 */
it("RestJsonUnitInputAndOutputNoOutput:Response", async () => {
  const client = new RestJsonProtocolClient({
    ...clientParams,
    requestHandler: new ResponseDeserializationTestHandler(
      true,
      200,
      undefined,
      ""
    ),
  });

  const params: any = {};
  const command = new UnitInputAndOutputCommand(params);

  let r: any;
  try {
    r = await client.send(command);
  } catch (err) {
    fail("Expected a valid response to be returned, got " + err);
    return;
  }
  expect(r.$metadata.httpStatusCode).toBe(200);
});

/**
 * Returns a map of key names that were un-equal to value objects showing the
 * discrepancies between the components.
 */
const compareEquivalentJsonBodies = (expectedBody: string, generatedBody: string): Object => {
  const expectedParts = JSON.parse(expectedBody);
  const generatedParts = JSON.parse(generatedBody);

  return compareParts(expectedParts, generatedParts);
};

/**
 * Returns a map of key names that were un-equal to value objects showing the
 * discrepancies between the components.
 */
const compareEquivalentOctetStreamBodies = (
  utf8Encoder: __Encoder,
  expectedBody: string,
  generatedBody: Uint8Array
): Object => {
  const expectedParts = { Value: expectedBody };
  const generatedParts = { Value: utf8Encoder(generatedBody) };

  return compareParts(expectedParts, generatedParts);
};

/**
 * Returns a map of key names that were un-equal to value objects showing the
 * discrepancies between the components.
 */
const compareEquivalentTextBodies = (expectedBody: string, generatedBody: string): Object => {
  const expectedParts = { Value: expectedBody };
  const generatedParts = { Value: generatedBody };

  return compareParts(expectedParts, generatedParts);
};

/**
 * Returns a map of key names that were un-equal to value objects showing the
 * discrepancies between the components.
 */
const compareEquivalentUnknownTypeBodies = (
  utf8Encoder: __Encoder,
  expectedBody: string,
  generatedBody: string | Uint8Array
): Object => {
  const expectedParts = { Value: expectedBody };
  const generatedParts = {
    Value: generatedBody instanceof Uint8Array ? utf8Encoder(generatedBody) : generatedBody,
  };

  return compareParts(expectedParts, generatedParts);
};
