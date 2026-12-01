import { getPublicEnv } from "@apex/config";
import { buildRobotsConfig } from "@apex/seo";

export default function robots() {
  return buildRobotsConfig(getPublicEnv("http://localhost:3000"));
}

