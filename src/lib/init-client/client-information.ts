export interface ClientInformation {
  // device info
  deviceType: 'mobile' | 'desktop' | 'tablet';
  osName: string;
  osVersion: string;

  // browser info
  browserName: string;
  browserVersion: string;
  userAgent: string;

  // lang
  language: string; // ex: "fa-IR"
  timezone: string; // ex: "UTC+03:30"

  // browser features
  cookiesEnabled: boolean;
  javascriptEnabled: boolean;
  touchSupport: boolean;

  //screen
  screenWidth: number;
  screenHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  pixelRatio: number;

  //network
  networkType?: string; // wifi / 4g / slow-2g ...
  effectiveBandwidth?: number; // KB/s
}

export const getClientInformation = (): ClientInformation => {
  // screen + viewport
  const screenWidth = window.screen.width;
  const screenHeight = window.screen.height;
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const pixelRatio = window.devicePixelRatio || 1;

  // language + timezone
  const language = navigator.language;
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // browser info
  const userAgent = navigator.userAgent;

  // simple browser parsing
  const { browserName, browserVersion } = parseBrowser(userAgent);

  // OS identification
  const { osName, osVersion } = parseOS(userAgent);

  // device type
  const deviceType = detectDeviceType();

  // browser features
  const cookiesEnabled = navigator.cookieEnabled;
  const javascriptEnabled = true;
  const touchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  // network info
  const connection = (navigator as any).connection;
  const networkType = connection?.effectiveType;
  const effectiveBandwidth = connection?.downlink
    ? connection.downlink * 1024
    : undefined;

  return {
    // device
    deviceType,
    osName,
    osVersion,

    // browser
    browserName,
    browserVersion,
    userAgent,

    // lang
    language,
    timezone,

    // features
    cookiesEnabled,
    javascriptEnabled,
    touchSupport,

    // screen
    screenWidth,
    screenHeight,
    viewportWidth,
    viewportHeight,
    pixelRatio,

    // network
    networkType,
    effectiveBandwidth,
  };
};

function parseBrowser(ua: string) {
  const browsers = [
    { name: 'Edge', regex: /Edg\/([\d.]+)/ },
    { name: 'Chrome', regex: /Chrome\/([\d.]+)/ },
    { name: 'Firefox', regex: /Firefox\/([\d.]+)/ },
    { name: 'Safari', regex: /Version\/([\d.]+).*Safari/ },
  ];

  for (const b of browsers) {
    const match = ua.match(b.regex);
    if (match) {
      return {
        browserName: b.name,
        browserVersion: match[1],
      };
    }
  }

  return { browserName: 'Unknown', browserVersion: '' };
}

function parseOS(ua: string) {
  if (/Windows NT/.test(ua)) {
    const version = ua.match(/Windows NT ([\d.]+)/)?.[1] ?? '';
    return { osName: 'Windows', osVersion: version };
  }
  if (/Android/.test(ua)) {
    const version = ua.match(/Android ([\d.]+)/)?.[1] ?? '';
    return { osName: 'Android', osVersion: version };
  }
  if (/iPhone|iPad|iPod/.test(ua)) {
    const version = ua.match(/OS ([\d_]+)/)?.[1]?.replace(/_/g, '.') ?? '';
    return { osName: 'iOS', osVersion: version };
  }
  if (/Mac OS X/.test(ua)) {
    const version =
      ua.match(/Mac OS X ([\d_]+)/)?.[1]?.replace(/_/g, '.') ?? '';
    return { osName: 'macOS', osVersion: version };
  }

  return { osName: 'Unknown', osVersion: '' };
}

function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  const ua = navigator.userAgent;

  if (/Mobi|Android/i.test(ua)) return 'mobile';
  if (/Tablet|iPad/i.test(ua)) return 'tablet';
  return 'desktop';
}
