import type { AttributeValue } from "@aws-sdk/client-dynamodb";

import type { marshallOptions } from "./marshall";
import type { NativeAttributeBinary, NativeAttributeValue } from "./models";
import { NumberValue } from "./NumberValue";
import { setKey } from "./setKey";

/**
 * Convert a JavaScript value to its equivalent DynamoDB AttributeValue type.
 *
 * @param data - The data to convert to a DynamoDB AttributeValue.
 * @param options - An optional configuration object for `convertToAttr`.
 */
export const convertToAttr = (data: NativeAttributeValue, options?: marshallOptions): AttributeValue => {
  if (data === undefined) {
    throw new Error(`Pass options.removeUndefinedValues=true to remove undefined values from map/array/set.`);
  } else if (data === null && typeof data === "object") {
    return convertToNullAttr();
  } else if (Array.isArray(data)) {
    return convertToListAttr(data, options);
  } else if (data?.constructor?.name === "Set") {
    return convertToSetAttr(data as Set<any>, options);
  } else if (data?.constructor?.name === "Map") {
    return convertToMapAttrFromIterable(data as Map<string, NativeAttributeValue>, options);
  } else if (
    data?.constructor?.name === "Object" ||
    // for object which is result of Object.create(null), which doesn't have constructor defined
    (!data.constructor && typeof data === "object")
  ) {
    return convertToMapAttrFromEnumerableProps(data as Record<string, NativeAttributeValue>, options);
  } else if (isBinary(data)) {
    if (data.length === 0 && options?.convertEmptyValues) {
      return convertToNullAttr();
    }
    // Do not alter binary data passed https://github.com/aws/aws-sdk-js-v3/issues/1530
    // @ts-expect-error Type '{ B: NativeAttributeBinary; }' is not assignable to type 'AttributeValue'
    return convertToBinaryAttr(data);
  } else if (typeof data === "boolean" || data?.constructor?.name === "Boolean") {
    return { BOOL: data.valueOf() };
  } else if (typeof data === "number" || data?.constructor?.name === "Number") {
    return convertToNumberAttr(data, options);
  } else if (data instanceof NumberValue) {
    return data.toAttributeValue();
  } else if (typeof data === "bigint") {
    return convertToBigIntAttr(data);
  } else if (typeof data === "string" || data?.constructor?.name === "String") {
    if (data.length === 0 && options?.convertEmptyValues) {
      return convertToNullAttr();
    }
    return convertToStringAttr(data);
  } else if (options?.convertClassInstanceToMap && typeof data === "object") {
    return convertToMapAttrFromEnumerableProps(data as Record<string, NativeAttributeValue>, options);
  }
  throw new Error(
    `Unsupported type passed: ${data}. Pass options.convertClassInstanceToMap=true to marshall typeof object as map attribute.`
  );
};

const convertToListAttr = (data: NativeAttributeValue[], options?: marshallOptions): { L: AttributeValue[] } => ({
  L: data
    .filter(
      (item) =>
        typeof item !== "function" &&
        (!options?.removeUndefinedValues || (options?.removeUndefinedValues && item !== undefined))
    )
    .map((item) => convertToAttr(item, options)),
});

const SET_ERROR_MESSAGE = `Only Number Set (NS), Binary Set (BS) or String Set (SS) are allowed.`;

const isNumericSetElement = (value: unknown): value is number | bigint | NumberValue =>
  value instanceof NumberValue || typeof value === "number" || typeof value === "bigint";

const convertToNumericSetElement = (value: number | bigint | NumberValue, options?: marshallOptions): string => {
  if (value instanceof NumberValue) {
    return value.toString();
  }
  if (typeof value === "number") {
    return convertToNumberAttr(value, options).N;
  }
  return convertToBigIntAttr(value).N;
};

const convertToSetAttr = (
  set: Set<any>,
  options?: marshallOptions
): { NS: string[] } | { BS: Uint8Array[] } | { SS: string[] } | { NULL: true } => {
  const setToOperate = options?.removeUndefinedValues ? new Set([...set].filter((value) => value !== undefined)) : set;

  if (!options?.removeUndefinedValues && setToOperate.has(undefined)) {
    throw new Error(`Pass options.removeUndefinedValues=true to remove undefined values from map/array/set.`);
  }

  if (setToOperate.size === 0) {
    if (options?.convertEmptyValues) {
      return convertToNullAttr();
    }
    throw new Error(`Pass a non-empty set, or options.convertEmptyValues=true.`);
  }

  const item = setToOperate.values().next().value;

  if (isNumericSetElement(item)) {
    return {
      NS: Array.from(setToOperate, (value) => {
        if (!isNumericSetElement(value)) {
          throw new Error(SET_ERROR_MESSAGE);
        }
        return convertToNumericSetElement(value, options);
      }),
    };
  } else if (typeof item === "string") {
    return {
      SS: Array.from(setToOperate, (value) => {
        if (typeof value !== "string") {
          throw new Error(SET_ERROR_MESSAGE);
        }
        return convertToStringAttr(value).S;
      }),
    };
  } else if (isBinary(item)) {
    return {
      // Do not alter binary data passed https://github.com/aws/aws-sdk-js-v3/issues/1530
      // @ts-expect-error Type 'ArrayBuffer' is not assignable to type 'Uint8Array'
      BS: Array.from(setToOperate, (value) => {
        if (!isBinary(value)) {
          throw new Error(SET_ERROR_MESSAGE);
        }
        return convertToBinaryAttr(value as NativeAttributeBinary).B;
      }),
    };
  } else {
    throw new Error(SET_ERROR_MESSAGE);
  }
};

const convertToMapAttrFromIterable = (
  data: Map<string, NativeAttributeValue>,
  options?: marshallOptions
): { M: Record<string, AttributeValue> } => ({
  M: ((data) => {
    const map: Record<string, AttributeValue> = {};
    for (const [key, value] of data) {
      if (typeof value !== "function" && (value !== undefined || !options?.removeUndefinedValues)) {
        setKey(map, key, convertToAttr(value, options));
      }
    }
    return map;
  })(data),
});

const convertToMapAttrFromEnumerableProps = (
  data: Record<string, NativeAttributeValue>,
  options?: marshallOptions
): { M: Record<string, AttributeValue> } => ({
  M: ((data) => {
    const map: Record<string, AttributeValue> = {};
    for (const key in data) {
      const value = data[key];
      if (typeof value !== "function" && (value !== undefined || !options?.removeUndefinedValues)) {
        setKey(map, key, convertToAttr(value, options));
      }
    }
    return map;
  })(data),
});

// For future-proofing: this functions are called from multiple places
const convertToNullAttr = (): { NULL: true } => ({ NULL: true });
const convertToBinaryAttr = (data: NativeAttributeBinary): { B: NativeAttributeBinary } => ({ B: data });
const convertToStringAttr = (data: string | string): { S: string } => ({ S: data.toString() });
const convertToBigIntAttr = (data: bigint): { N: string } => ({ N: data.toString() });

const validateBigIntAndThrow = (errorPrefix: string) => {
  throw new Error(`${errorPrefix} Use NumberValue from @aws-sdk/lib-dynamodb.`);
};

const convertToNumberAttr = (num: number | number, options?: marshallOptions): { N: string } => {
  if (
    [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]
      .map((val) => val.toString())
      .includes(num.toString())
  ) {
    throw new Error(`Special numeric value ${num.toString()} is not allowed`);
  } else if (!options?.allowImpreciseNumbers) {
    // Only perform these checks if allowImpreciseNumbers is false
    if (Number(num) > Number.MAX_SAFE_INTEGER) {
      validateBigIntAndThrow(`Number ${num.toString()} is greater than Number.MAX_SAFE_INTEGER.`);
    } else if (Number(num) < Number.MIN_SAFE_INTEGER) {
      validateBigIntAndThrow(`Number ${num.toString()} is lesser than Number.MIN_SAFE_INTEGER.`);
    }
  }
  return { N: num.toString() };
};

const isBinary = (data: any): boolean => {
  const binaryTypes = [
    "ArrayBuffer",
    "Blob",
    "Buffer",
    "DataView",
    "File",
    "Int8Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Int16Array",
    "Uint16Array",
    "Int32Array",
    "Uint32Array",
    "Float32Array",
    "Float64Array",
    "BigInt64Array",
    "BigUint64Array",
  ];

  if (data?.constructor) {
    return binaryTypes.includes(data.constructor.name);
  }
  return false;
};
