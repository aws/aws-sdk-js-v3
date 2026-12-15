// smithy-typescript generated code
/**
 * @public
 */
export interface InvokeInferenceRouterInput {
  /**
   * The name of the inference router to invoke.
   *
   * @public
   */
  InferenceRouterName: string | undefined;

  /**
   * The name of the routing target in the inference router. The routing target lists the destinations that can serve the request.
   *
   * @public
   */
  RoutingTargetName: string | undefined;

  /**
   * The MIME type of the input data in the request body. The router passes it to the destination.
   *
   * @public
   */
  ContentType?: string | undefined;

  /**
   * The MIME type that you want for the inference response. The router passes it to the destination.
   *
   * @public
   */
  Accept?: string | undefined;

  /**
   * An identifier for the inference request. The router passes it to the destination.
   *
   * @public
   */
  InferenceId?: string | undefined;

  /**
   * An optional, stable identifier that serves as a routing hint for prefix-aware routing. The router passes it to the destination that
   * serves the request. Within that destination, requests with the same prefix and the same identifier go to the same instance. If requests
   * from different applications might have the same prompt prefix, set a different identifier for each application to differentiate their
   * routing decisions.
   *
   * Applies only to destination endpoints configured with a `RoutingStrategy` of `PREFIX_AWARE`.
   *
   * @public
   */
  PrefixAwareId?: string | undefined;

  /**
   * Provides additional information about the inference request. The value is an opaque string that the router passes, unchanged, to the
   * model container of the destination that serves the request. The value can contain up to 1,024 visible US-ASCII characters.
   *
   * @public
   */
  CustomAttributes?: string | undefined;

  /**
   * The input data for the inference, in the format that your model expects. The body can't be empty.
   *
   * @public
   */
  Body: Uint8Array | undefined;
}

/**
 * @public
 */
export interface InvokeInferenceRouterOutput {
  /**
   * The inference that the model returned.
   *
   * @public
   */
  Body?: Uint8Array | undefined;

  /**
   * The MIME type of the inference returned in the response body.
   *
   * @public
   */
  ContentType?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the endpoint or inference component that served the request.
   *
   * @public
   */
  InvokedRoutedResourceArn?: string | undefined;

  /**
   * The reason that the router chose the destination that served the request. Possible values:
   *
   * - `local-preferred` – The destination is a healthy destination in the router's Region.
   * - `capacity-available` – No destination in the router's Region could take the request, and two or more destinations in other Regions
   *   could.
   * - `only-healthy` – No destination in the router's Region could take the request, and exactly one destination in another Region could.
   * - `failover` – The router moved the request away from destinations in its Region because they were overloaded or returning errors. You
   *   also see this value when the router can't assess destination health, and when no destination is healthy and the router tries one
   *   anyway.
   *
   * @public
   */
  RoutingReason?: string | undefined;

  /**
   * The production variant of the destination endpoint that served the request.
   *
   * @public
   */
  InvokedProductionVariant?: string | undefined;

  /**
   * Provides additional information in the response about the inference. This is the value that the model container of the destination
   * returned, unchanged.
   *
   * @public
   */
  CustomAttributes?: string | undefined;
}

/**
 * @public
 */
export interface InvokeInferenceRouterAsyncInput {
  /**
   * The name of the inference router to invoke.
   *
   * @public
   */
  InferenceRouterName: string | undefined;

  /**
   * The name of the routing target in the inference router. The routing target must be configured for asynchronous inference.
   *
   * @public
   */
  RoutingTargetName: string | undefined;

  /**
   * The MIME type of the input data in Amazon S3. The router passes it to the destination.
   *
   * @public
   */
  ContentType?: string | undefined;

  /**
   * The MIME type that you want for the inference response. The router passes it to the destination.
   *
   * @public
   */
  Accept?: string | undefined;

  /**
   * Provides additional information about the inference request. The value is an opaque string that the router passes, unchanged, to the
   * model container of the destination that serves the request. The value can contain up to 1,024 visible US-ASCII characters.
   *
   * @public
   */
  CustomAttributes?: string | undefined;

  /**
   * An identifier for the inference request. If you don't provide one, SageMaker AI generates one and returns it in the response.
   *
   * @public
   */
  InferenceId?: string | undefined;

  /**
   * The Amazon S3 URI of the object that contains the input data for the inference. The bucket must be in the inference router's Amazon Web
   * Services Region and owned by the router's account. The destination endpoint's execution role reads the object, and the destination's
   * asynchronous inference limits apply to it.
   *
   * @public
   */
  InputLocation: string | undefined;

  /**
   * The path extension that is appended to the routing target's Amazon S3 output path where the inference response is stored.
   *
   * @public
   */
  S3OutputPathExtension?: string | undefined;

  /**
   * The file name of the inference response stored in Amazon S3. If you don't provide one, SageMaker AI generates one.
   *
   * @public
   */
  Filename?: string | undefined;

  /**
   * The time to live of the request, in seconds, measured from when the router accepts it. If no destination starts the request in this
   * time, the request fails. The default is 21,600 seconds (6 hours).
   *
   * @public
   */
  RequestTTLSeconds?: number | undefined;

  /**
   * The maximum time, in seconds, that a destination can spend processing the request before the request is marked as expired. The default
   * is 900 seconds (15 minutes).
   *
   * @public
   */
  InvocationTimeoutSeconds?: number | undefined;
}

/**
 * @public
 */
export interface InvokeInferenceRouterAsyncOutput {
  /**
   * The identifier for the inference request. This is the `InferenceId` that you provided, or the one that SageMaker AI generated.
   *
   * @public
   */
  InferenceId?: string | undefined;

  /**
   * The Amazon S3 URI where the inference response is written. The location doesn't change if the router moves the request to another
   * destination.
   *
   * @public
   */
  OutputLocation?: string | undefined;

  /**
   * The Amazon S3 URI where the failure details are written if the inference fails.
   *
   * @public
   */
  FailureLocation?: string | undefined;
}
