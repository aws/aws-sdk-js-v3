import { getValueFromTextNode } from "@smithy/core/client";
import { determineTimestampFormat, FromStringShapeDeserializer } from "@smithy/core/protocols";
import { NormalizedSchema } from "@smithy/core/schema";
import { fromUtf8, hasOwn, toUtf8, writeKey } from "@smithy/core/serde";
import type { Schema, SerdeFunctions, ShapeDeserializer, TimestampDateTimeSchema } from "@smithy/types";

import type { XmlSettings } from "./XmlCodec";
import { XmlTreeReader } from "./XmlTreeReader";

/**
 * Deserializes XML bytes into the output object in one pass, using the schema.
 *
 * @public
 */
export class XmlShapeDeserializer2 extends XmlTreeReader implements ShapeDeserializer<Uint8Array | string> {
  private readonly planner: Planner;

  public constructor(settings: XmlSettings) {
    super(settings);
    this.planner = new Planner(settings);
  }

  public override setSerdeContext(serdeContext: SerdeFunctions): void {
    super.setSerdeContext(serdeContext);
    this.planner.setSerdeContext(serdeContext);
  }

  /**
   * @param key - used by AwsQuery to step one additional depth into the object before reading it.
   */
  public read(schema: Schema, data: Uint8Array | string, key?: string): any {
    const ns = NormalizedSchema.of(schema);
    const root = this.planner.root(ns);
    const bytes = typeof data === "string" ? fromUtf8(data) : data;

    if (root === EVENT_PAYLOAD) {
      const output = {} as any;
      for (const [memberName, eventMemberSchema] of ns.structIterator()) {
        output[memberName] = eventMemberSchema.isBlobSchema() ? data : this.read(eventMemberSchema, data);
        break;
      }
      return output;
    }

    if (bytes.byteLength === 0) {
      return this.readSchema(schema, key ? undefined : {});
    }
    const reader = new Reader(bytes, this.planner, this.serdeContext?.utf8Encoder ?? toUtf8, this);
    try {
      if (root !== null && !key) {
        return reader.readDocumentRoot(root);
      }
      const tree = rootValue(reader.readDocumentRoot(null));
      return this.readSchema(schema, key ? tree[key] : tree);
    } catch (e: any) {
      if (e && typeof e === "object" && !hasOwn(e, "$responseBodyText")) {
        Object.defineProperty(e, "$responseBodyText", {
          get: () => reader.text(0, bytes.byteLength),
        });
      }
      throw e;
    }
  }
}

/**
 * Parses XML into the generic tree {[rootName]: value}, like parseXML in the xml-builder package.
 *
 * @internal
 */
export function parseXmlTree(xml: Uint8Array | string): any {
  const bytes = typeof xml === "string" ? fromUtf8(xml) : xml;
  return new Reader(bytes, new Planner(PARSE_ONLY_SETTINGS), toUtf8).readDocumentRoot(null);
}

const PARSE_ONLY_SETTINGS: XmlSettings = {
  httpBindings: false,
  timestampFormat: { useTrait: false, default: 5 as const satisfies TimestampDateTimeSchema },
  xmlNamespace: "",
  serviceNamespace: "",
};

/**
 * The value that readSchema consumes: the root element's content with its text promoted.
 */
function rootValue(tree: any): any {
  for (const key in tree) {
    const value = tree[key];
    if (value && typeof value === "object" && value["#text"]) {
      value[key] = value["#text"];
      delete value["#text"];
    }
    return getValueFromTextNode(value);
  }
}

const MAX_RETAINED_SCRATCH = 64 * 1024;
const INDEX_THRESHOLD = 8;
const MAX_NAME_IN_MESSAGE = 64;

const EVENT_PAYLOAD = Symbol("eventPayload");

const LT = 0x3c;
const LF = 0x0a;
const HASH = 0x23;
const SEMICOLON = 0x3b;
const GT = 0x3e;
const SLASH = 0x2f;
const BANG = 0x21;
const QUESTION = 0x3f;
const AMP = 0x26;
const CR = 0x0d;
const EQUALS = 0x3d;
const DASH = 0x2d;
const ZERO = 0x30;
const NINE = 0x39;
const DOT = 0x2e;
const COLON = 0x3a;
const T_UPPER = 0x54;
const Z_UPPER = 0x5a;

const enum Kind {
  /**
   * A string without a media type, read from the bytes as is.
   */
  STRING,
  /**
   * A numeric type, parsed with a fast path for short integers.
   */
  NUMBER,
  /**
   * A boolean, matched on the bytes of `true` and `false` before falling back to a case-insensitive comparison.
   */
  BOOLEAN,
  /**
   * A timestamp in the date-time format, which has a byte-level fast path.
   */
  DATETIME,
  /**
   * A scalar that the string deserializer converts, such as a blob, a big number, a media-type string or a timestamp in another format.
   */
  OTHER,
  /**
   * A structure that is not a union, read member by member.
   */
  STRUCT,
  /**
   * A list, read item by item.
   */
  LIST,
  /**
   * A map, union or document, which is read into a tree and then mapped with the schema.
   */
  TREE,
  /**
   * The unit type, which has no value.
   */
  UNIT,
}

interface ValuePlan {
  /**
   * Selects the read path, so the reader does not inspect the schema for each value.
   */
  kind: Kind;
  /**
   * Passed to the string deserializer and the tree mapper, which take a schema.
   */
  ns: NormalizedSchema;
  /**
   * Lets the list reader read items without compiling the item schema again.
   */
  item?: ValuePlan;
  /**
   * The bytes that the list reader compares each child element name with.
   */
  itemName?: Uint8Array;
  /**
   * Defers compiling the members until first use, because structure schemas can be recursive.
   */
  struct?: StructPlan;
}

interface MemberPlan extends ValuePlan {
  /**
   * The key under which the member's value is stored in the output object.
   */
  memberName: string;
  /**
   * The bytes that are compared with a child element name to find the member.
   */
  xmlName: Uint8Array;
  /**
   * Makes the struct reader append repeated elements to one array instead of expecting a wrapper element.
   */
  flat: boolean;
  /**
   * Lets matching continue from the member after the last match, since servers usually send members in schema order.
   */
  position: number;
}

interface AttributePlan {
  /**
   * The key under which the attribute's value is stored in the output object.
   */
  memberName: string;
  /**
   * The bytes that are compared with the attribute names of the opening tag to find the member.
   */
  xmlName: Uint8Array;
  /**
   * Converts the attribute text, since an attribute has no nested content to read.
   */
  value: ValuePlan;
}

interface StructPlan {
  /**
   * Searched with each child element name, and kept in schema order so the next-member guess works.
   */
  members: MemberPlan[];
  /**
   * Searched while the attributes of the opening tag are read.
   */
  attributes: AttributePlan[];
  /**
   * Replaces the linear scan of the members with a hash lookup for larger structures, and is absent for smaller ones.
   */
  index?: Map<number, MemberPlan[]>;
}

const encodeName = (name: string): Uint8Array => fromUtf8(name);

const hashName = (b: Uint8Array, at: number, len: number): number => {
  let lo = 0;
  const loEnd = len < 4 ? len : 4;
  for (let k = 0; k < loEnd; ++k) {
    lo |= b[at + k] << (k << 3);
  }
  return Math.imul(lo, 0x9e3779b1) ^ Math.imul(b[at + len - 1] * 257 + len, 0x85ebca6b);
};

class Planner {
  private readonly rootPlans = new WeakMap<object, ValuePlan | typeof EVENT_PAYLOAD | null>();
  private readonly structPlans = new WeakMap<object, StructPlan>();
  private readonly fromString: FromStringShapeDeserializer;

  public constructor(private readonly settings: XmlSettings) {
    this.fromString = new FromStringShapeDeserializer(settings);
  }

  public setSerdeContext(serdeContext: SerdeFunctions): void {
    this.fromString.setSerdeContext(serdeContext);
  }

  public root(ns: NormalizedSchema): ValuePlan | typeof EVENT_PAYLOAD | null {
    let root = this.rootPlans.get(ns);
    if (root === undefined) {
      root = this.planRoot(ns);
      this.rootPlans.set(ns, root);
    }
    return root;
  }

  public getStructPlan(ns: NormalizedSchema): StructPlan {
    const key = ns.getSchema() as object;
    let plan = this.structPlans.get(key);
    if (!plan) {
      plan = this.compileStruct(ns);
      this.structPlans.set(key, plan);
    }
    return plan;
  }

  public convert(plan: ValuePlan, text: string): any {
    switch (plan.kind) {
      case Kind.STRING:
        return text;
      case Kind.NUMBER:
        return Number(text);
      case Kind.BOOLEAN:
        return text.toLowerCase() === "true";
      default:
        return this.fromString.read(plan.ns, text);
    }
  }

  private planRoot(ns: NormalizedSchema): ValuePlan | typeof EVENT_PAYLOAD | null {
    if (ns.isUnitSchema()) {
      return null;
    }
    if (ns.isStructSchema() && ns.isMemberSchema()) {
      for (const [, memberNs] of ns.structIterator()) {
        if (memberNs.getMemberTraits().eventPayload) {
          return EVENT_PAYLOAD;
        }
      }
    }
    if (ns.isStructSchema() && !ns.isUnionSchema()) {
      // S3 GetBucketLocation: the root element's text is the value of the member named after the root.
      const rootName = ns.getMergedTraits().xmlName ?? ns.getName();
      for (const [memberName, memberNs] of ns.structIterator()) {
        const traits = memberNs.getMergedTraits();
        if (!traits.xmlAttribute && (memberNs.getMemberTraits().xmlName ?? memberName) === rootName) {
          return null;
        }
      }
      return this.compileValue(ns);
    }
    if (ns.isListSchema() && !ns.getMergedTraits().xmlFlattened) {
      return this.compileValue(ns);
    }
    return null;
  }

  private compileStruct(ns: NormalizedSchema): StructPlan {
    const members: MemberPlan[] = [];
    const attributes: AttributePlan[] = [];
    for (const [memberName, memberNs] of ns.structIterator()) {
      const traits = memberNs.getMergedTraits();
      const xmlName = !traits.httpPayload
        ? (memberNs.getMemberTraits().xmlName ?? memberName)
        : (traits.xmlName ?? memberNs.getName()!);
      const value = this.compileValue(memberNs);
      if (traits.xmlAttribute) {
        attributes.push({ memberName, xmlName: encodeName(xmlName), value });
      } else if (value.kind !== Kind.UNIT) {
        members.push(
          Object.assign(value, {
            memberName,
            xmlName: encodeName(xmlName),
            flat: !!traits.xmlFlattened && value.kind === Kind.LIST,
            position: members.length,
          })
        );
      }
    }
    let index: Map<number, MemberPlan[]> | undefined;
    if (members.length > INDEX_THRESHOLD) {
      index = new Map();
      for (const member of members) {
        const hash = hashName(member.xmlName, 0, member.xmlName.length);
        const bucket = index.get(hash);
        if (bucket) {
          bucket.push(member);
        } else {
          index.set(hash, [member]);
        }
      }
    }
    return { members, attributes, index };
  }

  private compileValue(ns: NormalizedSchema): ValuePlan {
    if (ns.isUnitSchema()) {
      return { kind: Kind.UNIT, ns };
    }
    if (ns.isListSchema()) {
      const valueNs = ns.getValueSchema();
      return {
        kind: Kind.LIST,
        ns,
        item: this.compileValue(valueNs),
        itemName: encodeName(valueNs.getMergedTraits().xmlName ?? "member"),
      };
    }
    if (ns.isMapSchema() || ns.isUnionSchema()) {
      return { kind: Kind.TREE, ns };
    }
    if (ns.isStructSchema()) {
      return { kind: Kind.STRUCT, ns };
    }
    if (ns.isDocumentSchema()) {
      return { kind: Kind.TREE, ns };
    }
    if (ns.isTimestampSchema()) {
      return {
        kind:
          determineTimestampFormat(ns, this.settings) === (5 satisfies TimestampDateTimeSchema)
            ? Kind.DATETIME
            : Kind.OTHER,
        ns,
      };
    }
    if (ns.isStringSchema() && !ns.getMergedTraits().mediaType) {
      return { kind: Kind.STRING, ns };
    }
    if (ns.isBooleanSchema()) {
      return { kind: Kind.BOOLEAN, ns };
    }
    if (ns.isNumericSchema()) {
      return { kind: Kind.NUMBER, ns };
    }
    return { kind: Kind.OTHER, ns };
  }
}

const hasBufferSlice = typeof Buffer === "function" && typeof Buffer.prototype.utf8Slice === "function";

/**
 * An instance reads one document.
 */
class Reader {
  private readonly b: Uint8Array & { utf8Slice?: (start: number, end: number) => string };
  private readonly z: number;
  private i = 0;
  private textStart = 0;
  private escaped = false;
  private treeAttributes: Record<string, string> | undefined;
  private entityEnd = 0;

  public constructor(
    bytes: Uint8Array,
    private readonly de: Planner,
    private readonly utf8: (bytes: Uint8Array) => string,
    private readonly tree?: XmlTreeReader
  ) {
    this.b =
      hasBufferSlice && !Buffer.isBuffer(bytes) ? Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength) : bytes;
    this.z = bytes.byteLength;
  }

  public text(start: number, end: number): string {
    return this.b.utf8Slice ? this.b.utf8Slice(start, end) : this.utf8(this.b.subarray(start, end));
  }

  public readDocumentRoot(plan: ValuePlan | null): any {
    const { b, z } = this;
    if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) {
      this.i = 3;
    }
    while (this.i < z) {
      this.skipWhitespace();
      if (this.i >= z) {
        break;
      }
      if (b[this.i] !== LT) {
        throw new Error("@aws-sdk XML parse error: unexpected content.");
      }
      const c1 = b[this.i + 1];
      if (c1 === QUESTION) {
        this.skipPast("?>");
      } else if (c1 === BANG && this.startsWith("<!--")) {
        this.skipPast("-->");
      } else if (c1 === BANG && this.startsWithIgnoreCase("<!DOCTYPE")) {
        this.skipDoctype();
      } else {
        const n0 = this.i + 1;
        const n1 = this.readName();
        return plan === null ? this.treeRoot(n0, n1) : this.readValue(plan, n0, n1);
      }
    }
    throw new Error("@aws-sdk XML parse error: no root element.");
  }

  private readValue(plan: ValuePlan, n0: number, n1: number): any {
    switch (plan.kind) {
      case Kind.STRING:
      case Kind.NUMBER:
      case Kind.BOOLEAN:
      case Kind.DATETIME:
      case Kind.OTHER:
        return this.readScalar(plan, n0, n1);
      case Kind.STRUCT:
        return this.readStruct(plan, n0, n1);
      case Kind.LIST:
        return this.readList(plan, n0, n1);
      case Kind.TREE:
        return this.tree!.readSchema(plan.ns, this.readGeneric(n0, n1));
      default:
        return this.readGeneric(n0, n1);
    }
  }

  private readStruct(plan: ValuePlan, n0: number, n1: number): any {
    const sp = (plan.struct ??= this.de.getStructPlan(plan.ns));
    const { members, attributes, index } = sp;
    const out = {} as any;
    if (this.readAttributes(attributes.length ? attributes : undefined, out)) {
      return out;
    }
    const b = this.b;
    const z = this.z;
    const memberCount = members.length;
    let expect = 0;
    let trees: Map<MemberPlan, any[]> | undefined;

    for (;;) {
      let i = this.i;
      while (i < z && b[i] !== LT) {
        ++i;
      }
      if (i >= z) {
        throw new Error("@aws-sdk XML parse error: unexpected end of input.");
      }
      const c1 = b[i + 1];
      if (c1 === SLASH) {
        this.i = i;
        this.closeTag(n0, n1);
        break;
      }
      if (c1 === BANG || c1 === QUESTION) {
        this.i = i;
        if (this.skipMarkup()) {
          continue;
        }
      }
      this.i = i;
      const c0 = this.i + 1;
      const c1e = this.readName();
      const len = c1e - c0;

      let found: MemberPlan | undefined;
      if (memberCount > 0) {
        const guess = members[expect < memberCount ? expect : 0];
        if (guess.xmlName.length === len && this.nameEquals(guess.xmlName, c0)) {
          found = guess;
        } else {
          const candidates = index ? index.get(hashName(b, c0, len)) : members;
          if (candidates) {
            for (const candidate of candidates) {
              if (candidate.xmlName.length === len && this.nameEquals(candidate.xmlName, c0)) {
                found = candidate;
                break;
              }
            }
          }
        }
        if (found) {
          expect = found.position + 1;
        }
      }

      if (found === undefined) {
        this.skipElement(c0, c1e);
        continue;
      }

      const name = found.memberName;
      if (found.kind === Kind.TREE) {
        // The tree reader takes repeated elements as an array, so these are read once the struct is complete.
        const value = this.readGeneric(c0, c1e);
        const values = (trees ??= new Map()).get(found);
        if (values) {
          values.push(value);
        } else {
          if (name === "__proto__") {
            writeKey(out);
          }
          out[name] = undefined;
          trees.set(found, [value]);
        }
      } else if (found.flat) {
        let aggregate = hasOwn(out, name) ? out[name] : undefined;
        if (aggregate === undefined) {
          if (name === "__proto__") {
            writeKey(out);
          }
          aggregate = out[name] = [];
        }
        aggregate.push(this.readValue(found.item!, c0, c1e));
      } else {
        const value = this.readValue(found, c0, c1e);
        if (name === "__proto__") {
          writeKey(out);
        }
        out[name] = value;
      }
    }

    if (trees) {
      for (const [member, values] of trees) {
        out[member.memberName] = this.tree!.readSchema(member.ns, values.length === 1 ? values[0] : values);
      }
    }
    return out;
  }

  private readList(plan: ValuePlan, n0: number, n1: number): any[] {
    const list: any[] = [];
    if (this.readAttributes(undefined, undefined)) {
      return list;
    }
    const { b, z } = this;
    const item = plan.item!;
    const itemName = plan.itemName!;
    const nameLength = itemName.length;
    for (;;) {
      let i = this.i;
      while (i < z && b[i] !== LT) {
        ++i;
      }
      if (i >= z) {
        throw new Error("@aws-sdk XML parse error: unexpected end of input.");
      }
      const c1 = b[i + 1];
      this.i = i;
      if (c1 === SLASH) {
        this.closeTag(n0, n1);
        return list;
      }
      if ((c1 === BANG || c1 === QUESTION) && this.skipMarkup()) {
        continue;
      }
      const c0 = this.i + 1;
      const c1e = this.readName();
      if (c1e - c0 === nameLength && this.nameEquals(itemName, c0)) {
        list.push(this.readValue(item, c0, c1e));
      } else {
        this.skipElement(c0, c1e);
      }
    }
  }

  private readScalar(plan: ValuePlan, n0: number, n1: number): any {
    const { b } = this;
    const afterName = this.i;
    if (b[afterName] !== GT) {
      if (b[afterName] === SLASH && b[afterName + 1] === GT) {
        this.i += 2;
        return this.de.convert(plan, "");
      }
      return this.generic(plan, n0, n1, afterName);
    }
    ++this.i;
    const e = this.plainText(n0, n1);
    if (e === -1) {
      return this.generic(plan, n0, n1, afterName);
    }
    const s = this.textStart;
    if (this.escaped) {
      return this.de.convert(plan, this.trimWhitespaceOnly(this.decodeRange(s, e)));
    }
    if (e > s && (b[s] <= 0x20 || b[s] >= 0x80)) {
      return this.de.convert(plan, this.trimWhitespaceOnly(this.text(s, e)));
    }
    switch (plan.kind) {
      case Kind.STRING:
        return e === s ? "" : this.text(s, e);
      case Kind.NUMBER: {
        const len = e - s;
        if (len > 0 && len <= 15) {
          let n = 0;
          let k = s;
          const negative = b[k] === DASH;
          if (negative) {
            ++k;
          }
          if (k < e) {
            for (; k < e; ++k) {
              const d = b[k] - ZERO;
              if (d < 0 || d > 9) {
                return Number(this.text(s, e));
              }
              n = n * 10 + d;
            }
            return negative ? -n : n;
          }
        }
        return Number(this.text(s, e));
      }
      case Kind.BOOLEAN: {
        const len = e - s;
        if (len === 4 && b[s] === 0x74 && b[s + 1] === 0x72 && b[s + 2] === 0x75 && b[s + 3] === 0x65) {
          return true;
        }
        if (
          len === 5 &&
          b[s] === 0x66 &&
          b[s + 1] === 0x61 &&
          b[s + 2] === 0x6c &&
          b[s + 3] === 0x73 &&
          b[s + 4] === 0x65
        ) {
          return false;
        }
        return this.text(s, e).toLowerCase() === "true";
      }
      case Kind.DATETIME: {
        const date = this.fastDateTime(s, e);
        return date ?? this.de.convert(plan, this.text(s, e));
      }
      default:
        return this.de.convert(plan, this.text(s, e));
    }
  }

  /**
   * @returns undefined for forms that the general parser must handle and validate.
   */
  private fastDateTime(s: number, e: number): Date | undefined {
    const b = this.b;
    const len = e - s;
    if (len < 20 || b[s + 4] !== DASH || b[s + 7] !== DASH || b[s + 13] !== COLON || b[s + 16] !== COLON) {
      return undefined;
    }
    const sep = b[s + 10];
    if (sep !== T_UPPER && sep !== (T_UPPER | 0x20)) {
      return undefined;
    }
    const last = b[e - 1];
    if (last !== Z_UPPER && last !== (Z_UPPER | 0x20)) {
      return undefined;
    }
    const year = this.digits4(s);
    const month = this.digits2(s + 5);
    const day = this.digits2(s + 8);
    const hour = this.digits2(s + 11);
    const minute = this.digits2(s + 14);
    const second = this.digits2(s + 17);
    if (
      !(month >= 1 && month <= 12 && day >= 1 && day <= 28 && hour <= 23 && minute <= 59 && second <= 59 && year >= 100)
    ) {
      return undefined;
    }
    let ms = 0;
    if (len > 20) {
      if (b[s + 19] !== DOT || len < 22) {
        return undefined;
      }
      const digits = len - 21;
      if (digits > 15) {
        return undefined;
      }
      let fraction = 0;
      let scale = 1;
      for (let k = s + 20; k < e - 1; ++k) {
        const v = b[k] - ZERO;
        if (v < 0 || v > 9) {
          return undefined;
        }
        fraction = fraction * 10 + v;
        scale *= 10;
      }
      ms = (fraction / scale) * 1000;
    } else if (len !== 20) {
      return undefined;
    }
    const y = month <= 2 ? year - 1 : year;
    const era = (y / 400) | 0;
    const yoe = y - era * 400;
    const doy = ((153 * (month > 2 ? month - 3 : month + 9) + 2) / 5 + day - 1) | 0;
    const doe = yoe * 365 + ((yoe / 4) | 0) - ((yoe / 100) | 0) + doy;
    const days = era * 146097 + doe - 719468;
    return new Date(days * 86400000 + hour * 3600000 + minute * 60000 + second * 1000 + Math.trunc(ms));
  }

  private digits2(at: number): number {
    const b = this.b;
    const hi = b[at] - ZERO;
    const lo = b[at + 1] - ZERO;
    return hi >= 0 && hi <= 9 && lo >= 0 && lo <= 9 ? hi * 10 + lo : NaN;
  }

  private digits4(at: number): number {
    return this.digits2(at) * 100 + this.digits2(at + 2);
  }

  /**
   * Sets `escaped` when the text contains entities or carriage returns.
   *
   * @returns -1, with the cursor unchanged, when the text has CDATA, comments or child elements.
   */
  private plainText(n0: number, n1: number): number {
    const { b, z } = this;
    let i = this.i;
    let escaped = false;
    while (i < z) {
      const c = b[i];
      if (c === LT) {
        break;
      }
      if (c === AMP || c === CR) {
        escaped = true;
      }
      ++i;
    }
    if (i + 1 >= z || b[i + 1] !== SLASH) {
      return -1;
    }
    this.escaped = escaped;
    const start = this.i;
    this.i = i;
    this.closeTag(n0, n1);
    this.textStart = start;
    return i;
  }

  private trimWhitespaceOnly(text: string): string {
    return text.trim() === "" && text.includes("\n") ? "" : text;
  }

  private skipElement(n0: number, n1: number): void {
    if (this.readAttributes(undefined, undefined)) {
      return;
    }
    const { b, z } = this;
    const open = [n0, n1];
    while (open.length) {
      const i = b.indexOf(LT, this.i);
      if (i === -1 || i + 1 >= z) {
        throw new Error("@aws-sdk XML parse error: unexpected end of input.");
      }
      const c1 = b[i + 1];
      this.i = i;
      if (c1 === SLASH) {
        const end = open.pop()!;
        this.closeTag(open.pop()!, end);
      } else if ((c1 === BANG || c1 === QUESTION) && this.skipMarkup()) {
        continue;
      } else {
        const start = i + 1;
        this.i = start;
        while (this.i < z && b[this.i] > 0x20 && b[this.i] !== GT && b[this.i] !== SLASH) {
          ++this.i;
        }
        const end = this.i;
        if (!this.readAttributes(undefined, undefined)) {
          open.push(start, end);
        }
      }
    }
  }

  /**
   * Reads attributes and mixed content as the tree-based reader does.
   */
  private generic(plan: ValuePlan, n0: number, n1: number, afterName: number): any {
    this.i = afterName;
    return this.tree!.readSchema(plan.ns, this.readGeneric(n0, n1));
  }

  private readGeneric(n0: number, n1: number): any {
    const tag = this.text(n0, n1);
    return getValueFromTextNode({ [tag]: this.treeElement(n0, n1) })[tag];
  }

  private treeRoot(n0: number, n1: number): any {
    return { [this.text(n0, n1)]: this.treeElement(n0, n1) };
  }

  private treeElement(n0: number, n1: number): any {
    const selfClosing = this.readAttributes(undefined, undefined, true);
    const attrs = this.treeAttributes;
    this.treeAttributes = undefined;
    if (selfClosing) {
      return attrs ?? "";
    }
    const { b, z } = this;
    const parts: string[] = [];
    let children: Array<[string, any]> | undefined;
    for (;;) {
      let i = this.i;
      if (i >= z) {
        throw new Error("@aws-sdk XML parse error: unexpected end of input.");
      }
      if (b[i] !== LT) {
        const start = i;
        while (i < z && b[i] !== LT) {
          ++i;
        }
        this.i = i;
        parts.push(this.decodeRange(start, i));
        continue;
      }
      const c1 = b[i + 1];
      if (c1 === SLASH) {
        this.closeTag(n0, n1);
        break;
      }
      if (this.startsWith("<![CDATA[")) {
        this.i += 9;
        const end = this.indexOf("]]>", this.i);
        parts.push(this.normalizeNewlines(this.text(this.i, end)));
        this.i = end + 3;
      } else if (c1 === BANG && this.startsWith("<!--")) {
        this.skipPast("-->");
      } else if (c1 === QUESTION) {
        this.skipPast("?>");
      } else {
        const c0 = i + 1;
        const c1e = this.readName();
        const value = this.treeElement(c0, c1e);
        (children ??= []).push([this.text(c0, c1e), value]);
      }
    }

    if (!attrs && parts.length === 0 && !children) {
      return "";
    }
    if (!attrs && !children) {
      const text = parts.length === 1 ? parts[0] : parts.join("");
      return text.trim() === "" && text.includes("\n") ? "" : text;
    }
    const obj: any = {};
    for (const text of parts) {
      if (text.trim() === "" && text.includes("\n")) {
        continue;
      }
      obj["#text"] = hasOwn(obj, "#text") ? obj["#text"] + text : text;
    }
    if (children) {
      for (const [tag, value] of children) {
        if (hasOwn(obj, tag)) {
          if (Array.isArray(obj[tag])) {
            obj[tag].push(value);
          } else {
            obj[tag] = [obj[tag], value];
          }
        } else {
          if (tag === "__proto__") {
            writeKey(obj);
          }
          obj[tag] = value;
        }
      }
    }
    if (attrs) {
      for (const k in attrs) {
        if (!hasOwn(attrs, k)) {
          continue;
        }
        if (k === "__proto__") {
          writeKey(obj);
        }
        obj[k] = attrs[k];
      }
    }
    return obj;
  }

  /**
   * @returns whether the element is self-closing.
   */
  private readAttributes(attributes: AttributePlan[] | undefined, out: any, collect = false): boolean {
    const { b, z } = this;
    if (b[this.i] === GT) {
      ++this.i;
      return false;
    }
    for (;;) {
      let i = this.i;
      while (i < z && b[i] <= 0x20) {
        ++i;
      }
      if (i >= z) {
        throw new Error("@aws-sdk XML parse error: unexpected end of input.");
      }
      const c = b[i];
      if (c === GT) {
        this.i = i + 1;
        return false;
      }
      if (c === SLASH) {
        if (b[i + 1] !== GT) {
          throw new Error("@aws-sdk XML parse error: expected > at the end of self-closing tag.");
        }
        this.i = i + 2;
        return true;
      }
      const nameStart = i;
      while (i < z && b[i] > 0x20 && b[i] !== EQUALS && b[i] !== GT && b[i] !== SLASH && b[i] !== QUESTION) {
        ++i;
      }
      const nameEnd = i;
      while (i < z && b[i] <= 0x20) {
        ++i;
      }
      if (b[i] !== EQUALS) {
        // an attribute without a value is dropped, as AwsXmlParser does.
        if (b[i] === GT) {
          this.i = i + 1;
          return false;
        }
        if (b[i] === SLASH) {
          if (b[i + 1] !== GT) {
            throw new Error("@aws-sdk XML parse error: expected > at the end of self-closing tag.");
          }
          this.i = i + 2;
          return true;
        }
        throw new Error("@aws-sdk XML parse error: expected > at the end of opening tag.");
      }
      ++i;
      while (i < z && b[i] <= 0x20) {
        ++i;
      }
      const quote = b[i];
      const valueStart = ++i;
      while (i < z && b[i] !== quote) {
        ++i;
      }
      if (i >= z) {
        throw new Error("@aws-sdk XML parse error: unexpected end of input.");
      }
      const valueEnd = i;
      this.i = i + 1;
      if (collect) {
        const name = this.text(nameStart, nameEnd);
        const all = (this.treeAttributes ??= {});
        if (name === "__proto__") {
          writeKey(all);
        }
        all[name] = this.decodeRange(valueStart, valueEnd);
      } else if (attributes !== undefined) {
        const len = nameEnd - nameStart;
        for (const attribute of attributes) {
          if (attribute.xmlName.length === len && this.nameEquals(attribute.xmlName, nameStart)) {
            const text = this.decodeRange(valueStart, valueEnd);
            out[attribute.memberName] = this.de.convert(attribute.value, text);
            break;
          }
        }
      }
    }
  }

  /**
   * @returns whether the element is self-closing.
   */
  private readName(): number {
    const { b, z } = this;
    let i = this.i + 1;
    while (i < z) {
      const c = b[i];
      if (c <= 0x20 || c === GT || c === SLASH) {
        break;
      }
      ++i;
    }
    this.i = i;
    return i;
  }

  private closeTag(n0: number, n1: number): void {
    const { b, z } = this;
    let i = this.i + 2;
    const len = n1 - n0;
    if (i + len < z) {
      let k = 0;
      while (k < len && b[i + k] === b[n0 + k]) {
        ++k;
      }
      if (k === len) {
        i += len;
        while (i < z && b[i] <= 0x20) {
          ++i;
        }
        if (b[i] === GT) {
          this.i = i + 1;
          return;
        }
      }
    }
    const gt = b.indexOf(GT, i);
    if (gt === -1) {
      throw new Error("@aws-sdk XML parse error: unexpected end of input.");
    }
    const closeTag = this.text(this.i + 2, gt).trim();
    if (closeTag === this.text(n0, n1)) {
      this.i = gt + 1;
      return;
    }
    const shown = (name: string) =>
      name.length > MAX_NAME_IN_MESSAGE ? name.slice(0, MAX_NAME_IN_MESSAGE) + "…" : name;
    throw new Error(
      `@aws-sdk XML parse error: mismatched tags <${shown(this.text(n0, n1))}> and </${shown(closeTag)}>.`
    );
  }

  /**
   * @returns false for other "<!" constructs, which the tree-based reader reads as elements.
   */
  private skipMarkup(): boolean {
    if (this.b[this.i + 1] === QUESTION) {
      this.skipPast("?>");
    } else if (this.startsWith("<!--")) {
      this.skipPast("-->");
    } else if (this.startsWith("<![CDATA[")) {
      this.skipPast("]]>");
    } else {
      return false;
    }
    return true;
  }

  private skipDoctype(): void {
    const { b, z } = this;
    let i = this.i + 9;
    let depth = 0;
    while (i < z) {
      const c = b[i];
      if (c === 0x5b) {
        ++depth;
      } else if (c === 0x5d) {
        --depth;
      } else if (c === GT && depth === 0) {
        this.i = i + 1;
        return;
      }
      ++i;
    }
    throw new Error("@aws-sdk XML parse error: unclosed DOCTYPE.");
  }

  private skipWhitespace(): void {
    const { b, z } = this;
    let i = this.i;
    while (i < z && b[i] <= 0x20) {
      ++i;
    }
    this.i = i;
  }

  private skipPast(stop: string): void {
    this.i = this.indexOf(stop, this.i) + stop.length;
  }

  private indexOf(stop: string, from: number): number {
    const { b, z } = this;
    const first = stop.charCodeAt(0);
    let i = from;
    for (;;) {
      i = b.indexOf(first, i);
      if (i === -1) {
        throw new Error(`@aws-sdk XML parse error: expected "${stop}" not found.`);
      }
      let k = 1;
      while (k < stop.length && i + k < z && b[i + k] === stop.charCodeAt(k)) {
        ++k;
      }
      if (k === stop.length) {
        return i;
      }
      ++i;
    }
  }

  private startsWith(s: string): boolean {
    const { b, i } = this;
    for (let k = 0; k < s.length; ++k) {
      if (b[i + k] !== s.charCodeAt(k)) {
        return false;
      }
    }
    return true;
  }

  private startsWithIgnoreCase(s: string): boolean {
    const { b, i } = this;
    for (let k = 0; k < s.length; ++k) {
      if ((b[i + k] | 0x20) !== (s.charCodeAt(k) | 0x20)) {
        return false;
      }
    }
    return true;
  }

  private nameEquals(name: Uint8Array, at: number): boolean {
    const b = this.b;
    for (let k = 0; k < name.length; ++k) {
      if (name[k] !== b[at + k]) {
        return false;
      }
    }
    return true;
  }

  private normalizeNewlines(s: string): string {
    return s.includes("\r") ? s.replace(/\r\n?/g, "\n") : s;
  }

  private decodeRange(s: number, e: number): string {
    const b = this.b;
    let scratch = sharedScratch;
    if (scratch.length < e - s) {
      const size = Math.max(e - s, scratch.length * 2);
      scratch = hasBufferSlice ? Buffer.allocUnsafe(size) : new Uint8Array(size);
      // Large buffers are not kept, so one large response does not stay allocated.
      if (size <= MAX_RETAINED_SCRATCH) {
        sharedScratch = scratch;
      }
    }
    let n = 0;
    let i = s;
    while (i < e) {
      const c = b[i];
      if (c === AMP) {
        const code = this.entityAt(i, e);
        if (code === NOT_AN_ENTITY) {
          scratch[n++] = c;
          ++i;
          continue;
        }
        if (code >= 0x80) {
          return this.decodeRangeToString(s, e);
        }
        if (code !== EMPTY_ENTITY) {
          scratch[n++] = code;
        }
        i = this.entityEnd;
      } else if (c === CR) {
        scratch[n++] = LF;
        i += i + 1 < e && b[i + 1] === LF ? 2 : 1;
      } else {
        scratch[n++] = c;
        ++i;
      }
    }
    const view = scratch as Uint8Array & { utf8Slice?: (start: number, end: number) => string };
    return view.utf8Slice ? view.utf8Slice(0, n) : this.utf8(scratch.subarray(0, n));
  }

  /**
   * Character references above ASCII are UTF-16 code units, not UTF-8 bytes.
   */
  private decodeRangeToString(s: number, e: number): string {
    const b = this.b;
    let out = "";
    let segment = s;
    let i = s;
    while (i < e) {
      const c = b[i];
      if (c === AMP) {
        const code = this.entityAt(i, e);
        if (code !== NOT_AN_ENTITY) {
          if (i > segment) {
            out += this.text(segment, i);
          }
          out += code === EMPTY_ENTITY ? "" : String.fromCharCode(code);
          i = this.entityEnd;
          segment = i;
          continue;
        }
      } else if (c === CR) {
        if (i > segment) {
          out += this.text(segment, i);
        }
        out += "\n";
        i += i + 1 < e && b[i + 1] === LF ? 2 : 1;
        segment = i;
        continue;
      }
      ++i;
    }
    return segment < e ? out + this.text(segment, e) : out;
  }

  /**
   * Sets entityEnd to the position after the reference.
   *
   * @returns the character code, EMPTY_ENTITY or NOT_AN_ENTITY.
   */
  private entityAt(at: number, e: number): number {
    const b = this.b;
    let i = at + 1;
    if (i >= e) {
      return NOT_AN_ENTITY;
    }
    let c = b[i];
    if (c === HASH) {
      ++i;
      const hex = b[i] === 0x78;
      if (hex) {
        ++i;
      }
      const digitsStart = i;
      let value = 0;
      for (; i < e; ++i) {
        const d = b[i];
        const v =
          d >= ZERO && d <= NINE ? d - ZERO : hex && (d | 0x20) >= 0x61 && (d | 0x20) <= 0x66 ? (d | 0x20) - 0x57 : -1;
        if (v < 0) {
          break;
        }
        value = value * (hex ? 16 : 10) + v;
      }
      const count = i - digitsStart;
      if (count < 1 || count > (hex ? 6 : 7) || i >= e || b[i] !== SEMICOLON) {
        return NOT_AN_ENTITY;
      }
      this.entityEnd = i + 1;
      return value & 0xffff;
    }
    const nameStart = i;
    const first = c | 0x20;
    if (!(first >= 0x61 && first <= 0x7a)) {
      return NOT_AN_ENTITY;
    }
    for (++i; i < e; ++i) {
      c = b[i];
      const l = c | 0x20;
      if (!((l >= 0x61 && l <= 0x7a) || (c >= ZERO && c <= NINE))) {
        break;
      }
    }
    if (i - nameStart > 31 || i >= e || b[i] !== SEMICOLON) {
      return NOT_AN_ENTITY;
    }
    this.entityEnd = i + 1;
    switch (this.text(nameStart, i)) {
      case "amp":
        return AMP;
      case "lt":
        return LT;
      case "gt":
        return GT;
      case "quot":
        return 0x22;
      case "apos":
        return 0x27;
      default:
        return EMPTY_ENTITY;
    }
  }
}

const NOT_AN_ENTITY = -1;
const EMPTY_ENTITY = -2;

let sharedScratch: Uint8Array = new Uint8Array(0);

const ENTRY = encodeName("entry");
