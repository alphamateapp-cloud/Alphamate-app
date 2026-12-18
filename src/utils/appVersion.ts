declare const __APP_VERSION__: string | undefined;
declare const __APP_VERSION_CODE__: number | undefined;

export const APP_VERSION: string =
  typeof __APP_VERSION__ === 'string' && __APP_VERSION__.trim()
    ? __APP_VERSION__.trim()
    : '1.5.2';

export const APP_BUILD_NUMBER: number =
  typeof __APP_VERSION_CODE__ === 'number' && Number.isFinite(__APP_VERSION_CODE__)
    ? __APP_VERSION_CODE__
    : 17;
