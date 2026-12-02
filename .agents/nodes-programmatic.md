# Code in the node

The node has no `execute` method. Code exists in four places only:

- **`preSend` functions**, at the bottom of a resource `index.ts`, for uploads and computed values (see [Routing](nodes-declarative.md));
- **one `postReceive` function**, `removeApiKey`, for the output of the user operations (see [Routing](nodes-declarative.md));
- **`loadOptions` methods** in `Nudgis.node.ts`, for the dropdowns filled from the API;
- **`GenericFunctions.ts`**, the helpers shared by the above.

## Rules

- **Keep it simple.** A `preSend` function reads its parameters, calls the shared helpers and returns the request options. If two functions need the same rule, the rule moves to `GenericFunctions.ts`.
- **Names are full descriptive words** (`createFileFormData`, `appendFilledFields`), no abbreviations and no wrappers that only forward to another helper.
- **Types.** No `any`; import types with `import type`; let TypeScript infer local and return types, annotate exported functions' parameters. A cast on `getNodeParameter(...)` (`as string`, `as Record<string, string>`) is the accepted way to type a parameter value.
- **Errors.** Do not `throw new Error(...)`. For a missing binary field use `this.helpers.assertBinaryData(name)`, which raises n8n's own error; for anything else use `NodeOperationError` (configuration problem) or `NodeApiError` (API failure) from `n8n-workflow`.
- **Requests from code** go through `apiRequest` in `GenericFunctions.ts`, which authenticates with the credential. Never read the API key yourself.
- **No logging** of parameters, request options or responses.

## When an `execute` method would be needed

An operation that needs several dependent API calls per item cannot be declarative — for example changing a user's email, which requires the user `id` and therefore a lookup first. Such an operation is a design decision: raise it with the user before turning the node, or part of it, programmatic.
