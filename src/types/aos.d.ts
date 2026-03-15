declare module "aos" {
  interface AOSOptions {
    offset?: number;
    duration?: number;
    easing?: string;
    delay?: number;
  }
  function init(options?: AOSOptions): void;
  function refresh(): void;
}
