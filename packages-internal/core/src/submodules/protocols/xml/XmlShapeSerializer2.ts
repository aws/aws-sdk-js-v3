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
  private readonly plans = new WeakMap<object, StructPlan>();
  private readonly roots = new WeakMap<object, ValuePlan>();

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
    let root = this.roots.get(ns);
    if (!root) {
      root = this.compile(ns);
      this.roots.set(ns, root);
    }
    this.xml = this.struct(root, value, undefined, traits.httpPayload && !traits.xmlName ? ns.getName()! : name, true);
  }

  public flush(): string | Uint8Array {
    const { xml, raw } = this;
    this.xml = this.raw = undefined;
    return xml === undefined ? raw! : this.stringOutput ? xml : encoder.encode(xml);
  }

  private struct(
    plan: ValuePlan,
    value: unknown,
    parentXmlns: string | undefined,
    name: string,
    isRoot = false
  ): string {
    const { members, attributes, union } = (plan.struct ??= this.structPlan(plan.ns));
    const object = value as any;
    let open = "<" + name;
    for (const attribute of attributes) {
      const val = object[attribute.memberName];
      if (val != null || attribute.idempotent) {
        open += ` ${attribute.attributeName}="${escapeAttribute(this.text(attribute, val))}"`;
      }
    }
    const xmlns = xmlnsOf(plan, parentXmlns);
    open += xmlns ? plan.namespace : "";
    if (isRoot && this.settings.xmlNamespace && !(xmlns && plan.xmlnsAttribute === XMLNS)) {
      open += ` ${XMLNS}="${escapeAttribute(this.settings.xmlNamespace)}"`;
    }

    let body = "";
    for (const member of members) {
      const val = object[member.memberName];
      if (val != null || member.idempotent) {
        body += this.member(member, val, xmlns, member.elementName);
      }
    }

    const { $unknown } = object;
    if ($unknown && union && Array.isArray($unknown) && hasSingleOwnKey(object)) {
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

  private member(plan: ValuePlan, value: any, parentXmlns: string | undefined, name: string): string {
    switch (plan.kind) {
      case Kind.LIST:
        return this.list(plan, value, parentXmlns);
      case Kind.MAP:
        return this.map(plan, value, parentXmlns, false);
      case Kind.STRUCT:
        return this.struct(plan, value, parentXmlns, name);
      default:
        if (value === null) {
          throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
        }
        return `<${name}${xmlnsOf(plan, parentXmlns) ? plan.namespace : ""}>${escapeText(this.text(plan, value))}</${name}>`;
    }
  }

  private list(plan: ValuePlan, array: unknown[], parentXmlns: string | undefined): string {
    if (!plan.ns.isMemberSchema()) {
      throw new Error(
        `@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${plan.ns.getName(true)}`
      );
    }
    const xmlns = xmlnsOf(plan, parentXmlns);
    const item = plan.item!;
    const itemName = plan.flat ? plan.name! : plan.itemName!;
    let body = "";
    for (const value of array) {
      if (plan.sparse || value != null) {
        body += this.member(item, item.kind === Kind.LIST && !Array.isArray(value) ? [value] : value, xmlns, itemName);
      }
    }
    return plan.flat ? body : wrap("<" + plan.name + (xmlns ? plan.namespace : ""), body, plan.name!);
  }

  private map(plan: ValuePlan, map: Record<string, any>, parentXmlns: string | undefined, nested: boolean): string {
    if (!plan.ns.isMemberSchema()) {
      throw new Error(
        `@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${plan.ns.getName(true)}`
      );
    }
    const xmlns = xmlnsOf(plan, parentXmlns);
    const item = plan.item!;
    const entryName = plan.flat ? plan.name! : "entry";
    const keyXmlns = plan.keyXmlns && plan.keyXmlns !== xmlns ? plan.keyNamespace : "";
    let body = "";
    for (const key in map) {
      const val = map[key];
      if (hasOwn(map, key) && (plan.sparse || val != null)) {
        let entry = `<${plan.keyName}${keyXmlns}>${escapeText(key)}</${plan.keyName}>`;
        if (item.kind === Kind.STRUCT) {
          entry += this.struct(item, val, xmlns, plan.valueStructName!);
        } else if (item.kind === Kind.LIST || item.kind === Kind.MAP) {
          entry += wrap(
            "<" + plan.valueName,
            item.kind === Kind.LIST ? this.list(item, val, xmlns) : this.map(item, val, xmlns, true),
            plan.valueName!
          );
        } else {
          entry += this.member(item, val, xmlns, plan.valueName!);
        }
        body += wrap("<" + entryName, entry, entryName);
      }
    }
    return plan.flat || nested ? body : wrap("<" + plan.name + (xmlns ? plan.namespace : ""), body, plan.name!);
  }

  private text(plan: ValuePlan, value: unknown): string {
    if (value === null) {
      throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
    }
    const kind = plan.kind;
    if (value && typeof value === "object") {
      if (kind === Kind.BLOB) {
        return (this.serdeContext?.base64Encoder ?? toBase64)(value as Uint8Array);
      }
      if (kind === Kind.TIMESTAMP && value instanceof Date) {
        switch (plan.timestampFormat) {
          case 5:
            return value.toISOString().replace(".000Z", "Z");
          case 7:
            return String(value.getTime() / 1000);
          default:
            return dateToUtcString(value);
        }
      }
      if (plan.ns.isBigDecimalSchema()) {
        return value instanceof NumericValue ? value.string : String(value);
      }
    } else if (kind === Kind.STRING && value === undefined && plan.ns.isIdempotencyToken()) {
      return generateIdempotencyToken();
    } else if (kind <= Kind.BIG) {
      return String(value);
    }
    throw new Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema-value pair ${plan.ns.getName(true)}`);
  }

  private structPlan(ns: NormalizedSchema): StructPlan {
    const key = ns.getSchema() as object;
    let plan = this.plans.get(key);
    if (!plan) {
      const members: MemberPlan[] = [];
      const attributes: MemberPlan[] = [];
      for (const [memberName, memberNs] of ns.structIterator()) {
        const traits = memberNs.getMergedTraits();
        const member = Object.assign(this.compile(memberNs), {
          memberName,
          idempotent: memberNs.isIdempotencyToken(),
          elementName: traits.xmlName ?? memberNs.getMemberName(),
          attributeName: traits.xmlName ?? memberName,
        });
        if (member.kind === Kind.STRUCT) {
          member.elementName = structName(memberNs);
        }
        (traits.xmlAttribute ? attributes : members).push(member);
      }
      plan = { members, attributes, union: ns.isUnionSchema() };
      this.plans.set(key, plan);
    }
    return plan;
  }

  private compile(ns: NormalizedSchema): ValuePlan {
    const traits = ns.getMergedTraits();
    const [xmlns, xmlnsAttribute, namespace] = namespaceOf(ns);
    const plan: ValuePlan = { kind: Kind.OTHER, ns, xmlns, xmlnsAttribute, namespace };
    if (ns.isListSchema() || ns.isMapSchema()) {
      const valueNs = ns.getValueSchema();
      plan.flat = !!traits.xmlFlattened;
      plan.sparse = !!valueNs.getMergedTraits().sparse;
      plan.name = traits.xmlName ?? ns.getMemberName();
      plan.item = this.compile(valueNs);
      if (ns.isListSchema()) {
        plan.kind = Kind.LIST;
        plan.itemName = valueNs.getMergedTraits().xmlName ?? "member";
      } else {
        const keyNs = ns.getKeySchema();
        plan.kind = Kind.MAP;
        plan.keyName = keyNs.getMergedTraits().xmlName ?? "key";
        [plan.keyXmlns, , plan.keyNamespace] = namespaceOf(keyNs);
        plan.valueName = valueNs.getMergedTraits().xmlName ?? "value";
        plan.valueStructName = structName(valueNs);
      }
    } else if (ns.isStructSchema()) {
      plan.kind = Kind.STRUCT;
    } else if (ns.isTimestampSchema()) {
      plan.kind = Kind.TIMESTAMP;
      plan.timestampFormat = determineTimestampFormat(ns, this.settings);
    } else if (ns.isBlobSchema()) {
      plan.kind = Kind.BLOB;
    } else if (ns.isBigIntegerSchema() || ns.isBigDecimalSchema()) {
      plan.kind = Kind.BIG;
    } else if (ns.isBooleanSchema()) {
      plan.kind = Kind.BOOLEAN;
    } else if (ns.isNumericSchema()) {
      plan.kind = Kind.NUMBER;
    } else if (ns.isStringSchema()) {
      plan.kind = Kind.STRING;
    }
    return plan;
  }
}

const encoder = new TextEncoder();

const enum Kind {
  STRING,
  NUMBER,
  BOOLEAN,
  BIG,
  TIMESTAMP,
  BLOB,
  OTHER,
  STRUCT,
  LIST,
  MAP,
}

interface ValuePlan {
  kind: Kind;
  ns: NormalizedSchema;
  xmlnsAttribute?: string;
  xmlns?: string;
  namespace: string;
  name?: string;
  flat?: boolean;
  sparse?: boolean;
  item?: ValuePlan;
  itemName?: string;
  keyName?: string;
  keyXmlns?: string;
  keyNamespace?: string;
  valueName?: string;
  valueStructName?: string;
  timestampFormat?: number;
  struct?: StructPlan;
}

interface MemberPlan extends ValuePlan {
  memberName: string;
  idempotent: boolean;
  elementName: string;
  attributeName: string;
}

interface StructPlan {
  members: MemberPlan[];
  attributes: MemberPlan[];
  union: boolean;
}

const xmlnsOf = (plan: ValuePlan, parentXmlns: string | undefined): string | undefined =>
  plan.xmlns && plan.xmlns !== parentXmlns ? plan.xmlns : undefined;
