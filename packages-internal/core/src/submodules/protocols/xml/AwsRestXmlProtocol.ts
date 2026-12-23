import type { AwsRestXmlProtocolDeclClass } from "./AwsRestXmlProtocolDeclClass";
import type { AwsRestXmlProtocolConstructor } from "./bindAwsRestXmlProtocol";
import { bindAwsRestXmlProtocol } from "./bindAwsRestXmlProtocol";
import { XmlCodec2 } from "./XmlCodec2";

/**
 * @public
 */
export type AwsRestXmlProtocol = AwsRestXmlProtocolDeclClass;

/**
 * @public
 */
export const AwsRestXmlProtocol: AwsRestXmlProtocolConstructor = bindAwsRestXmlProtocol(XmlCodec2);
