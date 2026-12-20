import propertiesReader from 'properties-reader';
import path from 'path';

// Load config.properties from the root folder
const configPath = path.resolve(process.cwd(), 'config.properties');
const properties = propertiesReader({ sourceFile: configPath });

export class ConfigReader {
  static get(key: string): string {
    // Allow environment variables (Docker/K8s) to override config.properties if provided
    const envKey = key.toUpperCase().replace(/\./g, '_');
    if (process.env[envKey]) {
      return process.env[envKey] as string;
    }

    const value = properties.get(key);
    if (value === null || value === undefined) {
      throw new Error(`Configuration key "${key}" not found in config.properties`);
    }
    return String(value);
  }

  static getBoolean(key: string): boolean {
    return this.get(key).toLowerCase() === 'true';
  }
}