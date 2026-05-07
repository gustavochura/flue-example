import { FlueContext } from "@flue/sdk";
import { gustavoStore } from "./stores/gustavo";

export const triggers = {
  webhook: true,
};

// const store = createFileSessionStore();

export default async function ({ init, payload }: FlueContext) {
  const agent = await init({
    model: "anthropic/claude-sonnet-4-6",
    persist: gustavoStore,
  });

  const session = await agent.session();

  return await session.prompt(payload.message);
}
