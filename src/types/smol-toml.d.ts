/**
 * Type definitions for smol-toml
 */

declare module 'smol-toml' {
  /**
   * Parse a TOML string into a JavaScript object
   */
  export function parse(input: string): any;
  
  /**
   * Stringify a JavaScript object into a TOML string
   */
  export function stringify(obj: any): string;
}
