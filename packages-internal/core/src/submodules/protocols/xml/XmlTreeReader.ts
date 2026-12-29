import { FromStringShapeDeserializer } from "@smithy/core/protocols";
import { NormalizedSchema } from "@smithy/core/schema";
import type { Schema, SerdeFunctions } from "@smithy/types";

import { SerdeContextConfig } from "../ConfigurableSerdeContext";
import { UnionSerde } from "../UnionSerde";
import { writeKey } from "../writeKey";
import type { XmlSettings } from "./XmlCodec";

/**
 * Reads an object tree parsed from XML, using the schema.
 *
 * @internal
 */
export class XmlTreeReader extends SerdeContextConfig {
  private stringDeserializer: FromStringShapeDeserializer;

  public constructor(public readonly settings: XmlSettings) {
    super();
    this.stringDeserializer = new FromStringShapeDeserializer(settings);
  }

  public setSerdeContext(serdeContext: SerdeFunctions): void {
    this.serdeContext = serdeContext;
    this.stringDeserializer.setSerdeContext(serdeContext);
  }

  public readSchema(_schema: Schema, value: any): any {
    const ns = NormalizedSchema.of(_schema);

    if (ns.isUnitSchema()) {
      return;
    }

    const traits = ns.getMergedTraits();

    if (ns.isListSchema() && !Array.isArray(value)) {
      // single item in what should have been a list.
      return this.readSchema(ns, [value]);
    }

    if (value == null) {
      return value;
    }

    if (typeof value === "object") {
      const flat = !!traits.xmlFlattened;

      if (ns.isListSchema()) {
        const listValue = ns.getValueSchema();
        const buffer = [] as any[];

        const sourceKey = listValue.getMergedTraits().xmlName ?? "member";
        const source = flat ? value : (value[0] ?? value)[sourceKey];

        if (source == null) {
          return buffer;
        }

        const sourceArray = Array.isArray(source) ? source : [source];

        for (const v of sourceArray) {
          buffer.push(this.readSchema(listValue, v));
        }
        return buffer;
      }

      const buffer = {} as any;
      if (ns.isMapSchema()) {
        const keyNs = ns.getKeySchema();
        const memberNs = ns.getValueSchema();
        const source = flat ? value : value.entry;
        const entries: any[] = source == null ? [] : Array.isArray(source) ? source : [source];
        const keyProperty = keyNs.getMergedTraits().xmlName ?? "key";
        const valueProperty = memberNs.getMergedTraits().xmlName ?? "value";
        for (const entry of entries) {
          const key = entry[keyProperty];
          const value = entry[valueProperty];
          if (key === "__proto__") {
            writeKey(buffer);
          }
          buffer[key] = this.readSchema(memberNs, value);
        }
        return buffer;
      }

      if (ns.isStructSchema()) {
        const union = ns.isUnionSchema();
        let unionSerde: UnionSerde;
        if (union) {
          unionSerde = new UnionSerde(value, buffer);
        }
        for (const [memberName, memberSchema] of ns.structIterator()) {
          const memberTraits = memberSchema.getMergedTraits();
          const xmlObjectKey = !memberTraits.httpPayload
            ? (memberSchema.getMemberTraits().xmlName ?? memberName)
            : (memberTraits.xmlName ?? memberSchema.getName()!);

          if (union) {
            unionSerde!.mark(xmlObjectKey);
          }

          if (value[xmlObjectKey] != null) {
            buffer[memberName] = this.readSchema(memberSchema, value[xmlObjectKey]);
          }
        }
        if (union) {
          unionSerde!.writeUnknown();
        }
        return buffer;
      }

      if (ns.isDocumentSchema()) {
        // this should indicate an error being deserialized with no schema.
        return value;
      }

      throw new Error(`@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${ns.getName(true)}`);
    }
    // non-object aggregate type.
    if (ns.isListSchema()) {
      return [];
    }
    if (ns.isMapSchema() || ns.isStructSchema()) {
      return {} as any;
    }

    // simple
    return this.stringDeserializer.read(ns, value as string);
  }
}
