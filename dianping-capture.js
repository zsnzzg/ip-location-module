// 大众点评 IP 属地抓包：只记录含属地/用户信息的响应，不改内容
export default async function (ctx) {
  try {
    const url = (ctx.request && ctx.request.url) || "";
    const text = await ctx.response.text();
    const hit = /四川|ipLocation|IP属地|ip_area|ipArea|locationName|Bella/.test(text);
    console.log("[点评抓包] " + ctx.response.status + " " + url.slice(0, 220) + " 长度=" + text.length + (hit ? " ★命中" : ""));
    if (hit) {
      const idx = text.search(/四川|ipLocation|IP属地|ip_area|ipArea/);
      console.log("[点评抓包][片段] " + text.slice(Math.max(0, idx - 300), idx + 300));
      ctx.notify({ title: "点评抓包命中", subtitle: url.slice(0, 120), body: text.slice(Math.max(0, idx - 80), idx + 120), sound: true });
    }
  } catch (e) { console.log("[点评抓包失败] " + e.message); }
}
