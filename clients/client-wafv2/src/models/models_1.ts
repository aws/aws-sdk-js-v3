// smithy-typescript generated code
import type {
  AnalyticsConfig,
  ApplicationConfig,
  AssociationConfig,
  CaptchaConfig,
  ChallengeConfig,
  CustomResponseBody,
  DataProtectionConfig,
  DefaultAction,
  FirewallManagerRuleGroup,
  MonetizationConfig,
  OnSourceDDoSProtectionConfig,
  Rule,
  RuleGroup,
  VisibilityConfig,
} from "./models_0";

/**
 * @public
 */
export interface GetRuleGroupResponse {
  /**
   * @public
   */
  RuleGroup?: RuleGroup | undefined;

  /**
   * A token used for optimistic locking. WAF returns a token to your `get` and `list` requests, to mark the state of the entity at the time
   * of the request. To make changes to the entity associated with the token, you provide the token to operations like `update` and
   * `delete`. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been
   * made, the update fails with a `WAFOptimisticLockException`. If this happens, perform another `get`, and use the new token returned by
   * that operation.
   *
   * @public
   */
  LockToken?: string | undefined;
}

/**
 * A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has a statement that defines what to look
 * for in web requests and an action that WAF applies to requests that match the statement. In the web ACL, you assign a default action to
 * take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types
 * Rule, RuleGroup, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The
 * resource types include Amazon CloudFront distribution, Amazon API Gateway REST API, Application Load Balancer, Elastic Load Balancing
 * for Envoy proxy, AppSync GraphQL API, Amazon Cognito user pool, App Runner service, Amplify application, Amazon Web Services Amplify
 * Gen 3 application, Amazon Web Services Verified Access instance, and Amazon Bedrock AgentCore Gateway.
 *
 * @public
 */
export interface WebACL {
  /**
   * The name of the web ACL. You cannot change the name of a web ACL after you create it.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A unique identifier for the `WebACL`. This ID is returned in the responses to create and list commands. You use this ID to do things
   * like get, update, and delete a `WebACL`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the web ACL that you want to associate with the resource.
   *
   * @public
   */
  ARN: string | undefined;

  /**
   * The action to perform if none of the `Rules` contained in the `WebACL` match.
   *
   * @public
   */
  DefaultAction: DefaultAction | undefined;

  /**
   * A description of the web ACL that helps with identification.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The Rule statements used to identify the web requests that you want to manage. Each rule includes one top-level statement that WAF uses
   * to identify matching web requests, and parameters that govern how WAF handles them.
   *
   * @public
   */
  Rules?: Rule[] | undefined;

  /**
   * Defines and enables Amazon CloudWatch metrics and web request sample collection.
   *
   * @public
   */
  VisibilityConfig: VisibilityConfig | undefined;

  /**
   * Specifies data protection to apply to the web request data for the web ACL. This is a web ACL level data protection option.
   *
   * The data protection that you configure for the web ACL alters the data that's available for any other data collection activity,
   * including your WAF logging destinations, web ACL request sampling, and Amazon Security Lake data collection and management. Your other
   * option for data protection is in the logging configuration, which only affects logging.
   *
   * @public
   */
  DataProtectionConfig?: DataProtectionConfig | undefined;

  /**
   * The web ACL capacity units (WCUs) currently being used by this web ACL.
   *
   * WAF uses WCUs to calculate and control the operating resources that are used to run your rules, rule groups, and web ACLs. WAF
   * calculates capacity differently for each rule type, to reflect the relative cost of each rule. Simple rules that cost little to run use
   * fewer WCUs than more complex rules that use more processing power. Rule group capacity is fixed at creation, which helps users plan
   * their web ACL WCU usage when they use a rule group. For more information, see [WAF web ACL capacity units
   * (WCU)](https://docs.aws.amazon.com/waf/latest/developerguide/aws-waf-capacity-units.html) in the *WAF Developer Guide*.
   *
   * @public
   */
  Capacity?: number | undefined;

  /**
   * The first set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule
   * group references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized after these.
   *
   * In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and
   * a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative
   * processing order.
   *
   * @public
   */
  PreProcessFirewallManagerRuleGroups?: FirewallManagerRuleGroup[] | undefined;

  /**
   * The last set of rules for WAF to process in the web ACL. This is defined in an Firewall Manager WAF policy and contains only rule group
   * references. You can't alter these. Any rules and rule groups that you define for the web ACL are prioritized before these.
   *
   * In the Firewall Manager WAF policy, the Firewall Manager administrator can define a set of rule groups to run first in the web ACL and
   * a set of rule groups to run last. Within each set, the administrator prioritizes the rule groups, to determine their relative
   * processing order.
   *
   * @public
   */
  PostProcessFirewallManagerRuleGroups?: FirewallManagerRuleGroup[] | undefined;

  /**
   * Indicates whether this web ACL was created by Firewall Manager and is being managed by Firewall Manager. If true, then only Firewall
   * Manager can delete the web ACL or any Firewall Manager rule groups in the web ACL. See also the properties
   * `RetrofittedByFirewallManager`, `PreProcessFirewallManagerRuleGroups`, and `PostProcessFirewallManagerRuleGroups`.
   *
   * @public
   */
  ManagedByFirewallManager?: boolean | undefined;

  /**
   * The label namespace prefix for this web ACL. All labels added by rules in this web ACL have this prefix.
   *
   * - The syntax for the label namespace prefix for a web ACL is the following:
   *
   *   `awswaf:<account ID>:webacl:<web ACL name>:`
   * - When a rule with a label matches a web request, WAF adds the fully qualified label to the request. A fully qualified label is made up
   *   of the label namespace from the rule group or web ACL where the rule is defined and the label from the rule, separated by a colon:
   *
   *   `<label namespace>:<label from rule>`
   *
   * @public
   */
  LabelNamespace?: string | undefined;

  /**
   * A map of custom response keys and content bodies. When you create a rule with a block action, you can send a custom response to the web
   * request. You define these for the web ACL, and then use them in the rules and default actions that you define in the web ACL.
   *
   * For information about customizing web requests and responses, see [Customizing web requests and responses in
   * WAF](https://docs.aws.amazon.com/waf/latest/developerguide/waf-custom-request-response.html) in the *WAF Developer Guide*.
   *
   * For information about the limits on count and size for custom request and response settings, see [WAF
   * quotas](https://docs.aws.amazon.com/waf/latest/developerguide/limits.html) in the *WAF Developer Guide*.
   *
   * @public
   */
  CustomResponseBodies?: Record<string, CustomResponseBody> | undefined;

  /**
   * Specifies how WAF should handle `CAPTCHA` evaluations for rules that don't have their own `CaptchaConfig` settings. If you don't
   * specify this, WAF uses its default settings for `CaptchaConfig`.
   *
   * @public
   */
  CaptchaConfig?: CaptchaConfig | undefined;

  /**
   * Specifies how WAF should handle challenge evaluations for rules that don't have their own `ChallengeConfig` settings. If you don't
   * specify this, WAF uses its default settings for `ChallengeConfig`.
   *
   * @public
   */
  ChallengeConfig?: ChallengeConfig | undefined;

  /**
   * Specifies the domains that WAF should accept in a web request token. This enables the use of tokens across multiple protected websites.
   * When WAF provides a token, it uses the domain of the Amazon Web Services resource that the web ACL is protecting. If you don't specify
   * a list of token domains, WAF accepts tokens only for the domain of the protected resource. With a token domain list, WAF accepts the
   * resource's host domain plus all domains in the token domain list, including their prefixed subdomains.
   *
   * @public
   */
  TokenDomains?: string[] | undefined;

  /**
   * Specifies custom configurations for the associations between the web ACL and protected resources.
   *
   * Use this to customize the maximum size of the request body that your protected resources forward to WAF for inspection. You can
   * customize this setting for Application Load Balancer, CloudFront, API Gateway, Amazon Cognito, App Runner, Verified Access, or Elastic
   * Load Balancing for Envoy resources. The default setting is 8 KB (8,192 bytes) for Application Load Balancer and 16 KB (16,384 bytes)
   * for the other resource types.
   *
   * > **Note:** You are charged additional fees when your protected resources forward body sizes that are larger than the default. For more
   * > information, see [WAF Pricing](http://aws.amazon.com/waf/pricing/).
   *
   * For AppSync, the limit is fixed at 8 KB (8,192 bytes).
   *
   * You can also use this to have your CloudFront distributions insert the WAF challenge JavaScript SDK into the HTML responses that they
   * return. For more information, see the `ChallengeJavascriptSdkInjection` setting.
   *
   * @public
   */
  AssociationConfig?: AssociationConfig | undefined;

  /**
   * Indicates whether this web ACL was created by a customer account and then retrofitted by Firewall Manager. If true, then the web ACL is
   * currently being managed by a Firewall Manager WAF policy, and only Firewall Manager can manage any Firewall Manager rule groups in the
   * web ACL. See also the properties `ManagedByFirewallManager`, `PreProcessFirewallManagerRuleGroups`, and
   * `PostProcessFirewallManagerRuleGroups`.
   *
   * @public
   */
  RetrofittedByFirewallManager?: boolean | undefined;

  /**
   * Configures the level of DDoS protection that applies to web ACLs associated with Application Load Balancers.
   *
   * @public
   */
  OnSourceDDoSProtectionConfig?: OnSourceDDoSProtectionConfig | undefined;

  /**
   * Returns a list of `ApplicationAttribute`s.
   *
   * @public
   */
  ApplicationConfig?: ApplicationConfig | undefined;

  /**
   * The monetization configuration for the web ACL. Required when any rule in the web ACL uses the `Monetize` action. Specifies the payment
   * settlement options and currency mode for AI bot monetization.
   *
   * @public
   */
  MonetizationConfig?: MonetizationConfig | undefined;

  /**
   * The security analytics configuration for the web ACL. For more information, see AnalyticsConfig.
   *
   * @public
   */
  AnalyticsConfig?: AnalyticsConfig | undefined;
}

/**
 * @public
 */
export interface GetWebACLForResourceResponse {
  /**
   * The web ACL that is associated with the resource. If there is no associated resource, WAF returns a null web ACL.
   *
   * @public
   */
  WebACL?: WebACL | undefined;
}

/**
 * @public
 */
export interface GetWebACLResponse {
  /**
   * The web ACL specification. You can modify the settings in this web ACL and use it to update this web ACL or create a new one.
   *
   * @public
   */
  WebACL?: WebACL | undefined;

  /**
   * A token used for optimistic locking. WAF returns a token to your `get` and `list` requests, to mark the state of the entity at the time
   * of the request. To make changes to the entity associated with the token, you provide the token to operations like `update` and
   * `delete`. WAF uses the token to ensure that no changes have been made to the entity since you last retrieved it. If a change has been
   * made, the update fails with a `WAFOptimisticLockException`. If this happens, perform another `get`, and use the new token returned by
   * that operation.
   *
   * @public
   */
  LockToken?: string | undefined;

  /**
   * The URL to use in SDK integrations with Amazon Web Services managed rule groups. For example, you can use the integration SDKs with the
   * account takeover prevention managed rule group `AWSManagedRulesATPRuleSet` and the account creation fraud prevention managed rule group
   * `AWSManagedRulesACFPRuleSet`. This is only populated if you are using a rule group in your web ACL that integrates with your
   * applications in this way. For more information, see [WAF client application
   * integration](https://docs.aws.amazon.com/waf/latest/developerguide/waf-application-integration.html) in the *WAF Developer Guide*.
   *
   * @public
   */
  ApplicationIntegrationURL?: string | undefined;
}
