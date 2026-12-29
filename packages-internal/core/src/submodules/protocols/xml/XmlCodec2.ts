import type { Codec } from "@smithy/types";

import { SerdeContextConfig } from "../ConfigurableSerdeContext";
import type { XmlSettings } from "./XmlCodec";
import { XmlShapeDeserializer2 } from "./XmlShapeDeserializer2";
import { XmlShapeSerializer2 } from "./XmlShapeSerializer2";

/**
 * @public
 */
export class XmlCodec2 extends SerdeContextConfig implements Codec<Uint8Array | string, Uint8Array | string> {
  public constructor(public readonly settings: XmlSettings) {
    super();
  }

  public createSerializer(): XmlShapeSerializer2 {
    const serializer = new XmlShapeSerializer2(this.settings);
    serializer.setSerdeContext(this.serdeContext!);
    return serializer;
  }

  public createDeserializer(): XmlShapeDeserializer2 {
    const deserializer = new XmlShapeDeserializer2(this.settings);
    deserializer.setSerdeContext(this.serdeContext!);
    return deserializer;
  }
}
