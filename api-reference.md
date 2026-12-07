# Reference

> Source: [AmazonGroundStationClient](src/client.ts)

## Agent

> Source: [Agent](src/resources/agent.ts)

<details>
<summary><code>getAgentConfiguration(request: Agent.GetAgentConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetAgentConfigurationResponse, Agent.GetAgentConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For use by AWS Ground Station Agent and shouldn't be called directly. Gets the latest configuration information for a registered agent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agent.getAgentConfiguration({ agentId: "some example string" });
  // TODO: Handle 'response' of type GetAgentConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Agent.GetAgentConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agent.getAgentConfiguration({ agentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAgentConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>agentId</code> | <code>string</code> | UUID of agent to get configuration information for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agent.getAgentConfiguration(request)`

- **OnSuccess**: <code>[GetAgentConfigurationResponse](src/models/get-agent-configuration-response.ts)</code>
- **OnError**: throws <code>[Agent.GetAgentConfigurationError](src/resources/agent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agent.getAgentConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAgentConfigurationResponse, Agent.GetAgentConfigurationError&gt;</code>, with `result.value` of type <code>[GetAgentConfigurationResponse](src/models/get-agent-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerAgent(request?: Agent.RegisterAgentRequest, options?: RequestOptions): ApiPromise&lt;RegisterAgentResponse, Agent.RegisterAgentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For use by AWS Ground Station Agent and shouldn't be called directly. Registers a new agent with AWS Ground Station.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agent.registerAgent();
  // TODO: Handle 'response' of type RegisterAgentResponse
} catch (err) {
  // TODO: Handle 'err' of type Agent.RegisterAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agent.registerAgent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RegisterAgentResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AgentRequest](src/models/agent-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agent.registerAgent(request)`

- **OnSuccess**: <code>[RegisterAgentResponse](src/models/register-agent-response.ts)</code>
- **OnError**: throws <code>[Agent.RegisterAgentError](src/resources/agent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agent.registerAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RegisterAgentResponse, Agent.RegisterAgentError&gt;</code>, with `result.value` of type <code>[RegisterAgentResponse](src/models/register-agent-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAgentStatus(request: Agent.UpdateAgentStatusRequest, options?: RequestOptions): ApiPromise&lt;UpdateAgentStatusResponse, Agent.UpdateAgentStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For use by AWS Ground Station Agent and shouldn't be called directly. Update the status of the agent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.agent.updateAgentStatus({ agentId: "some example string" });
  // TODO: Handle 'response' of type UpdateAgentStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Agent.UpdateAgentStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.agent.updateAgentStatus({ agentId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAgentStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>agentId</code> | <code>string</code> | UUID of agent to update. |
| <code>body?</code> | <code>[AgentRequestUpdateAgentStatus](src/models/agent-request-update-agent-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.agent.updateAgentStatus(request)`

- **OnSuccess**: <code>[UpdateAgentStatusResponse](src/models/update-agent-status-response.ts)</code>
- **OnError**: throws <code>[Agent.UpdateAgentStatusError](src/resources/agent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.agent.updateAgentStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAgentStatusResponse, Agent.UpdateAgentStatusError&gt;</code>, with `result.value` of type <code>[UpdateAgentStatusResponse](src/models/update-agent-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Config

> Source: [Config](src/resources/config.ts)

<details>
<summary><code>createConfig(request?: Config.CreateConfigRequest, options?: RequestOptions): ApiPromise&lt;ConfigIdResponse, Config.CreateConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Config with the specified configData parameters. Only one type of configData can be specified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.createConfig();
  // TODO: Handle 'response' of type ConfigIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.CreateConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config.createConfig().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfigIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfigRequest](src/models/config-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.createConfig(request)`

- **OnSuccess**: <code>[ConfigIdResponse](src/models/config-id-response.ts)</code>
- **OnError**: throws <code>[Config.CreateConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.createConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfigIdResponse, Config.CreateConfigError&gt;</code>, with `result.value` of type <code>[ConfigIdResponse](src/models/config-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConfig(request: Config.DeleteConfigRequest, options?: RequestOptions): ApiPromise&lt;ConfigIdResponse, Config.DeleteConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Config.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.deleteConfig({
    configId: "some example string",
    configType: ConfigTypeVariantFzpmzj.AntennaDownlink,
  });
  // TODO: Handle 'response' of type ConfigIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.DeleteConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .deleteConfig({ configId: "some example string", configType: ConfigTypeVariantFzpmzj.AntennaDownlink })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfigIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configId</code> | <code>string</code> | UUID of a Config. |
| <code>configType</code> | <code>[ConfigTypeVariantFzpmzj](src/models/config-type-variant-fzpmzj.ts)</code> | Type of a Config. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.deleteConfig(request)`

- **OnSuccess**: <code>[ConfigIdResponse](src/models/config-id-response.ts)</code>
- **OnError**: throws <code>[Config.DeleteConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.deleteConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfigIdResponse, Config.DeleteConfigError&gt;</code>, with `result.value` of type <code>[ConfigIdResponse](src/models/config-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getConfig(request: Config.GetConfigRequest, options?: RequestOptions): ApiPromise&lt;GetConfigResponse, Config.GetConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Config information. Only one Config response can be returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.getConfig({
    configId: "some example string",
    configType: ConfigTypeVariantFzpmzj.AntennaDownlink,
  });
  // TODO: Handle 'response' of type GetConfigResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.GetConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .getConfig({ configId: "some example string", configType: ConfigTypeVariantFzpmzj.AntennaDownlink })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfigResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configId</code> | <code>string</code> | UUID of a Config. |
| <code>configType</code> | <code>[ConfigTypeVariantFzpmzj](src/models/config-type-variant-fzpmzj.ts)</code> | Type of a Config. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.getConfig(request)`

- **OnSuccess**: <code>[GetConfigResponse](src/models/get-config-response.ts)</code>
- **OnError**: throws <code>[Config.GetConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.getConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfigResponse, Config.GetConfigError&gt;</code>, with `result.value` of type <code>[GetConfigResponse](src/models/get-config-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConfigs(request?: Config.ListConfigsRequest, options?: RequestOptions): ApiPromise&lt;ListConfigsResponse, Config.ListConfigsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of Config objects.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.listConfigs();
  // TODO: Handle 'response' of type ListConfigsResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.ListConfigsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config.listConfigs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConfigsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of Configs returned. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the request of a previous ListConfigs call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.listConfigs(request)`

- **OnSuccess**: <code>[ListConfigsResponse](src/models/list-configs-response.ts)</code>
- **OnError**: throws <code>[Config.ListConfigsError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.listConfigs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConfigsResponse, Config.ListConfigsError&gt;</code>, with `result.value` of type <code>[ListConfigsResponse](src/models/list-configs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfig(request: Config.UpdateConfigRequest, options?: RequestOptions): ApiPromise&lt;ConfigIdResponse, Config.UpdateConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Config used when scheduling contacts. Updating a Config will not update the execution parameters for existing future contacts scheduled with this Config.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.config.updateConfig({
    configId: "some example string",
    configType: ConfigTypeVariantFzpmzj.AntennaDownlink,
  });
  // TODO: Handle 'response' of type ConfigIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Config.UpdateConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.config
  .updateConfig({ configId: "some example string", configType: ConfigTypeVariantFzpmzj.AntennaDownlink })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ConfigIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>configId</code> | <code>string</code> | UUID of a Config. |
| <code>configType</code> | <code>[ConfigTypeVariantFzpmzj](src/models/config-type-variant-fzpmzj.ts)</code> | Type of a Config. |
| <code>body?</code> | <code>[ConfigRequestUpdateConfig](src/models/config-request-update-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.config.updateConfig(request)`

- **OnSuccess**: <code>[ConfigIdResponse](src/models/config-id-response.ts)</code>
- **OnError**: throws <code>[Config.UpdateConfigError](src/resources/config.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.config.updateConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ConfigIdResponse, Config.UpdateConfigError&gt;</code>, with `result.value` of type <code>[ConfigIdResponse](src/models/config-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contact

> Source: [Contact](src/resources/contact.ts)

<details>
<summary><code>cancelContact(request: Contact.CancelContactRequest, options?: RequestOptions): ApiPromise&lt;ContactIdResponse, Contact.CancelContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels or stops a contact with a specified contact ID based on its position in the contact lifecycle. For contacts that: Have yet to start, the contact will be cancelled. Have started but have yet to finish, the contact will be stopped.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contact.cancelContact({ contactId: "some example string" });
  // TODO: Handle 'response' of type ContactIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Contact.CancelContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contact.cancelContact({ contactId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | UUID of a contact. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contact.cancelContact(request)`

- **OnSuccess**: <code>[ContactIdResponse](src/models/contact-id-response.ts)</code>
- **OnError**: throws <code>[Contact.CancelContactError](src/resources/contact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contact.cancelContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactIdResponse, Contact.CancelContactError&gt;</code>, with `result.value` of type <code>[ContactIdResponse](src/models/contact-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeContact(request: Contact.DescribeContactRequest, options?: RequestOptions): ApiPromise&lt;DescribeContactResponse, Contact.DescribeContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an existing contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contact.describeContact({ contactId: "some example string" });
  // TODO: Handle 'response' of type DescribeContactResponse
} catch (err) {
  // TODO: Handle 'err' of type Contact.DescribeContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contact.describeContact({ contactId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeContactResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | UUID of a contact. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contact.describeContact(request)`

- **OnSuccess**: <code>[DescribeContactResponse](src/models/describe-contact-response.ts)</code>
- **OnError**: throws <code>[Contact.DescribeContactError](src/resources/contact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contact.describeContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeContactResponse, Contact.DescribeContactError&gt;</code>, with `result.value` of type <code>[DescribeContactResponse](src/models/describe-contact-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContacts(request?: Contact.ListContactsRequest, options?: RequestOptions): ApiPromise&lt;ListContactsResponse, Contact.ListContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of contacts. If statusList contains AVAILABLE, the request must include groundStation, missionprofileArn, and satelliteArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contact.listContacts();
  // TODO: Handle 'response' of type ListContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contact.ListContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contact.listContacts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactsRequest](src/models/contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contact.listContacts(request)`

- **OnSuccess**: <code>[ListContactsResponse](src/models/list-contacts-response.ts)</code>
- **OnError**: throws <code>[Contact.ListContactsError](src/resources/contact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contact.listContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListContactsResponse, Contact.ListContactsError&gt;</code>, with `result.value` of type <code>[ListContactsResponse](src/models/list-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reserveContact(request?: Contact.ReserveContactRequest, options?: RequestOptions): ApiPromise&lt;ContactIdResponse, Contact.ReserveContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reserves a contact using specified parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contact.reserveContact();
  // TODO: Handle 'response' of type ContactIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Contact.ReserveContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contact.reserveContact().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ContactIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactRequest](src/models/contact-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contact.reserveContact(request)`

- **OnSuccess**: <code>[ContactIdResponse](src/models/contact-id-response.ts)</code>
- **OnError**: throws <code>[Contact.ReserveContactError](src/resources/contact.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contact.reserveContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ContactIdResponse, Contact.ReserveContactError&gt;</code>, with `result.value` of type <code>[ContactIdResponse](src/models/contact-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Contacts

> Source: [Contacts](src/resources/contacts.ts)

<details>
<summary><code>listContacts2(request?: Contacts.ListContacts2Request, options?: RequestOptions): ApiPromise&lt;ListContactsResponse, Contacts.ListContacts2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of contacts. If statusList contains AVAILABLE, the request must include groundStation, missionprofileArn, and satelliteArn.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.contacts.listContacts2();
  // TODO: Handle 'response' of type ListContactsResponse
} catch (err) {
  // TODO: Handle 'err' of type Contacts.ListContacts2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contacts.listContacts2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListContactsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ContactsRequest](src/models/contacts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contacts.listContacts2(request)`

- **OnSuccess**: <code>[ListContactsResponse](src/models/list-contacts-response.ts)</code>
- **OnError**: throws <code>[Contacts.ListContacts2Error](src/resources/contacts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contacts.listContacts2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListContactsResponse, Contacts.ListContacts2Error&gt;</code>, with `result.value` of type <code>[ListContactsResponse](src/models/list-contacts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataflowEndpointGroup

> Source: [DataflowEndpointGroup](src/resources/dataflow-endpoint-group.ts)

<details>
<summary><code>createDataflowEndpointGroup(request?: DataflowEndpointGroup.CreateDataflowEndpointGroupRequest, options?: RequestOptions): ApiPromise&lt;DataflowEndpointGroupIdResponse, DataflowEndpointGroup.CreateDataflowEndpointGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a DataflowEndpoint group containing the specified list of DataflowEndpoint objects. The name field in each endpoint is used in your mission profile DataflowEndpointConfig to specify which endpoints to use during a contact. When a contact uses multiple DataflowEndpointConfig objects, each Config must match a DataflowEndpoint in the same group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataflowEndpointGroup.createDataflowEndpointGroup();
  // TODO: Handle 'response' of type DataflowEndpointGroupIdResponse
} catch (err) {
  // TODO: Handle 'err' of type DataflowEndpointGroup.CreateDataflowEndpointGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataflowEndpointGroup.createDataflowEndpointGroup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DataflowEndpointGroupIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DataflowEndpointGroupRequest](src/models/dataflow-endpoint-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataflowEndpointGroup.createDataflowEndpointGroup(request)`

- **OnSuccess**: <code>[DataflowEndpointGroupIdResponse](src/models/dataflow-endpoint-group-id-response.ts)</code>
- **OnError**: throws <code>[DataflowEndpointGroup.CreateDataflowEndpointGroupError](src/resources/dataflow-endpoint-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataflowEndpointGroup.createDataflowEndpointGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DataflowEndpointGroupIdResponse, DataflowEndpointGroup.CreateDataflowEndpointGroupError&gt;</code>, with `result.value` of type <code>[DataflowEndpointGroupIdResponse](src/models/dataflow-endpoint-group-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataflowEndpointGroup(request: DataflowEndpointGroup.DeleteDataflowEndpointGroupRequest, options?: RequestOptions): ApiPromise&lt;DataflowEndpointGroupIdResponse, DataflowEndpointGroup.DeleteDataflowEndpointGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a dataflow endpoint group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataflowEndpointGroup.deleteDataflowEndpointGroup({
    dataflowEndpointGroupId: "some example string",
  });
  // TODO: Handle 'response' of type DataflowEndpointGroupIdResponse
} catch (err) {
  // TODO: Handle 'err' of type DataflowEndpointGroup.DeleteDataflowEndpointGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataflowEndpointGroup
  .deleteDataflowEndpointGroup({ dataflowEndpointGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DataflowEndpointGroupIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataflowEndpointGroupId</code> | <code>string</code> | UUID of a dataflow endpoint group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataflowEndpointGroup.deleteDataflowEndpointGroup(request)`

- **OnSuccess**: <code>[DataflowEndpointGroupIdResponse](src/models/dataflow-endpoint-group-id-response.ts)</code>
- **OnError**: throws <code>[DataflowEndpointGroup.DeleteDataflowEndpointGroupError](src/resources/dataflow-endpoint-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataflowEndpointGroup.deleteDataflowEndpointGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DataflowEndpointGroupIdResponse, DataflowEndpointGroup.DeleteDataflowEndpointGroupError&gt;</code>, with `result.value` of type <code>[DataflowEndpointGroupIdResponse](src/models/dataflow-endpoint-group-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataflowEndpointGroup(request: DataflowEndpointGroup.GetDataflowEndpointGroupRequest, options?: RequestOptions): ApiPromise&lt;GetDataflowEndpointGroupResponse, DataflowEndpointGroup.GetDataflowEndpointGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the dataflow endpoint group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataflowEndpointGroup.getDataflowEndpointGroup({
    dataflowEndpointGroupId: "some example string",
  });
  // TODO: Handle 'response' of type GetDataflowEndpointGroupResponse
} catch (err) {
  // TODO: Handle 'err' of type DataflowEndpointGroup.GetDataflowEndpointGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataflowEndpointGroup
  .getDataflowEndpointGroup({ dataflowEndpointGroupId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDataflowEndpointGroupResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dataflowEndpointGroupId</code> | <code>string</code> | UUID of a dataflow endpoint group. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataflowEndpointGroup.getDataflowEndpointGroup(request)`

- **OnSuccess**: <code>[GetDataflowEndpointGroupResponse](src/models/get-dataflow-endpoint-group-response.ts)</code>
- **OnError**: throws <code>[DataflowEndpointGroup.GetDataflowEndpointGroupError](src/resources/dataflow-endpoint-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataflowEndpointGroup.getDataflowEndpointGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDataflowEndpointGroupResponse, DataflowEndpointGroup.GetDataflowEndpointGroupError&gt;</code>, with `result.value` of type <code>[GetDataflowEndpointGroupResponse](src/models/get-dataflow-endpoint-group-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDataflowEndpointGroups(request?: DataflowEndpointGroup.ListDataflowEndpointGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListDataflowEndpointGroupsResponse, DataflowEndpointGroup.ListDataflowEndpointGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of DataflowEndpoint groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataflowEndpointGroup.listDataflowEndpointGroups();
  // TODO: Handle 'response' of type ListDataflowEndpointGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataflowEndpointGroup.ListDataflowEndpointGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataflowEndpointGroup.listDataflowEndpointGroups().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDataflowEndpointGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of dataflow endpoint groups returned. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the request of a previous ListDataflowEndpointGroups call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataflowEndpointGroup.listDataflowEndpointGroups(request)`

- **OnSuccess**: <code>[ListDataflowEndpointGroupsResponse](src/models/list-dataflow-endpoint-groups-response.ts)</code>
- **OnError**: throws <code>[DataflowEndpointGroup.ListDataflowEndpointGroupsError](src/resources/dataflow-endpoint-group.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataflowEndpointGroup.listDataflowEndpointGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDataflowEndpointGroupsResponse, DataflowEndpointGroup.ListDataflowEndpointGroupsError&gt;</code>, with `result.value` of type <code>[ListDataflowEndpointGroupsResponse](src/models/list-dataflow-endpoint-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ephemerides

> Source: [Ephemerides](src/resources/ephemerides.ts)

<details>
<summary><code>listEphemerides(request?: Ephemerides.ListEphemeridesRequest, options?: RequestOptions): ApiPromise&lt;ListEphemeridesResponse, Ephemerides.ListEphemeridesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List your existing ephemerides.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ephemerides.listEphemerides();
  // TODO: Handle 'response' of type ListEphemeridesResponse
} catch (err) {
  // TODO: Handle 'err' of type Ephemerides.ListEphemeridesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ephemerides.listEphemerides().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEphemeridesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of ephemerides to return. |
| <code>nextToken?</code> | <code>string</code> | Pagination token. |
| <code>body?</code> | <code>[EphemeridesRequest](src/models/ephemerides-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ephemerides.listEphemerides(request)`

- **OnSuccess**: <code>[ListEphemeridesResponse](src/models/list-ephemerides-response.ts)</code>
- **OnError**: throws <code>[Ephemerides.ListEphemeridesError](src/resources/ephemerides.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ephemerides.listEphemerides(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEphemeridesResponse, Ephemerides.ListEphemeridesError&gt;</code>, with `result.value` of type <code>[ListEphemeridesResponse](src/models/list-ephemerides-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ephemeris

> Source: [Ephemeris](src/resources/ephemeris.ts)

<details>
<summary><code>createEphemeris(request?: Ephemeris.CreateEphemerisRequest, options?: RequestOptions): ApiPromise&lt;EphemerisIdResponse, Ephemeris.CreateEphemerisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create an ephemeris with your specified EphemerisData.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ephemeris.createEphemeris();
  // TODO: Handle 'response' of type EphemerisIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Ephemeris.CreateEphemerisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ephemeris.createEphemeris().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EphemerisIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EphemerisRequest](src/models/ephemeris-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ephemeris.createEphemeris(request)`

- **OnSuccess**: <code>[EphemerisIdResponse](src/models/ephemeris-id-response.ts)</code>
- **OnError**: throws <code>[Ephemeris.CreateEphemerisError](src/resources/ephemeris.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ephemeris.createEphemeris(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EphemerisIdResponse, Ephemeris.CreateEphemerisError&gt;</code>, with `result.value` of type <code>[EphemerisIdResponse](src/models/ephemeris-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEphemeris(request: Ephemeris.DeleteEphemerisRequest, options?: RequestOptions): ApiPromise&lt;EphemerisIdResponse, Ephemeris.DeleteEphemerisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an ephemeris.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ephemeris.deleteEphemeris({ ephemerisId: "some example string" });
  // TODO: Handle 'response' of type EphemerisIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Ephemeris.DeleteEphemerisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ephemeris.deleteEphemeris({ ephemerisId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EphemerisIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ephemerisId</code> | <code>string</code> | The AWS Ground Station ephemeris ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ephemeris.deleteEphemeris(request)`

- **OnSuccess**: <code>[EphemerisIdResponse](src/models/ephemeris-id-response.ts)</code>
- **OnError**: throws <code>[Ephemeris.DeleteEphemerisError](src/resources/ephemeris.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ephemeris.deleteEphemeris(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EphemerisIdResponse, Ephemeris.DeleteEphemerisError&gt;</code>, with `result.value` of type <code>[EphemerisIdResponse](src/models/ephemeris-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEphemeris(request: Ephemeris.DescribeEphemerisRequest, options?: RequestOptions): ApiPromise&lt;DescribeEphemerisResponse, Ephemeris.DescribeEphemerisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve information about an existing ephemeris.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ephemeris.describeEphemeris({ ephemerisId: "some example string" });
  // TODO: Handle 'response' of type DescribeEphemerisResponse
} catch (err) {
  // TODO: Handle 'err' of type Ephemeris.DescribeEphemerisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ephemeris.describeEphemeris({ ephemerisId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeEphemerisResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ephemerisId</code> | <code>string</code> | The AWS Ground Station ephemeris ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ephemeris.describeEphemeris(request)`

- **OnSuccess**: <code>[DescribeEphemerisResponse](src/models/describe-ephemeris-response.ts)</code>
- **OnError**: throws <code>[Ephemeris.DescribeEphemerisError](src/resources/ephemeris.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ephemeris.describeEphemeris(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeEphemerisResponse, Ephemeris.DescribeEphemerisError&gt;</code>, with `result.value` of type <code>[DescribeEphemerisResponse](src/models/describe-ephemeris-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEphemeris(request: Ephemeris.UpdateEphemerisRequest, options?: RequestOptions): ApiPromise&lt;EphemerisIdResponse, Ephemeris.UpdateEphemerisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update an existing ephemeris.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ephemeris.updateEphemeris({ ephemerisId: "some example string" });
  // TODO: Handle 'response' of type EphemerisIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Ephemeris.UpdateEphemerisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ephemeris.updateEphemeris({ ephemerisId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EphemerisIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>ephemerisId</code> | <code>string</code> | The AWS Ground Station ephemeris ID. |
| <code>body?</code> | <code>[EphemerisRequestUpdateEphemeris](src/models/ephemeris-request-update-ephemeris.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ephemeris.updateEphemeris(request)`

- **OnSuccess**: <code>[EphemerisIdResponse](src/models/ephemeris-id-response.ts)</code>
- **OnError**: throws <code>[Ephemeris.UpdateEphemerisError](src/resources/ephemeris.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ephemeris.updateEphemeris(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EphemerisIdResponse, Ephemeris.UpdateEphemerisError&gt;</code>, with `result.value` of type <code>[EphemerisIdResponse](src/models/ephemeris-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Groundstation

> Source: [Groundstation](src/resources/groundstation.ts)

<details>
<summary><code>listGroundStations(request?: Groundstation.ListGroundStationsRequest, options?: RequestOptions): ApiPromise&lt;ListGroundStationsResponse, Groundstation.ListGroundStationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of ground stations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groundstation.listGroundStations();
  // TODO: Handle 'response' of type ListGroundStationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Groundstation.ListGroundStationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groundstation.listGroundStations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroundStationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>satelliteId?</code> | <code>string</code> | Satellite ID to retrieve on-boarded ground stations. |
| <code>maxResults?</code> | <code>number</code> | Maximum number of ground stations returned. |
| <code>nextToken?</code> | <code>string</code> | Next token that can be supplied in the next call to get the next page of ground stations. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groundstation.listGroundStations(request)`

- **OnSuccess**: <code>[ListGroundStationsResponse](src/models/list-ground-stations-response.ts)</code>
- **OnError**: throws <code>[Groundstation.ListGroundStationsError](src/resources/groundstation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groundstation.listGroundStations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroundStationsResponse, Groundstation.ListGroundStationsError&gt;</code>, with `result.value` of type <code>[ListGroundStationsResponse](src/models/list-ground-stations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MinuteUsage

> Source: [MinuteUsage](src/resources/minute-usage.ts)

<details>
<summary><code>getMinuteUsage(request?: MinuteUsage.GetMinuteUsageRequest, options?: RequestOptions): ApiPromise&lt;GetMinuteUsageResponse, MinuteUsage.GetMinuteUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the number of reserved minutes used by account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.minuteUsage.getMinuteUsage();
  // TODO: Handle 'response' of type GetMinuteUsageResponse
} catch (err) {
  // TODO: Handle 'err' of type MinuteUsage.GetMinuteUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.minuteUsage.getMinuteUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMinuteUsageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MinuteUsageRequest](src/models/minute-usage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.minuteUsage.getMinuteUsage(request)`

- **OnSuccess**: <code>[GetMinuteUsageResponse](src/models/get-minute-usage-response.ts)</code>
- **OnError**: throws <code>[MinuteUsage.GetMinuteUsageError](src/resources/minute-usage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.minuteUsage.getMinuteUsage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMinuteUsageResponse, MinuteUsage.GetMinuteUsageError&gt;</code>, with `result.value` of type <code>[GetMinuteUsageResponse](src/models/get-minute-usage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Missionprofile

> Source: [Missionprofile](src/resources/missionprofile.ts)

<details>
<summary><code>createMissionProfile(request?: Missionprofile.CreateMissionProfileRequest, options?: RequestOptions): ApiPromise&lt;MissionProfileIdResponse, Missionprofile.CreateMissionProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a mission profile. dataflowEdges is a list of lists of strings. Each lower level list of strings has two elements: a from ARN and a to ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.missionprofile.createMissionProfile();
  // TODO: Handle 'response' of type MissionProfileIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Missionprofile.CreateMissionProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.missionprofile.createMissionProfile().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MissionProfileIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MissionprofileRequest](src/models/missionprofile-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.missionprofile.createMissionProfile(request)`

- **OnSuccess**: <code>[MissionProfileIdResponse](src/models/mission-profile-id-response.ts)</code>
- **OnError**: throws <code>[Missionprofile.CreateMissionProfileError](src/resources/missionprofile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.missionprofile.createMissionProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MissionProfileIdResponse, Missionprofile.CreateMissionProfileError&gt;</code>, with `result.value` of type <code>[MissionProfileIdResponse](src/models/mission-profile-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMissionProfile(request: Missionprofile.DeleteMissionProfileRequest, options?: RequestOptions): ApiPromise&lt;MissionProfileIdResponse, Missionprofile.DeleteMissionProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a mission profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.missionprofile.deleteMissionProfile({
    missionProfileId: "some example string",
  });
  // TODO: Handle 'response' of type MissionProfileIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Missionprofile.DeleteMissionProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.missionprofile
  .deleteMissionProfile({ missionProfileId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MissionProfileIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>missionProfileId</code> | <code>string</code> | UUID of a mission profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.missionprofile.deleteMissionProfile(request)`

- **OnSuccess**: <code>[MissionProfileIdResponse](src/models/mission-profile-id-response.ts)</code>
- **OnError**: throws <code>[Missionprofile.DeleteMissionProfileError](src/resources/missionprofile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.missionprofile.deleteMissionProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MissionProfileIdResponse, Missionprofile.DeleteMissionProfileError&gt;</code>, with `result.value` of type <code>[MissionProfileIdResponse](src/models/mission-profile-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMissionProfile(request: Missionprofile.GetMissionProfileRequest, options?: RequestOptions): ApiPromise&lt;GetMissionProfileResponse, Missionprofile.GetMissionProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a mission profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.missionprofile.getMissionProfile({ missionProfileId: "some example string" });
  // TODO: Handle 'response' of type GetMissionProfileResponse
} catch (err) {
  // TODO: Handle 'err' of type Missionprofile.GetMissionProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.missionprofile
  .getMissionProfile({ missionProfileId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMissionProfileResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>missionProfileId</code> | <code>string</code> | UUID of a mission profile. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.missionprofile.getMissionProfile(request)`

- **OnSuccess**: <code>[GetMissionProfileResponse](src/models/get-mission-profile-response.ts)</code>
- **OnError**: throws <code>[Missionprofile.GetMissionProfileError](src/resources/missionprofile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.missionprofile.getMissionProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMissionProfileResponse, Missionprofile.GetMissionProfileError&gt;</code>, with `result.value` of type <code>[GetMissionProfileResponse](src/models/get-mission-profile-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMissionProfiles(request?: Missionprofile.ListMissionProfilesRequest, options?: RequestOptions): ApiPromise&lt;ListMissionProfilesResponse, Missionprofile.ListMissionProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of mission profiles.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.missionprofile.listMissionProfiles();
  // TODO: Handle 'response' of type ListMissionProfilesResponse
} catch (err) {
  // TODO: Handle 'err' of type Missionprofile.ListMissionProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.missionprofile.listMissionProfiles().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMissionProfilesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of mission profiles returned. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the request of a previous ListMissionProfiles call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.missionprofile.listMissionProfiles(request)`

- **OnSuccess**: <code>[ListMissionProfilesResponse](src/models/list-mission-profiles-response.ts)</code>
- **OnError**: throws <code>[Missionprofile.ListMissionProfilesError](src/resources/missionprofile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.missionprofile.listMissionProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMissionProfilesResponse, Missionprofile.ListMissionProfilesError&gt;</code>, with `result.value` of type <code>[ListMissionProfilesResponse](src/models/list-mission-profiles-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateMissionProfile(request: Missionprofile.UpdateMissionProfileRequest, options?: RequestOptions): ApiPromise&lt;MissionProfileIdResponse, Missionprofile.UpdateMissionProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a mission profile. Updating a mission profile will not update the execution parameters for existing future contacts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.missionprofile.updateMissionProfile({
    missionProfileId: "some example string",
  });
  // TODO: Handle 'response' of type MissionProfileIdResponse
} catch (err) {
  // TODO: Handle 'err' of type Missionprofile.UpdateMissionProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.missionprofile
  .updateMissionProfile({ missionProfileId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MissionProfileIdResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>missionProfileId</code> | <code>string</code> | UUID of a mission profile. |
| <code>body?</code> | <code>[MissionprofileRequestUpdateMissionProfile](src/models/missionprofile-request-update-mission-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.missionprofile.updateMissionProfile(request)`

- **OnSuccess**: <code>[MissionProfileIdResponse](src/models/mission-profile-id-response.ts)</code>
- **OnError**: throws <code>[Missionprofile.UpdateMissionProfileError](src/resources/missionprofile.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.missionprofile.updateMissionProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MissionProfileIdResponse, Missionprofile.UpdateMissionProfileError&gt;</code>, with `result.value` of type <code>[MissionProfileIdResponse](src/models/mission-profile-id-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createDataflowEndpointGroupV2(request?: Operations.CreateDataflowEndpointGroupV2Request, options?: RequestOptions): ApiPromise&lt;CreateDataflowEndpointGroupV2Response, Operations.CreateDataflowEndpointGroupV2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a DataflowEndpoint group containing the specified list of Ground Station Agent based endpoints. The name field in each endpoint is used in your mission profile DataflowEndpointConfig to specify which endpoints to use during a contact. When a contact uses multiple DataflowEndpointConfig objects, each Config must match a DataflowEndpoint in the same group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createDataflowEndpointGroupV2();
  // TODO: Handle 'response' of type CreateDataflowEndpointGroupV2Response
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateDataflowEndpointGroupV2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createDataflowEndpointGroupV2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDataflowEndpointGroupV2Response
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DataflowEndpointGroupV2Request](src/models/dataflow-endpoint-group-v2-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createDataflowEndpointGroupV2(request)`

- **OnSuccess**: <code>[CreateDataflowEndpointGroupV2Response](src/models/create-dataflow-endpoint-group-v2-response.ts)</code>
- **OnError**: throws <code>[Operations.CreateDataflowEndpointGroupV2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createDataflowEndpointGroupV2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDataflowEndpointGroupV2Response, Operations.CreateDataflowEndpointGroupV2Error&gt;</code>, with `result.value` of type <code>[CreateDataflowEndpointGroupV2Response](src/models/create-dataflow-endpoint-group-v2-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAgentTaskResponseUrl(request: Operations.GetAgentTaskResponseUrlRequest, options?: RequestOptions): ApiPromise&lt;GetAgentTaskResponseUrlResponse, Operations.GetAgentTaskResponseUrlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For use by AWS Ground Station Agent and shouldn't be called directly. Gets a presigned URL for uploading agent task response logs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getAgentTaskResponseUrl({
    agentId: "some example string",
    taskId: "some example string",
  });
  // TODO: Handle 'response' of type GetAgentTaskResponseUrlResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAgentTaskResponseUrlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAgentTaskResponseUrl({ agentId: "some example string", taskId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAgentTaskResponseUrlResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>agentId</code> | <code>string</code> | UUID of agent requesting the response URL. |
| <code>taskId</code> | <code>string</code> | GUID of the agent task for which the response URL is being requested. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAgentTaskResponseUrl(request)`

- **OnSuccess**: <code>[GetAgentTaskResponseUrlResponse](src/models/get-agent-task-response-url-response.ts)</code>
- **OnError**: throws <code>[Operations.GetAgentTaskResponseUrlError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAgentTaskResponseUrl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAgentTaskResponseUrlResponse, Operations.GetAgentTaskResponseUrlError&gt;</code>, with `result.value` of type <code>[GetAgentTaskResponseUrlResponse](src/models/get-agent-task-response-url-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAntennas(request: Operations.ListAntennasRequest, options?: RequestOptions): ApiPromise&lt;ListAntennasResponse, Operations.ListAntennasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of antennas at a specified ground station.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAntennas({ groundStationId: "some example string" });
  // TODO: Handle 'response' of type ListAntennasResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAntennasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAntennas({ groundStationId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAntennasResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groundStationId</code> | <code>string</code> | ID of a ground station. |
| <code>maxResults?</code> | <code>number</code> | Maximum number of antennas returned. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the request of a previous ListAntennas call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAntennas(request)`

- **OnSuccess**: <code>[ListAntennasResponse](src/models/list-antennas-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAntennasError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAntennas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAntennasResponse, Operations.ListAntennasError&gt;</code>, with `result.value` of type <code>[ListAntennasResponse](src/models/list-antennas-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroundStationReservations(request: Operations.ListGroundStationReservationsRequest, options?: RequestOptions): ApiPromise&lt;ListGroundStationReservationsResponse, Operations.ListGroundStationReservationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of reservations for a specified ground station.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listGroundStationReservations({
    groundStationId: "some example string",
    startTime: "some example string",
    endTime: "some example string",
  });
  // TODO: Handle 'response' of type ListGroundStationReservationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListGroundStationReservationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listGroundStationReservations({
    groundStationId: "some example string",
    startTime: "some example string",
    endTime: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroundStationReservationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>groundStationId</code> | <code>string</code> | ID of a ground station. |
| <code>startTime</code> | <code>string</code> | Start time of the reservation window in UTC. |
| <code>endTime</code> | <code>string</code> | End time of the reservation window in UTC. |
| <code>reservationTypes?</code> | <code>[ReservationTypeListGroundStationReservations](src/models/reservation-type-list-ground-station-reservations.ts)[]</code> | Types of reservations to filter by. |
| <code>maxResults?</code> | <code>number</code> | Maximum number of ground station reservations returned. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the request of a previous ListGroundStationReservations call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listGroundStationReservations(request)`

- **OnSuccess**: <code>[ListGroundStationReservationsResponse](src/models/list-ground-station-reservations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListGroundStationReservationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listGroundStationReservations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroundStationReservationsResponse, Operations.ListGroundStationReservationsError&gt;</code>, with `result.value` of type <code>[ListGroundStationReservationsResponse](src/models/list-ground-station-reservations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Satellite

> Source: [Satellite](src/resources/satellite.ts)

<details>
<summary><code>getSatellite(request: Satellite.GetSatelliteRequest, options?: RequestOptions): ApiPromise&lt;GetSatelliteResponse, Satellite.GetSatelliteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a satellite.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.satellite.getSatellite({ satelliteId: "some example string" });
  // TODO: Handle 'response' of type GetSatelliteResponse
} catch (err) {
  // TODO: Handle 'err' of type Satellite.GetSatelliteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.satellite.getSatellite({ satelliteId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSatelliteResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>satelliteId</code> | <code>string</code> | UUID of a satellite. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.satellite.getSatellite(request)`

- **OnSuccess**: <code>[GetSatelliteResponse](src/models/get-satellite-response.ts)</code>
- **OnError**: throws <code>[Satellite.GetSatelliteError](src/resources/satellite.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.satellite.getSatellite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSatelliteResponse, Satellite.GetSatelliteError&gt;</code>, with `result.value` of type <code>[GetSatelliteResponse](src/models/get-satellite-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSatellites(request?: Satellite.ListSatellitesRequest, options?: RequestOptions): ApiPromise&lt;ListSatellitesResponse, Satellite.ListSatellitesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of satellites.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.satellite.listSatellites();
  // TODO: Handle 'response' of type ListSatellitesResponse
} catch (err) {
  // TODO: Handle 'err' of type Satellite.ListSatellitesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.satellite.listSatellites().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSatellitesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of satellites returned. |
| <code>nextToken?</code> | <code>string</code> | Next token that can be supplied in the next call to get the next page of satellites. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.satellite.listSatellites(request)`

- **OnSuccess**: <code>[ListSatellitesResponse](src/models/list-satellites-response.ts)</code>
- **OnError**: throws <code>[Satellite.ListSatellitesError](src/resources/satellite.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.satellite.listSatellites(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSatellitesResponse, Satellite.ListSatellitesError&gt;</code>, with `result.value` of type <code>[ListSatellitesResponse](src/models/list-satellites-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tags for a specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of a resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns a tag to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of a resource tag. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deassigns a resource tag.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | ARN of a resource. |
| <code>tagKeys</code> | <code>string[]</code> | Keys of a resource tag. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Versions

> Source: [Versions](src/resources/versions.ts)

<details>
<summary><code>describeContactVersion(request: Versions.DescribeContactVersionRequest, options?: RequestOptions): ApiPromise&lt;DescribeContactVersionResponse, Versions.DescribeContactVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a specific version of a contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.describeContactVersion({
    contactId: "some example string",
    versionId: 1,
  });
  // TODO: Handle 'response' of type DescribeContactVersionResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.DescribeContactVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions
  .describeContactVersion({ contactId: "some example string", versionId: 1 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeContactVersionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | UUID of a contact. |
| <code>versionId</code> | <code>number</code> | Version ID of a contact. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.describeContactVersion(request)`

- **OnSuccess**: <code>[DescribeContactVersionResponse](src/models/describe-contact-version-response.ts)</code>
- **OnError**: throws <code>[Versions.DescribeContactVersionError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.describeContactVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeContactVersionResponse, Versions.DescribeContactVersionError&gt;</code>, with `result.value` of type <code>[DescribeContactVersionResponse](src/models/describe-contact-version-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContactVersions(request: Versions.ListContactVersionsRequest, options?: RequestOptions): ApiPromise&lt;ListContactVersionsResponse, Versions.ListContactVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of versions for a specified contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.listContactVersions({ contactId: "some example string" });
  // TODO: Handle 'response' of type ListContactVersionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.ListContactVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions.listContactVersions({ contactId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListContactVersionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | UUID of a contact. |
| <code>maxResults?</code> | <code>number</code> | Maximum number of contact versions returned. |
| <code>nextToken?</code> | <code>string</code> | Next token returned in the request of a previous ListContactVersions call. Used to get the next page of results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.listContactVersions(request)`

- **OnSuccess**: <code>[ListContactVersionsResponse](src/models/list-contact-versions-response.ts)</code>
- **OnError**: throws <code>[Versions.ListContactVersionsError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.listContactVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListContactVersionsResponse, Versions.ListContactVersionsError&gt;</code>, with `result.value` of type <code>[ListContactVersionsResponse](src/models/list-contact-versions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContact(request: Versions.UpdateContactRequest, options?: RequestOptions): ApiPromise&lt;UpdateContactResponse, Versions.UpdateContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a specific contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.versions.updateContact({ contactId: "some example string" });
  // TODO: Handle 'response' of type UpdateContactResponse
} catch (err) {
  // TODO: Handle 'err' of type Versions.UpdateContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.versions.updateContact({ contactId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateContactResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>contactId</code> | <code>string</code> | UUID of a contact. |
| <code>body?</code> | <code>[ContactVersionsRequest](src/models/contact-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.versions.updateContact(request)`

- **OnSuccess**: <code>[UpdateContactResponse](src/models/update-contact-response.ts)</code>
- **OnError**: throws <code>[Versions.UpdateContactError](src/resources/versions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.versions.updateContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateContactResponse, Versions.UpdateContactError&gt;</code>, with `result.value` of type <code>[UpdateContactResponse](src/models/update-contact-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonGroundStationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

