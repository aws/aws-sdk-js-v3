import { determineTimestampFormat } from "@smithy/core/protocols";
import { NormalizedSchema } from "@smithy/core/schema";
import {
  dateToUtcString,
  fromBase64,
  generateIdempotencyToken,
  hasOwn,
  NumericValue,
  toBase64,
} from "@smithy/core/serde";
import type { Schema as ISchema, ShapeSerializer } from "@smithy/types";

import { SerdeContextConfig } from "../ConfigurableSerdeContext";
import type { XmlSettings } from "./XmlCodec";
import {
  ELEMENT_NAME,
  escapeAttribute,
  escapeText,
  hasSingleOwnKey,
  namespaceOf,
  structName,
  wrap,
  XMLNS,
} from "./xmlWriting";

/**
 * Serializes a data object to UTF-8 XML bytes in one pass, using the schema.
 *
 * @public
 */
export class XmlShapeSerializer2 extends SerdeContextConfig implements ShapeSerializer<string | Uint8Array> {
  private xml: string | undefined;
  private raw: string | Uint8Array | undefined;

  /**
   * @param stringOutput - when false, flush returns the UTF-8 bytes.
   */
  public constructor(
    public readonly settings: XmlSettings,
    private readonly stringOutput = true
  ) {
    super();
  }

  public write(schema: ISchema, value: unknown): void {
    const ns = NormalizedSchema.of(schema);
    this.xml = undefined;
    if (ns.isStringSchema() && typeof value === "string") {
      this.raw = value;
      return;
    }
    if (ns.isBlobSchema()) {
      this.raw =
        "byteLength" in (value as Uint8Array)
          ? (value as Uint8Array)
          : (this.serdeContext?.base64Decoder ?? fromBase64)(value as string);
      return;
    }
    const traits = ns.getMergedTraits();
    const name =
      ns.isMemberSchema() && !traits.httpPayload
        ? (ns.getMemberTraits().xmlName ?? ns.getMemberName())
        : (traits.xmlName ?? ns.getName());
    if (!name || !ns.isStructSchema()) {
      throw new Error(
        `@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${ns.getName(
          true
        )}.`
      );
    }
    this.xml = this.struct(ns, value, undefined, traits.httpPayload && !traits.xmlName ? ns.getName()! : name, true);
  }

  public flush(): string | Uint8Array {
    const { xml, raw } = this;
    this.xml = this.raw = undefined;
    return xml === undefined ? raw! : this.stringOutput ? xml : new TextEncoder().encode(xml);
  }

  private struct(ns: NormalizedSchema, value: any, parentXmlns: string | undefined, name: string, isRoot?: boolean) {
    const [xmlns, attribute, declaration] = scope(ns, parentXmlns);
    let attributes = "";
    let body = "";
    for (const [memberName, memberNs] of ns.structIterator()) {
      const val = value[memberName];
      if (val != null || memberNs.isIdempotencyToken()) {
        const { xmlName, xmlAttribute } = memberNs.getMergedTraits();
        if (xmlAttribute) {
          attributes += ` ${xmlName ?? memberName}="${escapeAttribute(this.text(memberNs, val))}"`;
        } else {
          body += this.member(
            memberNs,
            val,
            xmlns,
            memberNs.isStructSchema() ? structName(memberNs) : (xmlName ?? memberNs.getMemberName())
          );
        }
      }
    }
    let open = "<" + name + attributes + declaration;
    if (isRoot && this.settings.xmlNamespace && attribute !== XMLNS) {
      open += ` ${XMLNS}="${escapeAttribute(this.settings.xmlNamespace)}"`;
    }

    const { $unknown } = value;
    if ($unknown && ns.isUnionSchema() && Array.isArray($unknown) && hasSingleOwnKey(value)) {
      const [k, v] = $unknown;
      if (typeof v !== "string") {
        throw new Error(
          `@aws-sdk - $unknown union member in XML requires ` +
            `value of type string, @aws-sdk/xml-builder::XmlNode or XmlText.`
        );
      }
      if (typeof k !== "string" || !ELEMENT_NAME.test(k)) {
        throw new Error(
          "@aws-sdk/core/protocols - xml serializer, $unknown union member name is not a valid XML name."
        );
      }
      // CAUTION: the name comes from the caller's data and was validated above.
      body += `<${k}>${escapeText(v)}</${k}>`;
    }
    return wrap(open, body, name);
  }

  private member(ns: NormalizedSchema, value: any, parentXmlns: string | undefined, name: string): string {
    if (ns.isListSchema()) {
      return this.list(ns, value, parentXmlns);
    }
    if (ns.isMapSchema()) {
      return this.map(ns, value, parentXmlns);
    }
    if (ns.isStructSchema()) {
      return this.struct(ns, value, parentXmlns, name);
    }
    if (value === null) {
      throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
    }
    return `<${name}${scope(ns, parentXmlns)[2]}>${escapeText(this.text(ns, value))}</${name}>`;
  }

  private list(ns: NormalizedSchema, array: unknown[], parentXmlns: string | undefined): string {
    const [xmlns, , declaration, name, flat, valueNs, sparse] = this.collection(ns, parentXmlns, "list");
    const itemName = flat ? name : (valueNs.getMergedTraits().xmlName ?? "member");
    const nestedList = valueNs.isListSchema();
    let body = "";
    for (const value of array) {
      if (sparse || value != null) {
        body += this.member(valueNs, nestedList && !Array.isArray(value) ? [value] : value, xmlns, itemName);
      }
    }
    return flat ? body : wrap("<" + name + declaration, body, name);
  }

  private map(ns: NormalizedSchema, map: Record<string, any>, parentXmlns: string | undefined, nested?: boolean) {
    const [xmlns, , declaration, name, flat, valueNs, sparse] = this.collection(ns, parentXmlns, "map");
    const keyNs = ns.getKeySchema();
    const keyName = keyNs.getMergedTraits().xmlName ?? "key";
    const keyDeclaration = scope(keyNs, xmlns)[2];
    const valueName = valueNs.getMergedTraits().xmlName ?? "value";
    const entryName = flat ? name : "entry";
    let body = "";
    for (const key in map) {
      const val = map[key];
      if (hasOwn(map, key) && (sparse || val != null)) {
        let entry = `<${keyName}${keyDeclaration}>${escapeText(key)}</${keyName}>`;
        if (valueNs.isStructSchema()) {
          entry += this.struct(valueNs, val, xmlns, structName(valueNs));
        } else if (valueNs.isListSchema() || valueNs.isMapSchema()) {
          entry += wrap(
            "<" + valueName,
            valueNs.isListSchema() ? this.list(valueNs, val, xmlns) : this.map(valueNs, val, xmlns, true),
            valueName
          );
        } else {
          entry += this.member(valueNs, val, xmlns, valueName);
        }
        body += wrap("<" + entryName, entry, entryName);
      }
    }
    return flat || nested ? body : wrap("<" + name + declaration, body, name);
  }

  private collection(ns: NormalizedSchema, parentXmlns: string | undefined, type: string) {
    if (!ns.isMemberSchema()) {
      throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member ${type}: ${ns.getName(true)}`);
    }
    const traits = ns.getMergedTraits();
    const valueNs = ns.getValueSchema();
    return [
      ...scope(ns, parentXmlns),
      (traits.xmlName ?? ns.getMemberName()) as string,
      !!traits.xmlFlattened,
      valueNs,
      !!valueNs.getMergedTraits().sparse,
    ] as const;
  }

  private text(ns: NormalizedSchema, value: unknown): string {
    if (value === null) {
      throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
    }
    if (value && typeof value === "object") {
      if (ns.isBlobSchema()) {
        return (this.serdeContext?.base64Encoder ?? toBase64)(value as Uint8Array);
      }
      if (ns.isTimestampSchema() && value instanceof Date) {
        switch (determineTimestampFormat(ns, this.settings)) {
          case 5:
            return value.toISOString().replace(".000Z", "Z");
          case 7:
            return String(value.getTime() / 1000);
          default:
            return dateToUtcString(value);
        }
      }
      if (ns.isBigDecimalSchema()) {
        return value instanceof NumericValue ? value.string : String(value);
      }
    } else if (ns.isStringSchema() && value === undefined && ns.isIdempotencyToken()) {
      return generateIdempotencyToken();
    } else if (
      ns.isStringSchema() ||
      ns.isNumericSchema() ||
      ns.isBooleanSchema() ||
      ns.isBigIntegerSchema() ||
      ns.isBigDecimalSchema()
    ) {
      return String(value);
    }
    throw new Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema-value pair ${ns.getName(true)}`);
  }
}

/**
 * @returns the namespace in effect for children, its xmlns attribute name, and the declaration to emit.
 */
const scope = (ns: NormalizedSchema, parentXmlns: string | undefined) => {
  const [uri, attribute, declaration] = namespaceOf(ns);
  return uri && uri !== parentXmlns ? ([uri, attribute, declaration] as const) : ([undefined, undefined, ""] as const);
};
