import { i as e } from "./rolldown-runtime-BIlKYjNY.js";
import { n as t, t as n } from "./excel-util-u9Plw6K3.js";
function r(e) {
	let t = e.match(/<t.*?>(.*?)<\/t>/);
	return t ? t[1] : null;
}
function i(e) {
	let t = e.lastIndexOf("sheets>");
	if (t < 7) return e;
	let n = e.lastIndexOf("<sheets", t - 7);
	return n < 0 ? e : e.slice(n, e.indexOf("sheets>", n + 7) + 7);
}
function a(e, t) {
	let n = t + "=\"", r = e.search(/[\n\r\u2028\u2029]/), i = r < 0 ? e.length : r, a = (t) => t >= 0 && e.indexOf("\"", t + n.length) >= 0, o = e.indexOf(n, i);
	return a(o) || (o = e.lastIndexOf(n, i), a(o) || (o = o > 0 ? e.lastIndexOf(n, o - 1) : -1)), o < 0 ? e : e.slice(o + n.length, e.indexOf("\"", o + n.length));
}
function o(e, t, n) {
	let r = [], i = 0;
	for (;;) {
		let a = e.indexOf(t, i);
		if (a < 0) break;
		let o = e.indexOf(n, a);
		if (o < 0) break;
		r.push(e.slice(a, o + n.length)), i = o + n.length;
	}
	return r;
}
async function s(s, c = !1, l) {
	let u, d = !1;
	typeof l == "function" ? (u = l, d = !0) : u = fetch;
	let f = [], p = /* @__PURE__ */ new Map(), m = {}, h = [], g = {}, _ = {}, v = !1;
	function y(e, r) {
		let i = 0, a = [], s = o(r, "<c", "</c>");
		if (Array.isArray(s) && s.forEach((e) => {
			let r = function(e) {
				let t = e.match(/<v.*?>(.*?)<\/v>/);
				return t ? t[1] : null;
			}(e);
			(
			// src/utils/read-utils.ts
			function(e) {
				return /t="s".*?<v/.test(e);
			})(e) && r && (r = h[parseInt(r)]);
			let o = function(e) {
				let t = e.match(/r="(.*?)"/);
				return t ? t[1] : null;
			}(e), s = n(o, t);
			a[s.row] || (a[s.row] = []), a[s.row][s.col] = r, i = Math.max(s.col, i);
		}), e.startsWith("xl/worksheets/sheet")) {
			let t = e.substring(14, e.lastIndexOf("."));
			p.has(t) && (t = p.get(t)), g[t] = a, _[t] = i;
		}
	}
	return await u(s).then((e) => {
		if (e == null || e == null) throw "response is null";
		return d ? e : c ? e.arrayBuffer() : e.blob();
	}).then(async (t) => {
		let n = await import("./jszip.min-Dyla7y0o.js").then((t) => /* @__PURE__ */ e(t.default, 1));
		"default" in n && (n = n?.default);
		let s = 0;
		return await new Promise((e, c) => {
			n.loadAsync(t).then(function(t) {
				let n = Object.keys(t.files);
				s = n.length;
				let c = new Proxy({
					counter: 0,
					isNameSet: !1
				}, {
					set(t, n, r) {
						if (n === "isNameSet") return t.isNameSet = r, !0;
						if (typeof r != "number") throw "value most be number";
						return t.counter = r, t.isNameSet && t.counter === s && e({
							data: g,
							sheetNameObject: m,
							sheetName: p.entries(),
							maxLengthOfColumn: _
						}), !0;
					},
					get(e, t, n) {
						return t === "isNameSet" ? e.isNameSet : e.counter;
					}
				});
				n.forEach(function(e) {
					t.files[e] && t.files[e].async("string").then(function(t) {
						if (e.indexOf("sharedStrings") >= 0) {
							let e = o(t, "<si", "</si>");
							Array.isArray(e) && e.forEach((e) => {
								let t = o(e, "<t", "</t>");
								if (Array.isArray(t)) {
									let e = t.reduce((e, t) => e + r(t), "");
									h.push(e);
								}
							}), v = !0, f.length > 0 && (f.forEach((e) => {
								y(e.filename, e.fileData);
							}), f = []);
						}
						e.startsWith("xl/worksheets/sheet") && (v ? y(e, t) : f.push({
							filename: e,
							fileData: t
						})), e.indexOf("workbook") >= 0 && (i(t).split("<sheet ").slice(1).forEach((e, t) => {
							let n = t + 1, r = "Sheet " + n;
							e.indexOf("name=") >= 0 && (r = a(e, "name")), e.indexOf("sheetId=") > 0 && (n = Number(a(e, "sheetId")), isNaN(n) && (n = t + 1)), p.set("sheet" + n, r), m["sheet" + n] = r;
						}), c.isNameSet = !0), c.counter++;
					});
				});
			});
		});
	}).catch((e) => {
		throw e;
	});
}
export { s as extractExcelData };
