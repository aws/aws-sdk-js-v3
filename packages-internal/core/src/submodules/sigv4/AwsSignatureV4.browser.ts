import type { SignatureV4CryptoInit, SignatureV4Init } from "@smithy/signature-v4";
import { SignatureV4 } from "@smithy/signature-v4";
import type {
  AwsCredentialIdentity,
  EventSigner,
  EventSigningArguments,
  FormattedEvent,
  HttpRequest,
  MessageSigner,
  MessageSigningArguments,
  RequestPresigner,
  RequestPresigningArguments,
  RequestSigner,
  RequestSigningArguments,
  SignableMessage,
  SignedMessage,
  SigningArguments,
  StringSigner,
} from "@smithy/types";

/**
 * SigV4 signer for browsers and React Native.
 *
 * @internal
 */
export class AwsSignatureV4 implements RequestPresigner, RequestSigner, StringSigner, EventSigner, MessageSigner {
  private readonly init: SignatureV4Init & SignatureV4CryptoInit;
  private readonly signer: SignatureV4;

  public constructor(init: SignatureV4Init & SignatureV4CryptoInit) {
    this.init = init;
    this.signer = new SignatureV4(init);
  }

  public presign(originalRequest: HttpRequest, options?: RequestPresigningArguments): Promise<HttpRequest> {
    return this.signer.presign(originalRequest, options);
  }

  public async sign(stringToSign: string, options?: SigningArguments): Promise<string>;
  public async sign(event: FormattedEvent, options: EventSigningArguments): Promise<string>;
  public async sign(event: SignableMessage, options: MessageSigningArguments): Promise<SignedMessage>;
  public async sign(requestToSign: HttpRequest, options?: RequestSigningArguments): Promise<HttpRequest>;
  public async sign(toSign: any, options?: any): Promise<any> {
    return this.signer.sign(toSign, options);
  }

  public signMessage(signableMessage: SignableMessage, options: MessageSigningArguments): Promise<SignedMessage> {
    return this.signer.signMessage(signableMessage, options);
  }

  protected signRequest(
    request: HttpRequest,
    options: RequestSigningArguments,
    credentials: AwsCredentialIdentity
  ): Promise<HttpRequest> {
    return this.signerWithCredentials(credentials).sign(request, options);
  }

  protected presignWith(
    request: HttpRequest,
    options: RequestPresigningArguments,
    credentials: AwsCredentialIdentity
  ): Promise<HttpRequest> {
    return this.signerWithCredentials(credentials).presign(request, options);
  }

  private signerWithCredentials(credentials: AwsCredentialIdentity): SignatureV4 {
    return new SignatureV4({ ...this.init, credentials });
  }
}
