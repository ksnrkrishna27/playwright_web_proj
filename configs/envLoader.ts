import fs from "fs";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const envName = (process.env.ENV || "sit").toLowerCase();

const envFilePath = path.resolve(__dirname, `env.${envName}.json`);

const envConfig = JSON.parse(fs.readFileSync(envFilePath, "utf-8"));

const username = process.env.USER1_USERNAME;
const password = process.env.USER1_PASSWORD;

console.log(`UserName envLoader :::: ${username}`);
console.log(`Password envLoader :::: ${password}`);
console.log(`Environment using :::: ${process.env.ENV}`);

if (!username || !password) {
  throw new Error(
    "Missing required credentials: USER1_USERNAME and USER1_PASSWORD must be set.",
  );
}

envConfig.loginCreds = {
  user1: {
    username,
    password,
  },
};

export default envConfig;
