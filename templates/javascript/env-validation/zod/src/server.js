import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(`API running on ${env.BASE_URL}`);
  console.log(`Health check: ${env.BASE_URL}/health`);
});
