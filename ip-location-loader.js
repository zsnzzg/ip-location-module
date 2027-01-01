// 本地引导脚本：用 token 从私库拉最新 ip-location.js 并执行
export default async function (ctx) {
  const token = (ctx.env && ctx.env.GITHUB_TOKEN) || "";
  if (!token) { console.log("[IP属地][引导] 缺 GITHUB_TOKEN 参数"); return { type: "widget", children: [{ type: "text", text: "缺 GITHUB_TOKEN" }] }; }
  const resp = await ctx.http.get("https://api.github.com/repos/zsnzzg/ip-location/contents/ip-location.js?ref=main", {
    timeout: 20000,
    headers: { "Authorization": "Bearer " + token, "Accept": "application/vnd.github.raw+json", "User-Agent": "Egern" }
  });
  const code = await resp.text();
  console.log("[IP属地][引导] 拉取 status=" + resp.status + " 长度=" + code.length);
  if (resp.status !== 200) return { type: "widget", children: [{ type: "text", text: "私库拉取失败 " + resp.status }] };
  const fn = new Function(code.replace("export default", "return"));
  return await fn()(ctx);
}
