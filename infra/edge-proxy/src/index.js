const API_ORIGIN = "https://tboyd-app-tasksapp-prod.azurewebsites.net";
const UI_ORIGIN = "https://purple-pebble-04422d200.3.azurestaticapps.net";

const API_PREFIXES = ["/Auth", "/Projects", "/Tasks"];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const isApi = API_PREFIXES.some(
      (p) => url.pathname === p || url.pathname.startsWith(p + "/"),
    );

    const originBase = isApi ? API_ORIGIN : UI_ORIGIN;
    const originUrl = new URL(url.pathname + url.search, originBase);
    const originRequest = new Request(originUrl, request);

    return fetch(originRequest);
  },
};
