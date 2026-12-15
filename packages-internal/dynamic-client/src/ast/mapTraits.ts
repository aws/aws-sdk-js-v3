import type { SchemaTraitsObject } from "@smithy/types";
import { hasOwn } from "@aws-sdk/core/util";

import type { AstTraits } from "./types";

/**
 * Smithy trait shape IDs whose presence maps to a runtime trait key with a
 * unit value (`1`).
 *
 * @internal
 */
const UNIT_TRAITS: Record<string, keyof SchemaTraitsObject> = {
  "smithy.api#idempotent": "idempotent",
  "smithy.api#idempotencyToken": "idempotencyToken",
  "smithy.api#sensitive": "sensitive",
  "smithy.api#sparse": "sparse",
  "smithy.api#httpLabel": "httpLabel",
  "smithy.api#httpQueryParams": "httpQueryParams",
  "smithy.api#httpPayload": "httpPayload",
  "smithy.api#httpResponseCode": "httpResponseCode",
  "smithy.api#xmlAttribute": "xmlAttribute",
  "smithy.api#xmlFlattened": "xmlFlattened",
  "smithy.api#streaming": "streaming",
  "smithy.api#eventHeader": "eventHeader",
  "smithy.api#eventPayload": "eventPayload",
  "smithy.api#hostLabel": "hostLabel",
  "smithy.api#requiresLength": "requiresLength",
  "smithy.api#httpChecksumRequired": "httpChecksumRequired",
};

/**
 * Smithy trait shape IDs whose string value is copied to a runtime trait key.
 *
 * @internal
 */
const STRING_TRAITS: Record<string, keyof SchemaTraitsObject> = {
  "smithy.api#httpHeader": "httpHeader",
  "smithy.api#httpQuery": "httpQuery",
  "smithy.api#httpPrefixHeaders": "httpPrefixHeaders",
  "smithy.api#xmlName": "xmlName",
  "smithy.api#jsonName": "jsonName",
  "smithy.api#mediaType": "mediaType",
  "aws.protocols#ec2QueryName": "ec2QueryName",
};

/**
 * Converts an AST trait map (keyed by absolute trait shape ID) into the
 * runtime {@link SchemaTraitsObject} form consumed by `@smithy/core` schemas.
 *
 * @param traits - AST trait map, or `undefined`.
 * @returns a runtime trait object, or `0` when no relevant traits are present.
 *
 * @internal
 */
export function mapTraits(traits: AstTraits | undefined): SchemaTraitsObject | 0 {
  if (!traits) {
    return 0;
  }

  let result: SchemaTraitsObject | undefined;

  for (const traitId in traits) {
    if (!hasOwn(traits, traitId)) {
      continue;
    }
    const unitKey = UNIT_TRAITS[traitId];
    if (unitKey !== undefined) {
      (result ??= {})[unitKey] = 1 as never;
      continue;
    }
    const stringKey = STRING_TRAITS[traitId];
    if (stringKey !== undefined) {
      (result ??= {})[stringKey] = traits[traitId] as never;
      continue;
    }
    if (traitId === "smithy.api#error") {
      (result ??= {}).error = traits[traitId] as "client" | "server";
      continue;
    }
    if (traitId === "smithy.api#http") {
      const http = traits[traitId] as { method: string; uri: string; code?: number };
      (result ??= {}).http = [http.method, http.uri, http.code ?? 200];
      continue;
    }
    if (traitId === "smithy.api#httpError") {
      (result ??= {}).httpError = traits[traitId];
      continue;
    }
    if (traitId === "smithy.api#xmlNamespace") {
      const xmlNamespace = traits[traitId] as { prefix?: string; uri: string };
      (result ??= {}).xmlNamespace = [xmlNamespace.prefix ?? "", xmlNamespace.uri];
      continue;
    }
    if (traitId === "aws.protocols#awsQueryError") {
      const awsQueryError = traits[traitId] as { code: string; httpResponseCode: number };
      (result ??= {}).awsQueryError = [awsQueryError.code, awsQueryError.httpResponseCode];
      continue;
    }
    if (traitId === "smithy.api#endpoint") {
      const endpoint = traits[traitId] as { hostPrefix: string };
      (result ??= {}).endpoint = [endpoint.hostPrefix];
      continue;
    }
  }

  return result ?? 0;
}
