const API_ORIGIN = "https://tboyd-app-tasksapp-prod.azurewebsites.net";
const UI_ORIGIN = "https://purple-pebble-04422d200.3.azurestaticapps.net";
const API_PREFIX = "/api/";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isApi = url.pathname.toLowerCase().startsWith(API_PREFIX);
    const originBase = isApi ? API_ORIGIN : UI_ORIGIN;
    const originUrl = new URL(url.pathname + url.search, originBase);
    const originRequest = new Request(originUrl, request);

    if (isApi) {
      // Add client's IP and edge proxy secret to headers
      // For use in API request verification and rate limiting middleware
      originRequest.headers.set(
        "X-Edge-Client-IP",
        request.headers.get("CF-Connecting-IP") ?? "",
      );
      originRequest.headers.set(
        "X-Edge-Proxy-Secret",
        env.EDGE_PROXY_SHARED_SECRET ?? "",
      );
    }

    return fetch(originRequest);
  },
};
