import { i as _, n as e } from "./rolldown-runtime-BIlKYjNY.js";
import { a as D, i as ue, n as i, r as a, t as o } from "./excel-util-u9Plw6K3.js";
// src/utils/color.ts
function s(e) {
	return e.replace(/ /g, "");
}
function c(e) {
	if ((e = e.replace(/^#/, "")).length == 3) {
		let t = e.charAt(0), n = e.charAt(1), r = e.charAt(2);
		return t + t + n + n + r + r;
	}
	return e;
}
function l(e) {
	let t = function(e) {
		/^#?([a-f\d]{3})$/i.test(e) && (e = c(e));
		var t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
		return t ? [
			parseInt(t[1] ?? "00", 16),
			parseInt(t[2] ?? "00", 16),
			parseInt(t[3] ?? "00", 16)
		] : [
			0,
			0,
			0
		];
	}(e);
	if (t != null) return (.299 * t[0] + .587 * t[1] + .114 * t[2]) / 255 > .5 ? "rgb(0,0,0)" : "rgb(255,255,255)";
}
function u(e) {
	/^#?([a-f\d]{3})$/i.test(e) && (e = c(e));
	var t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
	return t ? "rgb(" + (255 - parseInt(t[1] ?? "255", 16)) + "," + (255 - parseInt(t[2] ?? "255", 16)) + "," + (255 - parseInt(t[3] ?? "255", 16)) + ")" : "rgb(0,0,0)";
}
function d(e) {
	e = Number(e);
	var t = e.toString(16);
	return t.length == 1 ? "0" + t : t;
}
function f(e) {
	e = s(e);
	let t = e.indexOf("rgba") >= 0 ? e.substring(5, e.length - 1).split(",") : e.substring(4, e.length - 1).split(","), n = t.reduce((e, t) => e && !Number.isNaN(Number(t)), !0);
	return t.length == 4 && t[3] == "0" || t.length != 3 && t.length != 4 || !n ? null : (d(t[0] ?? "0") + d(t[1] ?? "0") + d(t[2] ?? "0")).toUpperCase();
}
function p(e, t) {
	if (e == null) return null;
	if (!t) {
		let t = s(e);
		t.indexOf("var(") == 0 && t.lastIndexOf(")") == t.length - 1 && (t = t.substring(4, t.length - 1), e = getComputedStyle(document.documentElement).getPropertyValue(t));
	}
	return e.indexOf("rgb") >= 0 && (e = f(e) || ""), e.replace(/^#/, "");
}
function m(e, t) {
	return Object.keys(e).filter((e) => !t.includes(e)).reduce((e, t) => {
		var n;
		return e.push({
			label: t,
			text: (n = "", t.indexOf("_") > 0 ? n = t.replace(/[a-z]/g, "").length == t.length ? t.split(/_/).reduce((e, t) => e + t.charAt(0) + t.substring(1).toLowerCase() + " ", "").trim() : t.replace(/_/g, " ").trim() : (n = t.replace(/([A-Z])/g, " $1").trim(), n = n.charAt(0).toUpperCase() + n.substring(1).trim()), n)
		}), e;
	}, []);
}
var h = {
	fileName: "MR-Excel",
	headerBackgroundColor: "#393E46",
	headerColor: "#EEEEEE",
	negativeColor: !1,
	rowBackgroundColor: "#EEEEEE",
	rowColor: "#393E46",
	filterKeys: []
};
function g(e, t = { ...h }) {
	if (typeof e != "object") throw "typeof Object should be ExcelTable";
	let n;
	if (typeof e == "object" && Array.isArray(e)) {
		if (e.length > 0) {
			if (Array.isArray(e[0])) {
				let r = [];
				for (let n = 0; n < e.length; n++) {
					let i = e[n];
					if (i.length > 0) {
						let e = m(i[0], Array.isArray(t?.filterKeys) ? t.filterKeys : []);
						r.push({
							headers: e,
							data: i
						});
					}
				}
				n = { sheet: r };
			} else n = { sheet: [{
				headers: m(e[0] ?? [], Array.isArray(t?.filterKeys) ? t?.filterKeys : []),
				data: e
			}] };
		} else n = { sheet: [] };
	} else n = e;
	let r = t && t.headerBackgroundColor ? t.headerBackgroundColor : h.headerBackgroundColor, i = t && t.rowBackgroundColor ? t.rowBackgroundColor : h.rowBackgroundColor, a = t && t.negativeColor ? u(r) : t && t.headerColor ? t.headerColor : l(r), o = t && t.negativeColor ? u(i) : t && t.rowColor ? t.rowColor : l(i);
	return n.styles = n.styles ?? {}, n.styles.themeStyleHeader = {
		backgroundColor: r,
		color: a ?? u(r)
	}, n.styles.themeStyleBody = {
		backgroundColor: i,
		color: o ?? u(i)
	}, n.sheet.forEach((e) => {
		e.styleCellCondition = function(e, t, n, r, i, a) {
			return i ? "themeStyleHeader" : "themeStyleBody";
		};
	}), typeof t?.fileName == "string" && (n.fileName = t.fileName), n;
}
// src/functions/replacer.ts
async function t(e, t, n) {
	let r = {}, i = (await import("./jszip.min-Dyla7y0o.js").then((e) => /* @__PURE__ */ _(e.default, 1))).default, a;
	if (typeof e == "string" && e.length) {
		let t, r = !1;
		typeof n?.fetch == "function" ? (t = n.fetch, r = !0) : t = fetch, a = await t(e).then((e) => {
			if (e == null || e == null) throw "response is null";
			return r ? e : n?.backend ? e.arrayBuffer() : e.blob();
		});
	} else a = n?.data;
	if (!a) throw "A data or file URL must be provided.";
	let o = await i.loadAsync(a).then(async function(e) {
		let n = Object.keys(e.files).filter((e) => e.indexOf("xl/worksheets/") == 0 && e.endsWith(".xml") || e == "xl/sharedStrings.xml");
		for (let i = 0; i < n.length; i++) {
			let a = n[i];
			a && await e.files[a]?.async("string").then((e) => {
				let n = e;
				Object.entries(t).forEach(([e, t]) => {
					n = n.replace(RegExp("{{" + e + "}}", "g"), t.toString());
				}), r[a] = n;
			});
		}
		return e;
	});
	if (Object.keys(r).forEach((e) => {
		o.file(e, r[e] ?? "");
	}), n?.backend) return o.generateAsync({ type: n.generateType ? n.generateType : "nodebuffer" }).then((e) => e);
	if (n?.notSave) return o.generateAsync({ type: "blob" }).then((e) => e.slice(0, e.size, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"));
	{
		let e = await o.generateAsync({ type: "blob" });
		return (await import("./FileSaver.min-CjkTPwTy.js").then((e) => /* @__PURE__ */ _(e.default, 1))).saveAs(e, (n?.fileName ? n.fileName : "tableRecord") + ".xlsx"), "done";
	}
}
// src/utils/generate-formula-cell.ts
function v(e, t, n, r) {
	e = e.toUpperCase();
	let i = "";
	if (t.formula) {
		let n = t.formula.indexOf("=") == 0 ? t.formula.substring(1) : t.formula, a = e.indexOf(":") > 0, o = t.referenceCells ? t.referenceCells : e, s = a ? e.substring(0, e.indexOf(":")) : e, c = s.replace(/[0-9]/g, ""), l = parseInt(e.substr(c.length)), u = t.returnType ? t.returnType : t.isArray || a ? " t=\"str\"" : "", d = "styleId" in t && typeof t.styleId == "string" && r[t.styleId] ? " s=\"" + r[t.styleId] + "\"" : "", f = t.isArray || a ? " t=\"array\" ref=\"" + o + "\"" : "";
		return i = "<c r=\"" + s + "\"" + d + u + "><f" + f + ">" + n + "</f></c>", {
			column: c,
			row: l,
			needCalcChain: !1,
			isCustom: !0,
			cell: i
		};
	}
	let a = e.replace(/[0-9]/g, ""), o = parseInt(e.substr(a.length)), s = !1, c = "";
	if (t.noArgType) {
		if (t.noArgType == "NOW" || t.noArgType == "TODAY") {
			let n = "styleId" in t && typeof t.styleId == "string" && r[t.styleId] ? " s=\"" + r[t.styleId] + "\"" : "";
			i = "<c r=\"" + e + "\"" + n + "><f>" + t.noArgType + "()</f></c>";
		} else {
			let n = "styleId" in t && typeof t.styleId == "string" && r[t.styleId] ? " s=\"" + r[t.styleId] + "\"" : "";
			i = "<c r=\"" + e + "\"" + n + "><f>" + t.noArgType.substring(4) + "(NOW())</f></c>";
		}
		c = "<c r=\"" + e + "\" i=\"" + n + "\"/>", s = !0;
	} else if (t.referenceCell) {
		let a = "";
		t.value !== void 0 && (a = "," + t.value);
		let o = "";
		t.type == "COT" && (o = "_xlfn.");
		let l = "styleId" in t && typeof t.styleId == "string" && r[t.styleId] ? " s=\"" + r[t.styleId] + "\"" : "";
		i = "<c r=\"" + e + "\"" + l + "><f>" + o + t.type + "(" + t.referenceCell.toUpperCase() + a + ")</f></c>", c = "<c r=\"" + e + "\" i=\"" + n + "\"/>", s = !0;
	} else i = "<c r=\"" + e + "\"" + (typeof t.styleId == "string" && r[t.styleId] ? " s=\"" + r[t.styleId] + "\"" : "") + "><f>" + t.type + "(" + t.start.toUpperCase() + ":" + t.end.toUpperCase() + ")</f></c>";
	return {
		column: a,
		row: o,
		cell: i,
		needCalcChain: s,
		chainCell: c
	};
}
// src/utils/comment.ts
function y(e, t, n) {
	let r = !1, i, a;
	if (typeof e == "object") {
		if ("author" in e && e.author && (r = !0, a = e.author), "styleId" in e && typeof e.styleId == "string") {
			let r = t[e.styleId];
			typeof r == "string" && (n = r);
		}
		i = "comment" in e && typeof e.comment == "string" ? b(e.comment) : [""];
	} else i = e ? b(e) : [""];
	return r && i.unshift(a + ":"), {
		hasAuthor: r,
		author: a,
		commentStyle: n,
		commentStr: i
	};
}
function b(e) {
	return e.split(/\r?\n|\r|\n/g);
}
function x(e, t, n, r) {
	let i = "<comment ref=\"" + e + "\" authorId=\"" + Math.max(0, r - 1) + "\" shapeId=\"0\"><text>", a = "";
	return t.forEach((e, t) => {
		let r = "";
		e.length == 0 ? a += "\n" : (t > 0 && (r = " xml:space=\"preserve\"", a += "\n"), i += "<r>" + n + "<t" + r + ">" + a + e + "</t></r>", a = "");
	}), a.length > 0 && i.indexOf("<r>") > 0 && (i = i.substring(0, i.length - 8) + a + "</t></r>"), i += "</text></comment>";
}
var S = "<rPr><b /><sz val=\"9\" /><color rgb=\"000000\" /><rFont val=\"Tahoma\" /></rPr>", 
// src/utils/special-character.ts
C = function(e) {
	return e.replace(/\&/g, "&amp;").replace(/\</g, "&lt;").replace(/\>/g, "&gt;");
};
// src/utils/multi-value.ts
function w(e, t, n) {
	let r = "";
	return e.forEach((e) => {
		typeof e.value == "string" && (e.value = C(e.value)), r += "<r>" + (e.styleId && t[e.styleId] ? t[e.styleId] : t[n]) + "<t xml:space=\"preserve\">" + e.value + "</t></r>";
	}), "<si>" + r + "</si>";
}
// src/utils/image.ts
var T = (e, t, n = !1, r) => {
	let i, a = !1;
	return typeof r == "function" ? (i = r, a = !0) : i = fetch, i(e).then((e) => a ? e : n ? e.arrayBuffer() : e.blob()).then((e) => a || n ? e : new File([e], t)).catch((e) => {
		throw e;
	});
};
// src/utils/drop-down-utils.ts
function ee(e) {
	if (!Array.isArray(e) || !e.length) return "";
	let t = e.length, n = "<dataValidations>";
	for (let r = 0; r < t; r++) {
		let t = e[r];
		if (!t) continue;
		let i = t.for.reduce((e, t) => e + " " + t, ""), a = t.option.join(",");
		n += "<dataValidation type=\"list\" allowBlank=\"1\" showErrorMessage=\"1\" sqref=\"" + i.trim() + "\"><formula1>&quot;" + a + "&quot;</formula1></dataValidation>";
	}
	return n += "</dataValidations>";
}
// src/functions/generate-excel.ts
async function E(e) {
	if (typeof e.creator == "string" && e.creator.trim().length <= 0) throw "length of \"creator\" most be bigger then 0";
	if (typeof e.created == "string" && new Date(e.created).toString() == "Invalid Date") throw "\"created\" is not valid date";
	if (typeof e.modified == "string" && new Date(e.modified).toString() == "Invalid Date") throw "\"modified\" is not valid date";
	let t = a;
	e.formatMap && typeof e.formatMap == "object" && (t = {
		...t,
		...e.formatMap
	});
	let n = e.backend, r = {
		lt: "lessThan",
		gt: "greaterThan",
		between: "between",
		ct: "containsText",
		eq: "equal"
	}, s = [...i];
	e.numberOfColumn && e.numberOfColumn > 25 && (s = ue(s, e.numberOfColumn));
	let c = new (await (import("./jszip.min-Dyla7y0o.js").then((e) => /* @__PURE__ */ _(e.default, 1)))).default(), l = e.sheet ?? [{
		headers: [],
		data: []
	}], u = l.length, d = c.folder("xl"), f = null, m = null, h = null, g = { ...e.styles ?? {} };
	e.addDefaultTitleStyle && (g.titleStyle = { alignment: {
		horizontal: "center",
		vertical: "center"
	} });
	let b = Object.keys(g), E = S, O = e.activateConditionalFormatting ? e.activateConditionalFormatting : !1, k = {}, A = {}, j = b.reduce((e, r) => {
		let i = g[r];
		if (i?.type && (i.type == "headerFooter" || i.type == "HF")) {
			let t = "", a = "-", o = "Regular";
			if (i.fontFamily && (a = i.fontFamily), i.bold && (o = "Bold"), i.italic && (o == "Regular" && (o = ""), o += "Italic"), (a != "-" || o != "Regular") && (t = "&amp;\"" + a + "," + o + "\""), i.size && (t += "&amp;" + i.size), i.doubleUnderline ? t += "&amp;E" : i.underline && (t += "&amp;U"), i.color) {
				let e = p(i.color, n);
				typeof e == "string" && e.length > 0 && (t += "&amp;K" + e.toUpperCase());
			}
			return k[r] = t, e;
		}
		if (O && typeof i?.type == "string" && i.type && (i.type == "conditionalFormatting" || i.type.toUpperCase() == "CF")) {
			A[r] = e.conditionalFormatting.count;
			let t = p(i.color, n), a = p(i.backgroundColor, n);
			return e.conditionalFormatting.value += "<dxf><font><color rgb=\"" + t + "\"/></font><fill> <patternFill> <bgColor rgb=\"" + a + "\"/></patternFill></fill></dxf>", e.conditionalFormatting.count++, e;
		}
		let a = {
			fillIndex: 0,
			fontIndex: 0,
			borderIndex: 0,
			formatIndex: 0
		};
		if (i?.backgroundColor) {
			let t = p(i.backgroundColor, n);
			a.fillIndex = e.fill.count, e.fill.count++, e.fill.value = e.fill.value + "<fill><patternFill patternType=\"solid\">" + (t ? "<fgColor rgb=\"" + t.replace("#", "") + "\" />" : "") + "</patternFill></fill>";
		}
		if (i?.color || i?.fontFamily || i?.size || i?.bold || i?.italic || i?.underline || i?.doubleUnderline) {
			let t = p(i.color, n);
			a.fontIndex = e.font.count, e.font.count++, e.font.value = e.font.value + "<font>" + (i.bold ? "<b/>" : "") + (i.italic ? "<i />" : "") + (i.underline || i.doubleUnderline ? "<u " + (i.doubleUnderline ? " val=\"double\" " : "") + "/>" : "") + (i.size ? "<sz val=\"" + i.size + "\" />" : "") + (t ? "<color rgb=\"" + t.replace("#", "") + "\" />" : "") + (i.fontFamily ? "<name val=\"" + i.fontFamily + "\" />" : "") + "</font>", e.commentSyntax.value[r] = "<rPr>" + (i.bold ? "<b/>" : "") + (i.italic ? "<i/>" : "") + (i.underline || i.doubleUnderline ? "<u " + (i.doubleUnderline ? "val=\"double\" " : "") + "/>" : "") + "<sz val=\"" + (i.size ? i.size : "9") + "\" />" + (t ? "<color rgb=\"" + t.replace("#", "") + "\" />" : "") + "<rFont val=\"" + (i.fontFamily ? i.fontFamily : "Tahoma") + "\" /></rPr>";
		}
		let o = "/>";
		if (i?.alignment) {
			let e = !1;
			o = " applyAlignment=\"1\"><alignment " + Object.entries(i.alignment).reduce((t, [n, r]) => (n === "rtl" ? (n = "readingOrder", r = 2) : n === "ltr" && (n = "readingOrder", r = 1), n === "readingOrder" && (e = !0), e ? t : t + " " + n + "=\"" + r + "\" "), "") + " /></xf>";
		}
		let s = i?.border, c = "";
		if (typeof s == "object" && ((s.left || s.full) && (c += "<left style=\"" + (s.left || s.full).style + "\"><color rgb=\"" + p((s.left || s.full).color, n).replace("#", "") + "\" /></left>"), (s.right || s.full) && (c += "<right style=\"" + (s.right || s.full).style + "\"><color rgb=\"" + p((s.right || s.full).color, n).replace("#", "") + "\" /></right>"), (s.top || s.full) && (c += "<top style=\"" + (s.top || s.full).style + "\"><color rgb=\"" + p((s.top || s.full).color, n).replace("#", "") + "\" /></top>"), (s.bottom || s.full) && (c += "<bottom style=\"" + (s.bottom || s.full).style + "\"><color rgb=\"" + p((s.bottom || s.full).color, n).replace("#", "") + "\" /></bottom>"), a.borderIndex = e.border.count, e.border.count++, e.border.value += "<border>" + c + "<diagonal /></border>"), i?.format) {
			let n = t[i.format];
			n && (a.formatIndex = n.key, "value" in n && (e.format.count++, e.format.value += n.value));
		}
		return e.cell.value = e.cell.value + "<xf numFmtId=\"" + a.formatIndex + "\" fontId=\"" + a.fontIndex + "\" fillId=\"" + a.fillIndex + "\" borderId=\"" + a.borderIndex + "\" xfId=\"0\"" + (a.borderIndex > 0 ? " applyBorder=\"1\" " : "") + (a.fillIndex > 0 ? " applyFill=\"1\" " : "") + (a.fontIndex >= 0 ? " applyFont=\"1\" " : "") + (a.formatIndex > 0 ? " applyNumberFormat=\"1\" " : "") + o, e.styleIndexMap[r] = e.cell.count, e.cell.count++, e;
	}, {
		conditionalFormatting: {
			count: +!!O,
			value: "<dxf><font><color rgb=\"FF9C0006\"/></font><fill> <patternFill> <bgColor rgb=\"FFFFC7CE\"/></patternFill></fill></dxf>"
		},
		styleIndexMap: {},
		commentSyntax: { value: {} },
		format: {
			count: 0,
			value: ""
		},
		border: {
			count: 1,
			value: ""
		},
		fill: {
			count: 2,
			value: ""
		},
		font: {
			count: 2,
			value: ""
		},
		cell: {
			count: 2,
			value: ""
		}
	});
	d?.file("styles.xml", (
	// src/utils/content-generator/styles.ts
	function(e, t) {
		return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<styleSheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:x14ac=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\">" + (e.format.count > 0 ? "<numFmts count=\"" + e.format.count + "\">" + e.format.value + "</numFmts>" : "") + "<fonts count=\"" + e.font.count + "\"><font><sz val=\"11\" /><color theme=\"1\" /><name val=\"Calibri\" /><family val=\"2\" /><scheme val=\"minor\" /></font><font><sz val=\"11\" /><color rgb=\"FFFF0000\" /><name val=\"Calibri\" /><family val=\"2\" /><scheme val=\"minor\" /></font>" + e.font.value + "</fonts><fills count=\"" + e.fill.count + "\"><fill><patternFill patternType=\"none\" /></fill><fill><patternFill patternType=\"lightGray\" /></fill>" + e.fill.value + "</fills><borders count=\"" + e.border.count + "\"><border />" + e.border.value + "</borders><cellStyleXfs count=\"1\"><xf borderId=\"0\" fillId=\"0\" fontId=\"0\" numFmtId=\"0\" applyAlignment=\"1\" applyFont=\"1\" /></cellStyleXfs><cellXfs count=\"" + e.cell.count + "\"><xf borderId=\"0\" fillId=\"0\" fontId=\"0\" numFmtId=\"0\" xfId=\"0\" applyAlignment=\"1\" applyFont=\"1\"><alignment readingOrder=\"0\" shrinkToFit=\"0\" vertical=\"bottom\" wrapText=\"0\" /></xf><xf borderId=\"0\" fillId=\"0\" fontId=\"1\" numFmtId=\"0\" xfId=\"0\" applyAlignment=\"1\" applyFont=\"1\"><alignment readingOrder=\"0\" /></xf>" + e.cell.value + "</cellXfs><cellStyles count=\"1\"><cellStyle xfId=\"0\" name=\"Normal\" builtinId=\"0\" /></cellStyles> " + (t ? "<dxfs count=\"" + e.conditionalFormatting.count + "\" >" + e.conditionalFormatting.value + "</dxfs>" : "<dxfs count=\"0\" />") + "</styleSheet>";
	})(j, O));
	let te = "<Override ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\" PartName=\"/xl/worksheets/sheet1.xml\" />", M = "", N = 0, ne = "", re = "", P = {}, F = {}, ie = "", I = 4, ae = !1, oe = -1, L = [], se = 1, ce = 1024, le = { checkbox: "<v:shape id=\"***id***\" type=\"#_x0000_t201\" style='position:absolute;\n  margin-left:1.5pt;margin-top:1.5pt;width:63pt;height:16.5pt;z-index:1;\n  mso-wrap-style:tight' filled=\"f\" fillcolor=\"window [65]\" stroked=\"f\"\n  strokecolor=\"windowText [64]\" o:insetmode=\"auto\">\n  <v:path shadowok=\"t\" strokeok=\"t\" fillok=\"t\"/>\n  <o:lock v:ext=\"edit\" rotation=\"t\"/>\n  <v:textbox style='mso-direction-alt:auto' o:singleclick=\"f\">\n   <div style='text-align:left'><font face=\"Segoe UI\" size=\"160\" color=\"auto\">***text***</font></div>\n  </v:textbox>\n  <x:ClientData ObjectType=\"Checkbox\">\n   <x:SizeWithCells/>\n   <x:Anchor>\n    0, 2, 0, 2, 0, 86, 1, 0</x:Anchor>\n   <x:AutoFill>False</x:AutoFill>\n   <x:AutoLine>False</x:AutoLine>\n   <x:TextVAlign>Center</x:TextVAlign>\n   <x:NoThreeD/>\n  </x:ClientData>\n </v:shape>" }, R = { checkbox: "<v:shapetype id=\"_x0000_t201\" coordsize=\"21600,21600\" o:spt=\"201\"\n  path=\"m,l,21600r21600,l21600,xe\">\n  <v:stroke joinstyle=\"miter\"/>\n  <v:path shadowok=\"f\" o:extrusionok=\"f\" strokeok=\"f\" fillok=\"f\" o:connecttype=\"rect\"/>\n  <o:lock v:ext=\"edit\" shapetype=\"t\"/>\n </v:shapetype>" }, z = [], B = "", V = !1, de = null;
	for (let t = 0; t < u; t++) {
		let i = l[t];
		if (!i) continue;
		let a = t + 1, c = {}, u = {
			start: "",
			end: ""
		}, g = i.asTable, _ = "", S = i.shiftTop && i.shiftTop >= 0 ? i.shiftTop + 1 : 1, R = "", ue = "", H = "", U = "", W = "", G = "", K = !1, q = "", et = "", tt = "", nt = "", J = Object.assign([], i.merges), Y = Object.assign({}, i.formula), rt = Object.assign([], i.conditionalFormatting), X = !1, Z = [], it = "", at = [], ot = [], st = [], ct = [], lt = {}, ut = "", Q = !1, dt = "";
		if (i.zoomScale && (W += (i.zoomScale.startAt ? " topLeftCell=\"" + i.zoomScale.startAt + "\" " : "") + "  zoomScale=\"" + i.zoomScale.scale + "\" zoomScaleNormal=\"" + i.zoomScale.scale + "\"  "), i.rtl && (W += " rightToLeft=\"1\" "), i.pageBreak) {
			let e = i.pageBreak;
			if (e.row && Array.isArray(e.row)) {
				G = "pageBreakPreview";
				let t = e.row.length;
				dt += "<rowBreaks count=\"" + t + "\" manualBreakCount=\"" + t + "\">" + e.row.reduce((e, t) => e + "<brk id=\"" + t + "\" max=\"16383\" man=\"1\"/>", "") + "</rowBreaks>";
			}
			if (e.column && Array.isArray(e.column)) {
				G = "pageBreakPreview";
				let t = e.column.length;
				dt += "<colBreaks count=\"" + t + "\" manualBreakCount=\"" + t + "\">" + e.column.reduce((e, t) => e + "<brk id=\"" + t + "\" max=\"16383\" man=\"1\"/>", "") + "</colBreaks>";
			}
		}
		let en = "", tn, nn;
		if (i.pageOption) {
			let e = i.pageOption;
			if (e.isPortrait && (Q = !0), e.margin) {
				let t = e.margin, n = {
					left: .7,
					right: .7,
					top: .75,
					bottom: .75,
					header: .3,
					footer: .3
				};
				Object.keys(n).forEach((e) => {
					typeof t[e] == "number" && (n[e] = t[e]);
				}), en = "<pageMargins left=\"" + n.left + "\" right=\"" + n.right + "\" top=\"" + n.top + "\" bottom=\"" + n.bottom + "\" header=\"" + n.header + "\" footer=\"" + n.footer + "\"/>";
			}
			let t = "", n = "", r = "", a = "";
			if (["header", "footer"].forEach((i) => {
				let o = i.charAt(0).toUpperCase() + i.substring(1);
				if (e[i]) {
					let s = e[i];
					typeof s == "object" && Object.keys(s).forEach((e) => {
						t.indexOf(e) < 0 && (t += e);
						let i = s[e], c = "";
						if (Object.keys(i).reduce((e, t) => (t == "l" ? e.splice(0, 0, t) : t == "c" ? e.splice(1, 0, t) : t == "r" && e.splice(2, 0, t), e), []).forEach((e) => {
							let t = i[e];
							c += "&amp;" + e.toUpperCase(), t.styleId && k[t.styleId] && (c += k[t.styleId]), t.text && (c += t.text);
						}), c = "<" + e + o + ">" + c + "</" + e + o + ">", e == "odd") n += c;
						else if (e == "even") r += c;
						else if (e == "first") a += c;
						else throw "type error";
					});
				}
			}), ut = n + r + a, ut.length > 0) {
				Q = !0;
				let e = t.length == 7 || t.length == 12 ? " differentOddEven=\"1\"" : "", n = t.indexOf("first") >= 0 ? " differentFirst=\"1\"" : "";
				ut = "<headerFooter" + e + n + ">" + ut + "</headerFooter>";
			}
		}
		if (i.viewOption) {
			let e = "", t = i.viewOption;
			t.type && (G = t.type), t.hideRuler && (W += " showRuler=\"0\" "), t.hideGrid && (W += " showGridLines=\"0\" "), t.hideHeadlines && (W += " showRowColHeaders=\"0\" ");
			let n = t.splitOption;
			if (n === void 0 && (Q = !1, typeof t.frozenOption == "object")) {
				let r = t.frozenOption;
				if (e = " state=\"frozen\" ", r.type == "R" || r.type == "ROW") {
					let e;
					e = typeof r.index == "object" ? r.index.r : r.index, n = {
						startAt: { b: "A" + (e + 1) },
						type: "H",
						split: e
					};
				} else if (r.type == "C" || r.type == "COLUMN") {
					let e;
					e = typeof r.index == "object" ? r.index.c : r.index, n = {
						type: "V",
						startAt: { r: D(s, e) + 1 },
						split: e
					};
				} else if (r.type == "B" || r.type == "BOTH") {
					let e = "", t;
					typeof r.index == "number" ? (t = r.index, e = D(s, t) + (r.index + 1)) : (t = {
						y: r.index.r,
						x: r.index.c
					}, e = D(s, r.index.c) + (r.index.r + 1)), n = {
						startAt: { two: e },
						type: "B",
						split: t
					};
				}
			}
			if (n) {
				if (n.type == "H" || n.type == "HORIZONTAL") {
					let t;
					n.startAt && (t = n.startAt.b, n.startAt.t && (W += " topLeftCell=\"" + n.startAt.t + "\"")), t ||= "A1", U = "<pane ySplit=\"" + (typeof n.split == "object" && n.split.y || n.split) + "\" topLeftCell=\"" + t + "\" activePane=\"bottomLeft\"" + e + "/>";
				} else if (n.type == "V" || n.type == "VERTICAL") {
					let t;
					n.startAt && (t = n.startAt.r, n.startAt.l && (W += " topLeftCell=\"" + n.startAt.l + "\"")), t ||= "A1", U = "<pane xSplit=\"" + (typeof n.split == "object" && n.split.x || n.split) + "\" topLeftCell=\"" + t + "\" activePane=\"topLeft\"" + e + "/>";
				} else {
					let t;
					n.startAt && (t = n.startAt.two, n.startAt.one && (W += " topLeftCell=\"" + n.startAt.one + "\"")), t ||= "A1", U = "<pane xSplit=\"" + (typeof n.split == "object" && n.split.x || n.split) + "\" ySplit=\"" + (typeof n.split == "object" && n.split.y || n.split) + "\" topLeftCell=\"" + t + "\" activePane=\"bottomLeft\"" + e + "/>";
				}
			}
		}
		if (Q && (G = "pageLayout"), i.checkbox && (K = !0, i.checkbox.forEach((e, n) => {
			let r = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<formControlPr xmlns=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/main\" objectType=\"CheckBox\" **value** **fmlaLink** lockText=\"1\" noThreeD=\"1\"/>";
			if (e.link) {
				let t = o(e.link, s);
				r = r.replace("**fmlaLink**", "fmlaLink=\"$" + D(s, t.col) + "$" + (t.row + 1) + "\"");
			} else r = r.replace("**fmlaLink**", "");
			r = e.mixed ? r.replace("**value**", "checked=\"Mixed\"") : e.checked ? r.replace("**value**", "checked=\"Checked\"") : r.replace("**value**", ""), e.threeD && r.replace("noThreeD=\"1\"", ""), z.push(r), ce++;
			let i = t + "" + ce++, a = "_x0000_s" + i;
			et += le.checkbox.replace("***id***", a).replace("***text***", e.text);
			let c = e.startStr, l = e.endStr, u = {
				start: {
					col: 0,
					row: 0
				},
				end: {
					col: 1,
					row: 1
				}
			};
			if (e.col && e.row && (u = {
				start: {
					col: e.col,
					row: e.row - 1
				},
				end: {
					col: e.col,
					row: e.row
				}
			}), typeof c == "string" && c.length >= 2) {
				let e = o(c, s);
				u.start = { ...e }, u.end = {
					col: e.col + 1,
					row: e.row + 1
				};
			}
			if (typeof l == "string" && l.length >= 2) {
				let e = o(l, s);
				e.row += 1, e.col += 1, u.end = { ...e };
			}
			nt += "<mc:AlternateContent xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"><mc:Choice Requires=\"x14\"><control shapeId=\"" + i + "\" r:id=\"rId" + (7 + n) + "\" name=\"" + e.text + "\"><controlPr defaultSize=\"0\" autoFill=\"0\" autoLine=\"0\" autoPict=\"0\"><anchor moveWithCells=\"1\"><from><xdr:col>" + u.start.col + "</xdr:col><xdr:colOff>19050</xdr:colOff><xdr:row>" + u.start.row + "</xdr:row><xdr:rowOff>19050</xdr:rowOff></from><to><xdr:col>" + u.end.col + "</xdr:col><xdr:colOff>819150</xdr:colOff><xdr:row>" + u.end.row + "</xdr:row><xdr:rowOff>0</xdr:rowOff></to></anchor></controlPr></control></mc:Choice></mc:AlternateContent>", tt += "<Relationship Id=\"rId" + (7 + n) + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/ctrlProp\" Target=\"../ctrlProps/ctrlProp" + z.length + ".xml\" />", q += "<mc:AlternateContent xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"><mc:Choice xmlns:a14=\"http://schemas.microsoft.com/office/drawing/2010/main\" Requires=\"a14\"><xdr:twoCellAnchor editAs=\"oneCell\"><xdr:from><xdr:col>" + u.start.col + "</xdr:col><xdr:colOff>19050</xdr:colOff><xdr:row>" + u.start.row + "</xdr:row><xdr:rowOff>19050</xdr:rowOff></xdr:from><xdr:to><xdr:col>" + u.end.col + "</xdr:col><xdr:colOff>819150</xdr:colOff><xdr:row>" + u.end.row + "</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:sp macro=\"\" textlink=\"\"><xdr:nvSpPr><xdr:cNvPr id=\"" + i + "\" name=\"" + e.text + "\" hidden=\"1\"><a:extLst><a:ext uri=\"\"><a14:compatExt spid=\"" + a + "\"/></a:ext><a:ext uri=\"\"><a16:creationId xmlns:a16=\"http://schemas.microsoft.com/office/drawing/2014/main\" id=\"\"/></a:ext></a:extLst></xdr:cNvPr><xdr:cNvSpPr/></xdr:nvSpPr><xdr:spPr bwMode=\"auto\"><a:xfrm><a:off x=\"0\" y=\"0\"/><a:ext cx=\"0\" cy=\"0\"/></a:xfrm><a:prstGeom prst=\"rect\"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></xdr:spPr><xdr:txBody><a:bodyPr vertOverflow=\"clip\" wrap=\"square\" lIns=\"27432\" tIns=\"18288\" rIns=\"0\" bIns=\"18288\" anchor=\"ctr\" upright=\"1\"/><a:lstStyle/><a:p><a:pPr algn=\"l\" rtl=\"0\"><a:defRPr sz=\"1000\"/></a:pPr><a:r><a:rPr lang=\"en-US\" sz=\"800\" b=\"0\" i=\"0\" u=\"none\" strike=\"noStrike\" baseline=\"0\"><a:solidFill><a:srgbClr val=\"000000\"/></a:solidFill><a:latin typeface=\"Segoe UI\"/><a:cs typeface=\"Segoe UI\"/></a:rPr><a:t>" + e.text + "</a:t></a:r></a:p></xdr:txBody></xdr:sp><xdr:clientData/></xdr:twoCellAnchor></mc:Choice><mc:Fallback/></mc:AlternateContent>";
		})), i.backgroundImage) {
			f ??= d?.folder("media");
			let t = i.backgroundImage;
			tn = new Promise(async (r, i) => {
				let a = t.lastIndexOf("."), o;
				a > 0 ? (o = t.substring(a + 1).toLowerCase()).length > 4 && (o = o.indexOf("gif") >= 0 ? "gif" : o.indexOf("jpg") >= 0 ? "jpg" : o.indexOf("jpeg") >= 0 ? "jpeg" : "png") : o = "png";
				let s = se++, c = "image" + s + "." + o, l = await T(t, c, n, e.fetch);
				l || i("image not load"), L.push(o), r({
					name: c,
					type: o,
					image: l,
					ref: s
				});
			});
		}
		if (i.images && (f ??= d?.folder("media"), nn = Promise.all([...i.images.map(async (t, r) => {
			let i = t.url.lastIndexOf("."), a;
			i > 0 ? (a = t.url.substring(i + 1).toLowerCase()).length > 4 && (a = a.indexOf("gif") >= 0 ? "gif" : a.indexOf("jpg") >= 0 ? "jpg" : a.indexOf("jpeg") >= 0 ? "jpeg" : "png") : a = "png", L.push(a);
			let o = "image" + se++ + "." + a;
			return {
				type: a,
				image: await T(t.url, o, n, e.fetch),
				obj: t,
				i: r,
				name: o
			};
		})])), Array.isArray(i.headers) && i.headers.length) {
			let e = i.headers.length, n = "";
			if (i.title) {
				let t = i.title, r = t.comment, a = t.shiftTop && t.shiftTop >= 0 ? t.shiftTop : 0, o = i.shiftLeft && i.shiftLeft >= 0 ? i.shiftLeft : 0, l = t.shiftLeft && t.shiftLeft + o >= 0 ? t.shiftLeft + o : o, u = t.consommeRow ? t.consommeRow - 1 : 1, d = t.consommeCol ? t.consommeCol : e, f = u == 0 && typeof t.height == "number" ? " ht=\"" + t.height + "\" customHeight=\"1\" " : "", p = t.styleId ? t.styleId : "titleStyle", m = D(s, l) + "" + (S + a);
				if (J.push(m + ":" + D(s, l + d - 1) + (S + u + a)), r !== void 0) {
					X = !0;
					let e = y(r, j.commentSyntax.value, E), t = Z.length;
					if (e.hasAuthor && e.author !== void 0) {
						let n = e.author.toString(), r = Z.indexOf(n);
						r < 0 ? Z.push(n) : t = r;
					}
					at.push({
						row: S + a - 1,
						col: l
					}), it += x(m, e.commentStr, e.commentStyle, t);
				}
				typeof t.text == "string" && (c[S + a] = {
					startTag: "<row r=\"" + (S + a) + "\" " + f + " spans=\"1:" + Math.max(l + d - 1, 1) + "\">",
					details: "<c r=\"" + m + "\" " + (j.styleIndexMap[p] ? " s=\"" + j.styleIndexMap[p] + "\" " : "") + " t=\"s\"><v>" + N + "</v></c>",
					endTag: "</row>"
				}, n += "<row r=\"" + (S + a) + "\" " + f + " spans=\"1:" + Math.max(l + d - 1, 1) + "\">", n += "<c r=\"" + m + "\" " + (j.styleIndexMap[p] ? " s=\"" + j.styleIndexMap[p] + "\" " : "") + " t=\"s\"><v>" + N + "</v></c>", n += "</row>", N++, P[t.text] = t.text, t.multiStyleValue && Array.isArray(t.multiStyleValue) ? M += w(t.multiStyleValue, j.commentSyntax.value, p) : M += "<si><t>" + C(t.text) + "</t></si>"), S += a + u + 1;
			}
			let r = i.headerStyleKey ? i.headerStyleKey : null, o = 0;
			if (typeof i.shiftLeft == "number" && i.shiftLeft >= 0 && (o = i.shiftLeft), g && (_ += "<tableColumns count=\"" + i.headers.length + "\">", de ||= d?.folder("tables")), u.start = D(s, o) + "" + S, u.end = D(s, o + i.headers.length - 1) + "" + (S + i.data.length), i.headers.forEach((e, t) => {
				if (g && (_ += "<tableColumn id=\"" + (t + 1) + "\" name=\"" + e.text + "\"/>"), o && (t += o), e.formula && st.push(t), e.conditionalFormatting && O && ct.push(t), ot.push(e.label), i.mergeRowDataCondition && typeof i.mergeRowDataCondition == "function" && i.mergeRowDataCondition(e, null, t, !0) === !0 && (lt[D(s, t)] = {
					inProgress: !0,
					start: S
				}), i.styleCellCondition && typeof i.styleCellCondition == "function" && (r = i.styleCellCondition(e, e, S, t, !0, b) || r), e.size && e.size > 0 && (ue += "<col min=\"" + (t + 1) + "\" max=\"" + (t + 1) + "\" width=\"" + e.size + "\" customWidth=\"1\" />"), i.withoutHeader) return;
				let n = D(s, t) + "" + S;
				if (typeof i.commentCondition == "function") {
					let n = i.commentCondition(e, null, e.label, S, t, !0);
					(typeof n == "string" || typeof n == "object" && n) && (e.comment = n);
				}
				if (e.comment) {
					X = !0;
					let r = y(e.comment, j.commentSyntax.value, E), i = Z.length;
					if (r.hasAuthor && r.author !== void 0) {
						let e = r.author.toString(), t = Z.indexOf(e);
						t < 0 ? Z.push(e) : i = t;
					}
					at.push({
						row: S - 1,
						col: t
					}), it += x(n, r.commentStr, r.commentStyle, i);
				}
				let c = Y && Y[n];
				if (c) {
					let e = v(n, c, a, j.styleIndexMap);
					e.needCalcChain && (V = !0, B += e.chainCell), R += e.cell, delete Y[n];
				} else {
					if (R += "<c r=\"" + D(s, t) + S + "\" " + (r && j.styleIndexMap[r] ? " s=\"" + j.styleIndexMap[r] + "\" " : "") + " t=\"s\"><v>" + N + "</v></c>", typeof i.multiStyleCondition == "function") {
						let n = i.multiStyleCondition(e, null, e.label, S, t, !0);
						n && (e.multiStyleValue = n);
					}
					e.multiStyleValue && Array.isArray(e.multiStyleValue) ? M += w(e.multiStyleValue, j.commentSyntax.value, r || "") : M += "<si><t>" + C(e.text) + "</t></si>", P[e.text] = e.text, N++;
				}
			}), g && (_ += "</tableColumns>"), i.withoutHeader) R += n;
			else {
				let t = "<row r=\"" + S + "\" spans=\"1:" + Math.max(e, 1) + "\" " + (i.headerHeight ? "ht=\"" + i.headerHeight + "\" customHeight=\"1\"" : "") + (i.headerRowOption ? Object.keys(i.headerRowOption).reduce((e, t) => e + " " + t + "=\"" + i.headerRowOption[t] + "\" ", "  ") : "") + ">";
				c[S] = {
					startTag: t,
					endTag: "</row>",
					details: R
				}, R = n + t + R + "</row>", S++;
			}
			if (Array.isArray(i.data)) {
				let n = i.mapSheetDataOption && i.mapSheetDataOption.outlineLevel ? i.mapSheetDataOption.outlineLevel : "outlineLevel", r = i.mapSheetDataOption && i.mapSheetDataOption.hidden ? i.mapSheetDataOption.hidden : "hidden", l = i.mapSheetDataOption && i.mapSheetDataOption.height ? i.mapSheetDataOption.height : "height", u = i.data.length;
				i.data.forEach((d, f) => {
					if (d.mergeType) for (let e = 0; e < d.mergeType.length; e++) {
						let n = d.mergeType[e], r = d.mergeStart[e], i = d.mergeValue[t], a = "";
						a = n == "both" ? D(s, r) + "" + S + ":" + D(s, r + i[1]) + (S + i[0]) : n == "col" ? D(s, r) + "" + S + ":" + D(s, r + i[0]) + S : D(s, r) + "" + S + ":" + D(s, r) + (S + i[0]), J.push(a);
					}
					let p = d.rowStyle, m = "<row r=\"" + S + "\" spans=\"1:" + Math.max(e, 1) + "\" " + (l in d ? "ht=\"" + d[l] + "\" customHeight=\"1\"" : "") + (n in d ? " outlineLevel=\"" + d[n] + "\"" : "") + (r in d ? " hidden=\"" + d[r] + "\"" : "") + " >";
					R += m;
					let h = "";
					ot.forEach((e, t) => {
						o && (t += o);
						let n = +d[e], r = i.convertStringToNumber && !isNaN(n) ? n : d[e];
						typeof r == "boolean" && (r += "");
						let c = p;
						if (i.styleCellCondition && typeof i.styleCellCondition == "function" && (c = i.styleCellCondition(r, d, S, t, !1, b) || p), i.mergeRowDataCondition && typeof i.mergeRowDataCondition == "function") {
							let n = i.mergeRowDataCondition(r, e, t, !1), a = D(s, t), o = lt[a];
							n === !0 ? (!o || o && !o.inProgress) && (lt[a] = {
								inProgress: !0,
								start: S
							}) : o && o.inProgress && (J.push(a + o.start + ":" + a + (S - 1)), lt[a] = {
								inProgress: !1,
								start: -1
							});
						}
						r === void 0 && (r = "");
						let l = D(s, t) + "" + S;
						if (typeof i.commentCondition == "function") {
							let n = i.commentCondition(r, d, e, S, t, !1);
							(typeof n == "string" || typeof n == "object" && n) && (typeof d.comment != "object" && (d.comment = {}), d.comment[e] = n);
						}
						if (typeof d.comment == "object" && e in d.comment) {
							let n = d.comment[e];
							X = !0;
							let r = y(n ?? "", j.commentSyntax.value, E);
							r.hasAuthor && r.author !== void 0 && Z.push(r.author.toString()), at.push({
								row: S - 1,
								col: t
							});
							let i = Z.length;
							if (r.hasAuthor && r.author !== void 0) {
								let e = r.author.toString(), t = Z.indexOf(e);
								t < 0 ? Z.push(e) : i = t;
							}
							it += x(l, r.commentStr, r.commentStyle, i);
						}
						let u = Y && Y[l];
						if (u) {
							let e = v(l, u, a, j.styleIndexMap);
							e.needCalcChain && (V = !0, B += e.chainCell), R += e.cell, h += e.cell, delete Y[l];
						} else if (typeof r == "string") {
							let n = "<c r=\"" + D(s, t) + S + "\" t=\"s\" " + (c && j.styleIndexMap[c] ? "s=\"" + j.styleIndexMap[c] + "\"" : "") + "><v>" + N + "</v></c>";
							if (h += n, R += n, typeof i.multiStyleCondition == "function") {
								let n = i.multiStyleCondition(r, d, e, S, t, !1);
								n && ("multiStyleValue" in d && d.multiStyleValue !== void 0 || (d.multiStyleValue = {}), d.multiStyleValue[e] = n);
							}
							"multiStyleValue" in d && d.multiStyleValue && e in d.multiStyleValue && Array.isArray(d.multiStyleValue[e]) ? M += w(d.multiStyleValue[e], j.commentSyntax.value, c || "") : M += "<si><t>" + C(r) + "</t></si>", P[r] = r, N++;
						} else {
							let e = "<c r=\"" + D(s, t) + S + "\" " + (c && j.styleIndexMap[c] ? "s=\"" + j.styleIndexMap[c] + "\"" : "") + "><v>" + r + "</v></c>";
							R += e, h += e;
						}
					}), u - 1 == f && Object.entries(lt).forEach(([e, t]) => {
						t.inProgress && J.push(e + t.start + ":" + e + S);
					}), c[S] = {
						startTag: m,
						endTag: "</row>",
						details: h
					}, S++, R += "</row>";
				}), i.sortAndFilter && (i.sortAndFilter.mode == "all" ? H += "<autoFilter ref=\"A1:" + D(s, e - 1) + (S - 1) + "\" />" : typeof i.sortAndFilter.ref == "string" && i.sortAndFilter.ref.length > 0 && (H += "<autoFilter ref=\"" + i.sortAndFilter.ref + "\" />"));
			}
			if (st.length > 0 && st.forEach((e) => {
				let t = i.shiftLeft ? i.shiftLeft : 0, n = i.headers[e - t];
				if (!n?.formula) return;
				let r = D(s, e);
				Y[r + "" + S] = {
					start: i.withoutHeader ? r + "1" : r + "2",
					end: r + "" + (S - 1),
					type: n.formula.type,
					...n.formula.styleId ? { styleId: n.formula.styleId } : {}
				};
			}), ct.length > 0 && O && ct.forEach((e) => {
				let t = i.headers[e];
				t?.conditionalFormatting && rt.push({
					...t.conditionalFormatting,
					start: i.withoutHeader ? D(s, e) + "1" : D(s, e) + "2",
					end: D(s, e) + "" + (S - 1)
				});
			}), Y) {
				let t = Object.keys(Y).sort((e, t) => e > t ? 1 : -1);
				if (t.length) {
					let n = {};
					t.forEach((e) => {
						if (!Y[e]) return;
						let t = v(e, Y[e], a, j.styleIndexMap);
						t.needCalcChain && (V = !0, B += t.chainCell), n[t.row] ? n[t.row] += t.cell : n[t.row] = t.cell;
					}), Object.entries(n).sort((e, t) => +e[0] > +t[0] ? 1 : -1).forEach(([t, n]) => {
						let r = c[t];
						if (r) {
							let e = r.startTag + r.details + n + r.endTag, t = RegExp(r.startTag + "[\\n\\s\\S]*?</row>");
							R = R.replace(t, e);
						} else R += "<row r=\"" + t + "\" spans=\"1:" + Math.max(e, 1) + "\"  >" + n + "</row>", c[t] = {
							startTag: "<row r=\"" + t + "\" spans=\"1:" + Math.max(e, 1) + "\"  >",
							endTag: "</row>",
							details: n
						};
					});
				}
			}
		}
		t > 0 && (te += "<Override    ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"    PartName=\"/xl/worksheets/sheet" + (t + 1) + ".xml\" />");
		let rn = i.name ? i.name : "sheet" + (t + 1), an = i.state ? i.state : "visible";
		ne += "<sheet state=\"" + an + "\" name=\"" + rn + "\" sheetId=\"" + (t + 1) + "\" r:id=\"rId" + (I + 1) + "\" />", re += "<Relationship Id=\"rId" + (I + 1) + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet\" Target=\"worksheets/sheet" + (t + 1) + ".xml\" />", ie += "<vt:lpstr>sheet" + (t + 1) + "</vt:lpstr>", i.selected && (ae = !0, oe = t);
		let on = i.sortAndFilter ? "filterMode=\"1\"" : "", sn = -1;
		tn && await tn.then((e) => {
			sn = e.ref, f?.file(e.name, e.image);
		});
		let cn = !1, ln = "", un = "";
		nn && (cn = !0, await nn.then((e) => {
			let t = "";
			e.forEach((e, n) => {
				let r = n + 1, i = e.image, a = e.name, c = e.obj.from, l = e.obj.to, u = e.obj.margin, d = e.obj.type, p = e.obj.extent;
				p === void 0 && (p = {
					cx: 2e5,
					cy: 2e5
				});
				let m = {
					start: {
						col: 0,
						row: 0,
						mL: 0,
						mT: 0
					},
					end: {
						col: 1,
						row: 1,
						mR: 0,
						mB: 0
					}
				};
				if (typeof c == "string" && c.length >= 2) {
					let e = o(c, s);
					m.start = { ...e }, m.end = {
						col: e.col + 1,
						row: e.row + 1
					};
				}
				if (typeof l == "string" && l.length >= 2) {
					let e = o(l, s);
					e.row += 1, e.col += 1, m.end = { ...e };
				}
				m.end.mR = 0, m.end.mB = 0, m.start.mL = 0, m.start.mT = 0, u && (m.end.mR = u.right ?? u.all ?? 0, m.end.mB = u.bottom ?? u.all ?? 0, m.start.mL = u.left ?? u.all ?? 0, m.start.mT = u.top ?? u.all ?? 0), ln += d == "one" ? "<xdr:oneCellAnchor><xdr:from><xdr:col>" + m.start.col + "</xdr:col><xdr:colOff>" + m.start.mT + "</xdr:colOff><xdr:row>" + m.start.row + "</xdr:row><xdr:rowOff>" + m.start.mL + "</xdr:rowOff></xdr:from><xdr:ext cx=\"" + p.cx + "\" cy=\"" + p.cy + "\"/><xdr:pic><xdr:nvPicPr><xdr:cNvPr id=\"" + r + "\" name=\"Picture " + r + "\"></xdr:cNvPr><xdr:cNvPicPr preferRelativeResize=\"0\" /></xdr:nvPicPr><xdr:blipFill><a:blip xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:embed=\"rId" + r + "\"></a:blip><a:stretch><a:fillRect /></a:stretch></xdr:blipFill><xdr:spPr><a:prstGeom prst=\"rect\"><a:avLst /></a:prstGeom><a:noFill /></xdr:spPr></xdr:pic><xdr:clientData /></xdr:oneCellAnchor>" : "<xdr:twoCellAnchor editAs=\"oneCell\"><xdr:from><xdr:col>" + m.start.col + "</xdr:col><xdr:colOff>" + m.start.mT + "</xdr:colOff><xdr:row>" + m.start.row + "</xdr:row><xdr:rowOff>" + m.start.mL + "</xdr:rowOff></xdr:from><xdr:to><xdr:col>" + m.end.col + "</xdr:col><xdr:colOff>" + m.end.mB + "</xdr:colOff><xdr:row>" + m.end.row + "</xdr:row><xdr:rowOff>" + m.end.mR + "</xdr:rowOff></xdr:to><xdr:pic><xdr:nvPicPr><xdr:cNvPr id=\"" + r + "\" name=\"Picture " + r + "\"></xdr:cNvPr><xdr:cNvPicPr preferRelativeResize=\"0\" /></xdr:nvPicPr><xdr:blipFill><a:blip xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" r:embed=\"rId" + r + "\"></a:blip><a:stretch><a:fillRect /></a:stretch></xdr:blipFill><xdr:spPr><a:prstGeom prst=\"rect\"><a:avLst /></a:prstGeom><a:noFill /></xdr:spPr></xdr:pic><xdr:clientData /></xdr:twoCellAnchor>", f?.file(a, i), t += "<Relationship Id=\"rId" + r + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/image\" Target=\"../media/" + a + "\" />";
			}), un = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">" + t + "</Relationships>";
		})), J = [...new Set(J)];
		let dn = "", $ = 1;
		rt.length > 0 && O && (dn = rt.reduce((e, t) => {
			if (t.type == "cells") return t.operator == "ct" ? e + "<conditionalFormatting sqref=\"" + t.start + ":" + t.end + "\"><cfRule type=\"containsText\" dxfId=\"" + (t.styleId && A[t.styleId] ? A[t.styleId] : 0) + "\" priority=\"" + (t.priority ? t.priority : $++) + "\"  operator=\"containsText\" text=\"" + t.value + "\"><formula>NOT(ISERROR(SEARCH(\"" + t.value + "\"," + t.start + ")))</formula></cfRule></conditionalFormatting>" : t.operator === void 0 || r[t.operator] === void 0 ? e : e + "<conditionalFormatting sqref=\"" + t.start + ":" + t.end + "\"><cfRule type=\"cellIs\" dxfId=\"" + (t.styleId && A[t.styleId] !== void 0 ? A[t.styleId] : 0) + "\" priority=\"" + (t.priority ? t.priority : $++) + "\" operator=\"" + r[t.operator] + "\">" + (Array.isArray(t.value) ? t.value.reduce((e, t) => e + "<formula>" + t.value + "</formula>", "") : "<formula>" + t.value + "</formula>") + "</cfRule></conditionalFormatting>";
			if (t.type == "top") return e + "<conditionalFormatting sqref=\"" + t.start + ":" + t.end + "\"><cfRule type=\"" + (t.operator ? "aboveAverage" : "top10") + "\" dxfId=\"" + (t.styleId && A[t.styleId] !== void 0 ? A[t.styleId] : 0) + "\" priority=\"" + (t.priority ? t.priority : $++) + "\" " + (t.bottom ? "bottom=\"1\"" : "") + " " + (t.percent ? "percent=\"1\"" : "") + "  rank=\"" + t.value + "\" " + (t.operator == "belowAverage" ? "aboveAverage=\"0\"" : "") + "/></conditionalFormatting>";
			if (t.type == "iconSet") {
				let n = "";
				return t.operator === void 0 ? e : (n = t.operator.indexOf("5") == 0 ? "<cfvo type=\"percent\" val=\"0\"/><cfvo type=\"percent\" val=\"20\"/><cfvo type=\"percent\" val=\"40\"/><cfvo type=\"percent\" val=\"60\"/><cfvo type=\"percent\" val=\"80\"/>" : t.operator.indexOf("4") == 0 ? "<cfvo type=\"percent\" val=\"0\"/><cfvo type=\"percent\" val=\"25\"/><cfvo type=\"percent\" val=\"50\"/><cfvo type=\"percent\" val=\"75\"/>" : "<cfvo type=\"percent\" val=\"0\"/><cfvo type=\"percent\" val=\"33\"/><cfvo type=\"percent\" val=\"67\"/>", e + "<conditionalFormatting sqref=\"" + t.start + ":" + t.end + "\"><cfRule type=\"iconSet\" priority=\"" + (t.priority ? t.priority : $++) + "\"><iconSet iconSet=\"" + t.operator + "\">" + n + "</iconSet></cfRule></conditionalFormatting>");
			}
			return t.type == "colorScale" ? e + "<conditionalFormatting sqref=\"" + t.start + ":" + t.end + "\"><cfRule type=\"colorScale\" priority=\"" + (t.priority ? t.priority : $++) + "\"><colorScale><cfvo type=\"min\"/>" + (t.operator == "percentile" ? "<cfvo type=\"percentile\" val=\"" + t.value + "\"/>" : "") + "<cfvo type=\"max\"/>" + (t.colors && Array.isArray(t.colors) ? t.colors.reduce((e, t) => e + "<color rgb=\"" + p(t, n) + "\"/>", "") : "<color rgb=\"FFF8696B\"/><color rgb=\"FFFFEB84\"/><color rgb=\"FF63BE7B\"/>") + "</colorScale></cfRule></conditionalFormatting>" : t.type == "dataBar" ? e + "<conditionalFormatting sqref=\"" + t.start + ":" + t.end + "\"><cfRule type=\"dataBar\" priority=\"" + (t.priority ? t.priority : $++) + "\"><dataBar><cfvo type=\"min\"/><cfvo type=\"max\"/>" + (t.colors && Array.isArray(t.colors) ? t.colors.reduce((e, t) => e + "<color rgb=\"" + p(t, n) + "\"/>", "") : "<color rgb=\"FF638EC6\"/>") + "</dataBar></cfRule></conditionalFormatting>" : e;
		}, "")), (K || X || cn) && m == null && (m = d?.folder("drawings")), cn && h == null && (h = m?.folder("_rels")), F["sheet" + (t + 1)] = {
			indexId: I + 1,
			key: "sheet" + (t + 1),
			sheetName: rn,
			sheetDataTableColumns: _,
			backgroundImageRef: sn,
			sheetDimensions: u,
			asTable: g || !1,
			sheetDataString: R,
			sheetDropDown: ee(i.dropDowns),
			sheetBreakLine: dt,
			viewType: G,
			hasComment: X,
			drawersContent: ln,
			cFDataString: dn,
			sheetMargin: en,
			sheetHeaderFooter: ut,
			isPortrait: Q,
			drawersRels: un,
			hasImages: cn,
			hasCheckbox: K,
			formRel: tt,
			checkboxDrawingContent: q,
			checkboxForm: z,
			checkboxSheetContent: nt,
			checkboxShape: et,
			commentString: it,
			sheetValidation: i.dataValidations ?? [],
			commentAuthor: Z,
			shapeCommentRowCol: at,
			splitOption: U,
			sheetViewProperties: W,
			sheetSizeString: ue.length > 0 ? "<cols>" + ue + "</cols>" : "",
			protectionOption: i.protectionOption ? Object.keys(i.protectionOption).reduce((e, t) => e + " " + t + "=\"" + i.protectionOption[t] + "\" ", "<sheetProtection ") + "/>" : "",
			merges: J.length > 0 ? J.reduce((e, t) => e + " <mergeCell ref=\"" + t + "\" />", "<mergeCells count=\"" + J.length + "\">") + " </mergeCells>" : "",
			selectedView: !!i.selected,
			sheetSortFilter: H,
			tabColor: i.tabColor ? "<sheetPr codeName=\"Sheet" + (t + 1) + "\" " + on + " ><tabColor rgb=\"" + i.tabColor.replace("#", "") + "\" /></sheetPr>" : "<sheetPr " + on + " ><outlinePr summaryBelow=\"0\" summaryRight=\"0\" /></sheetPr>"
		}, I++;
	}
	V && (I++, re += "<Relationship Id=\"rId" + I + "\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/calcChain\" Target=\"calcChain.xml\"/>", d?.file("calcChain.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<calcChain xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\">" + B + "</calcChain>"));
	let H = Object.keys(F);
	c.folder("_rels")?.file(".rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"> <Relationship Id=\"rId3\"  Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties\"  Target=\"docProps/app.xml\" /> <Relationship Id=\"rId2\"  Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\"  Target=\"docProps/core.xml\" /> <Relationship Id=\"rId1\"  Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument\"  Target=\"xl/workbook.xml\" /></Relationships>");
	let U = c.folder("docProps");
	U?.file("core.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<cp:coreProperties xmlns:cp=\"http://schemas.openxmlformats.org/package/2006/metadata/core-properties\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" xmlns:dcterms=\"http://purl.org/dc/terms/\" xmlns:dcmitype=\"http://purl.org/dc/dcmitype/\" xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\">" + (e.creator ? "<dc:creator>" + e.creator + "</dc:creator>" : "") + (e.created ? "<dcterms:created xsi:type=\"dcterms:W3CDTF\">" + e.created + "</dcterms:created>" : "") + (e.modified ? "<dcterms:modified xsi:type=\"dcterms:W3CDTF\">" + e.modified + "</dcterms:modified>" : "") + "</cp:coreProperties>"), U?.file("app.xml", (
	// src/utils/content-generator/app.ts
	function(e, t) {
		return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<Properties xmlns=\"http://schemas.openxmlformats.org/officeDocument/2006/extended-properties\" xmlns:vt=\"http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes\"><Application>Microsoft Excel</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop><HeadingPairs><vt:vector size=\"2\" baseType=\"variant\"><vt:variant><vt:lpstr>Worksheets</vt:lpstr></vt:variant><vt:variant><vt:i4>" + e + "</vt:i4></vt:variant></vt:vector></HeadingPairs><TitlesOfParts><vt:vector size=\"" + e + "\" baseType=\"lpstr\"> " + t + "</vt:vector></TitlesOfParts><Company></Company><LinksUpToDate>false</LinksUpToDate><SharedDoc>false</SharedDoc><HyperlinksChanged>false</HyperlinksChanged><AppVersion>16.0300</AppVersion></Properties>";
	})(u, ie)), d?.file("workbook.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<workbook xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:mx=\"http://schemas.microsoft.com/office/mac/excel/2008/main\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" xmlns:mv=\"urn:schemas-microsoft-com:mac:vml\" xmlns:x14=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/main\" xmlns:x15=\"http://schemas.microsoft.com/office/spreadsheetml/2010/11/main\" xmlns:x14ac=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac\" xmlns:xm=\"http://schemas.microsoft.com/office/excel/2006/main\"> <workbookPr />" + (ae || e.hidden ? "<bookViews><workbookView " + (e.hidden ? "visibility=\"hidden\" " : "") + "xWindow=\"3540\" yWindow=\"1365\" windowWidth=\"21600\" windowHeight=\"11325\" activeTab=\"" + (oe ?? 0) + "\"/></bookViews>" : "") + " <sheets>  " + ne + " </sheets> <definedNames /> <calcPr /></workbook>"), d?.file("sharedStrings.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<sst xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" count=\"" + (N - 1) + "\" uniqueCount=\"" + Object.keys(P).length + "\"> " + M + "</sst>"), (d?.folder("_rels"))?.file("workbook.xml.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"> <Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme\" Target=\"theme/theme1.xml\" /> <Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles\" Target=\"styles.xml\" /> <Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings\" Target=\"sharedStrings.xml\" /> " + re + " </Relationships>"), (d?.folder("theme"))?.file("theme1.xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"  name=\"Office Theme\"><a:themeElements><a:clrScheme name=\"Office\"><a:dk1><a:sysClr val=\"windowText\" lastClr=\"000000\"/></a:dk1><a:lt1><a:sysClr val=\"window\" lastClr=\"FFFFFF\"/></a:lt1><a:dk2><a:srgbClr val=\"44546A\"/></a:dk2><a:lt2><a:srgbClr val=\"E7E6E6\"/></a:lt2><a:accent1><a:srgbClr val=\"5B9BD5\"/></a:accent1><a:accent2><a:srgbClr val=\"ED7D31\"/></a:accent2><a:accent3><a:srgbClr val=\"A5A5A5\"/></a:accent3><a:accent4><a:srgbClr val=\"FFC000\"/></a:accent4><a:accent5><a:srgbClr val=\"4472C4\"/></a:accent5><a:accent6><a:srgbClr val=\"70AD47\"/></a:accent6><a:hlink><a:srgbClr val=\"0563C1\"/></a:hlink><a:folHlink><a:srgbClr val=\"954F72\"/></a:folHlink></a:clrScheme><a:fontScheme name=\"" + (e.mainFontFamily ?? "Office") + "\"><a:majorFont><a:latin typeface=\"" + (e.mainFontFamily ?? "Calibri Light") + "\" panose=\"020F0302020204030204\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"游ゴシック Light\"/><a:font script=\"Hang\" typeface=\"맑은 고딕\"/><a:font script=\"Hans\" typeface=\"等线 Light\"/><a:font script=\"Hant\" typeface=\"新細明體\"/><a:font script=\"Arab\" typeface=\"Times New Roman\"/><a:font script=\"Hebr\" typeface=\"Times New Roman\"/><a:font script=\"Thai\" typeface=\"Tahoma\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"MoolBoran\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Times New Roman\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/></a:majorFont><a:minorFont><a:latin typeface=\"" + (e.mainFontFamily ?? "Calibri") + "\" panose=\"020F0502020204030204\"/><a:ea typeface=\"\"/><a:cs typeface=\"\"/><a:font script=\"Jpan\" typeface=\"游ゴシック\"/><a:font script=\"Hang\" typeface=\"맑은 고딕\"/><a:font script=\"Hans\" typeface=\"等线\"/><a:font script=\"Hant\" typeface=\"新細明體\"/><a:font script=\"Arab\" typeface=\"Arial\"/><a:font script=\"Hebr\" typeface=\"Arial\"/><a:font script=\"Thai\" typeface=\"Tahoma\"/><a:font script=\"Ethi\" typeface=\"Nyala\"/><a:font script=\"Beng\" typeface=\"Vrinda\"/><a:font script=\"Gujr\" typeface=\"Shruti\"/><a:font script=\"Khmr\" typeface=\"DaunPenh\"/><a:font script=\"Knda\" typeface=\"Tunga\"/><a:font script=\"Guru\" typeface=\"Raavi\"/><a:font script=\"Cans\" typeface=\"Euphemia\"/><a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/><a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/><a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/><a:font script=\"Thaa\" typeface=\"MV Boli\"/><a:font script=\"Deva\" typeface=\"Mangal\"/><a:font script=\"Telu\" typeface=\"Gautami\"/><a:font script=\"Taml\" typeface=\"Latha\"/><a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/><a:font script=\"Orya\" typeface=\"Kalinga\"/><a:font script=\"Mlym\" typeface=\"Kartika\"/><a:font script=\"Laoo\" typeface=\"DokChampa\"/><a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/><a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/><a:font script=\"Viet\" typeface=\"Arial\"/><a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/><a:font script=\"Geor\" typeface=\"Sylfaen\"/></a:minorFont></a:fontScheme><a:fmtScheme name=\"Office\"><a:fillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"110000\"/><a:satMod val=\"105000\"/><a:tint val=\"67000\"/></a:schemeClr></a:gs><a:gs pos=\"50000\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"105000\"/><a:satMod val=\"103000\"/><a:tint val=\"73000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"105000\"/><a:satMod val=\"109000\"/><a:tint val=\"81000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"5400000\" scaled=\"0\"/></a:gradFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:satMod val=\"103000\"/><a:lumMod val=\"102000\"/><a:tint val=\"94000\"/></a:schemeClr></a:gs><a:gs pos=\"50000\"><a:schemeClr val=\"phClr\"><a:satMod val=\"110000\"/><a:lumMod val=\"100000\"/><a:shade val=\"100000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:lumMod val=\"99000\"/><a:satMod val=\"120000\"/><a:shade val=\"78000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"5400000\" scaled=\"0\"/></a:gradFill></a:fillStyleLst><a:lnStyleLst><a:ln w=\"6350\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/><a:miter lim=\"800000\"/></a:ln><a:ln w=\"12700\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/><a:miter lim=\"800000\"/></a:ln><a:ln w=\"19050\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/><a:miter lim=\"800000\"/></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst><a:outerShdw blurRad=\"57150\" dist=\"19050\" dir=\"5400000\" algn=\"ctr\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"63000\"/></a:srgbClr></a:outerShdw></a:effectLst></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:solidFill><a:schemeClr val=\"phClr\"><a:tint val=\"95000\"/><a:satMod val=\"170000\"/></a:schemeClr></a:solidFill><a:gradFill rotWithShape=\"1\"><a:gsLst><a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"93000\"/><a:satMod val=\"150000\"/><a:shade val=\"98000\"/><a:lumMod val=\"102000\"/></a:schemeClr></a:gs><a:gs pos=\"50000\"><a:schemeClr val=\"phClr\"><a:tint val=\"98000\"/><a:satMod val=\"130000\"/><a:shade val=\"90000\"/><a:lumMod val=\"103000\"/></a:schemeClr></a:gs><a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"63000\"/><a:satMod val=\"120000\"/></a:schemeClr></a:gs></a:gsLst><a:lin ang=\"5400000\" scaled=\"0\"/></a:gradFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>");
	let W = d?.folder("worksheets"), G = [], K = [], q = [];
	if (H.forEach((e, t) => {
		var n;
		let r = F[e];
		if (!r) return;
		let i = "", a = {
			form: !1,
			drawing: !1,
			vmlDrwing: !1,
			comment: !1,
			table: !1,
			sheetDrawingsPushed: !1
		}, o = r.sheetDataTableColumns;
		if (o.length > 0) {
			K.push("table" + (t + 1) + ".xml");
			let e = r.asTable, n = r.sheetDimensions;
			de?.file("table" + (t + 1) + ".xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<table xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" mc:Ignorable=\"xr xr3\" xmlns:xr=\"http://schemas.microsoft.com/office/spreadsheetml/2014/revision\" xmlns:xr3=\"http://schemas.microsoft.com/office/spreadsheetml/2016/revision3\" id=\"" + (t + 1) + "\"  name=\"Table" + (t + 1) + "\" displayName=\"Table" + (t + 1) + "\" ref=\"" + n.start + ":" + n.end + "\" totalsRowShown=\"0\"><autoFilter ref=\"" + n.start + ":" + n.end + "\"/>" + o + "<tableStyleInfo name=\"TableStyle" + (e.type ? e.type : "Medium") + (e.styleNumber ? e.styleNumber : 2) + "\" showFirstColumn=\"" + (e.firstColumn ? e.firstColumn : "0") + "\" showLastColumn=\"" + (e.lastColumn ? e.lastColumn : "0") + "\" showRowStripes=\"" + (e.rowStripes ? e.rowStripes : "1") + "\" showColumnStripes=\"" + (e.columnStripes ? e.columnStripes : "0") + "\"/></table>"), i += "<Relationship Id=\"rId15\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/table\" Target=\"../tables/table" + (t + 1) + ".xml\"/>";
		}
		let s = "drawing" + (q.length + 1) + ".xml";
		if (r.hasImages && (q.push(s), a.sheetDrawingsPushed = !0, h?.file(s + ".rels", r.drawersRels.toString()), a.drawing = !0, i += "<Relationship Id=\"rId2\"  Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing\"  Target=\"../drawings/" + s + "\" />"), r.hasCheckbox && (a.sheetDrawingsPushed || q.push(s), i += "<Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing\" Target=\"../drawings/vmlDrawing" + (t + 1) + ".vml\" />" + (a.drawing ? "" : "<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing\" Target=\"../drawings/" + s + "\" />"), a.drawing = !0, a.vmlDrwing = !0, i += r.formRel), (r.hasCheckbox || r.hasImages) && m?.file(s, "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<xdr:wsDr xmlns:xdr=\"http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing\"  xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\"  xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"  xmlns:c=\"http://schemas.openxmlformats.org/drawingml/2006/chart\"  xmlns:cx=\"http://schemas.microsoft.com/office/drawing/2014/chartex\"  xmlns:cx1=\"http://schemas.microsoft.com/office/drawing/2015/9/8/chartex\"  xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"  xmlns:dgm=\"http://schemas.openxmlformats.org/drawingml/2006/diagram\"  xmlns:x3Unk=\"http://schemas.microsoft.com/office/drawing/2010/slicer\"  xmlns:sle15=\"http://schemas.microsoft.com/office/drawing/2012/slicer\">" + (r.hasImages ? r.drawersContent : "") + (r.hasCheckbox ? r.checkboxDrawingContent : "") + "</xdr:wsDr>"), r.hasComment) {
			G.push(t + 1);
			let e = r.commentAuthor;
			d?.file("comments" + (t + 1) + ".xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<comments xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"  xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"  xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\"><authors>" + (Array.isArray(e) && e.length > 0 ? e.reduce((e, t) => e + "<author>" + t + "</author>", "") : "<author></author>") + "</authors><commentList>" + r.commentString + "</commentList></comments>"), i += "<Relationship Id=\"rId1\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments\" Target=\"../comments" + (t + 1) + ".xml\" />" + (a.vmlDrwing ? "" : "<Relationship Id=\"rId3\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing\" Target=\"../drawings/vmlDrawing" + (t + 1) + ".vml\" />");
		}
		(r.hasComment || r.hasCheckbox) && m?.file("vmlDrawing" + (t + 1) + ".vml", "<xml xmlns:p=\"http://schemas.openxmlformats.org/presentationml/2006/main\" xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\" xmlns:oa=\"urn:schemas-microsoft-com:office:activation\" xmlns:x=\"urn:schemas-microsoft-com:office:excel\" xmlns:pvml=\"urn:schemas-microsoft-com:office:powerpoint\"><o:shapelayout v:ext=\"edit\"><o:idmap v:ext=\"edit\" data=\"1\"/></o:shapelayout>" + (r.hasCheckbox ? R.checkbox + r.checkboxShape : "") + (r.hasComment ? "  <v:shapetype id=\"_x0000_t202\" coordsize=\"21600,21600\" o:spt=\"202\"     path=\"m,l,21600r21600,l21600,xe\">    <v:stroke joinstyle=\"miter\"/>    <v:path gradientshapeok=\"t\" o:connecttype=\"rect\"/>  </v:shapetype>" + r.shapeCommentRowCol.reduce((e, t) => e + "<v:shape id=\"_x0000_s1025\" type=\"#_x0000_t202\" style='position:absolute;margin-left:77.25pt;margin-top:23.25pt;width:264pt;height:42.75pt;z-index:1;visibility:hidden' fillcolor=\"#ffffe1\">  <v:fill color2=\"#ffffe1\"/>  <v:shadow on=\"t\" color=\"black\" obscured=\"t\"/>  <v:path o:connecttype=\"none\"/>  <v:textbox>   <div style='text-align:left'></div>  </v:textbox>  <x:ClientData ObjectType=\"Note\">   <x:MoveWithCells/>   <x:SizeWithCells/>   <x:Anchor>    1, 15, 1, 10, 5, 15, 4, 4</x:Anchor>   <x:AutoFill>False</x:AutoFill>   <x:Row>" + t.row + "</x:Row>   <x:Column>" + t.col + "</x:Column>  </x:ClientData></v:shape>", "") : "") + "</xml>"), r.backgroundImageRef > 0 && (i += "<Relationship Id=\"rId16\" Type=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships/image\" Target=\"../media/image" + r.backgroundImageRef + ".png\"/>"), (r.hasImages || r.hasComment || r.hasCheckbox || o.length > 0 || r.backgroundImageRef > 0) && (W?.folder("_rels"))?.file("sheet" + (t + 1) + ".xml.rels", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"> " + i + "</Relationships>");
		let c = "";
		c = r.selectedView || r.splitOption ? "<sheetViews><sheetView tabSelected=\"1\"" + r.sheetViewProperties + (r.viewType.length > 0 ? " view=\"" + r.viewType + "\"" : "") + " workbookViewId=\"0\">" + r.splitOption + (r.selectedView ? "<selection activeCell=\"A0\" sqref=\"A0\" />" : "") + "</sheetView></sheetViews>" : "<sheetViews><sheetView workbookViewId=\"0\"" + r.sheetViewProperties + (r.viewType.length > 0 ? " view=\"" + r.viewType + "\"" : "") + "/></sheetViews>", W?.file(r.key + ".xml", "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\" xmlns:r=\"http://schemas.openxmlformats.org/officeDocument/2006/relationships\" xmlns:mx=\"http://schemas.microsoft.com/office/mac/excel/2008/main\" xmlns:xdr=\"http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing\"  xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\" xmlns:mv=\"urn:schemas-microsoft-com:mac:vml\" xmlns:xr=\"http://schemas.microsoft.com/office/spreadsheetml/2014/revision\" xmlns:xr2=\"http://schemas.microsoft.com/office/spreadsheetml/2015/revision2\" xmlns:xr3=\"http://schemas.microsoft.com/office/spreadsheetml/2016/revision3\" xmlns:x14=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/main\" xmlns:x15=\"http://schemas.microsoft.com/office/spreadsheetml/2010/11/main\" xmlns:x14ac=\"http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac\" xmlns:xm=\"http://schemas.microsoft.com/office/excel/2006/main\">" + r.tabColor + c + "<sheetFormatPr customHeight=\"1\" defaultColWidth=\"12.63\" defaultRowHeight=\"15.75\" />" + r.sheetSizeString + "<sheetData>" + r.sheetDataString + "</sheetData>" + r.sheetDropDown + r.protectionOption + r.sheetSortFilter + r.merges + r.cFDataString + (r.hasImages || r.hasCheckbox ? "<drawing r:id=\"rId2\" />" : "") + (r.hasComment || r.hasCheckbox ? "<legacyDrawing r:id=\"rId3\" />" : "") + (r.hasCheckbox ? "<mc:AlternateContent xmlns:mc=\"http://schemas.openxmlformats.org/markup-compatibility/2006\"><mc:Choice Requires=\"x14\"><controls>" + r.checkboxSheetContent + "</controls></mc:Choice></mc:AlternateContent>" : "") + (Array.isArray(r.sheetValidation) && r.sheetValidation.length ? (n = r.sheetValidation).reduce((e, t) => {
			if (e += "<dataValidation" + function(e) {
				let t = " type=\"" + e.type + "\" ";
				return e.operator && e.operator !== "between" && e.type !== "list" && (t += "operator=\"" + e + "\" "), e.allowBlank === !1 ? t += "allowBlank=\"0\" " : t += "allowBlank=\"1\" ", e.type == "list" ? e.showDropDown === !1 ? t += "showDropDown=\"0\" " : t += "showDropDown=\"1\" " : e.showDropDown && (t += "showDropDown=\"1\" "), e.showInputMessage === !1 ? t += "showInputMessage=\"0\" " : t += "showInputMessage=\"1\" ", e.showErrorMessage === !1 ? t += "showErrorMessage=\"0\" " : t += "showErrorMessage=\"1\" ", t += "sqref=\"" + e.start + ":" + e.end + "\"";
			}(t) + ">", t.type == "list") {
				if (typeof t.value != "object") throw "value1 should be object";
				e += "<formula1>" + function(e) {
					let t = e.start.replace(/[a-zA-Z]/g, ""), n = e.end.replace(/[a-zA-Z]/g, ""), r = e.start.replace(/[0-9]/g, ""), i = e.end.replace(/[0-9]/g, "");
					return "$" + r + "$" + t + ":$" + i + "$" + n;
				}(t.value) + "</formula1>";
			} else !t.operator || t.operator === "between" || t.operator === "notBetween" ? (t.value = t.value, e += "<formula1>" + t.value.min + "</formula1><formula2>" + t.value.max + "</formula2>") : e += "<formula1>" + t.value + "</formula1>";
			return e += "</dataValidation>";
		}, "<dataValidations count=\"" + n.length + "\">") + "</dataValidations>" : "") + r.sheetMargin + (r.isPortrait || r.sheetBreakLine.length > 0 ? "<pageSetup orientation=\"portrait\" r:id=\"rId" + (t + 1) + "\"/>" : "") + r.sheetBreakLine + r.sheetHeaderFooter + (r.backgroundImageRef > 0 ? "<picture r:id=\"rId16\"/>" : "") + (o.length > 0 ? "<tableParts count=\"1\"> <tablePart r:id=\"rId15\"/></tableParts>" : "") + "</worksheet>");
	}), z.length > 0) {
		let e = d?.folder("ctrlProps");
		z.forEach((t, n) => {
			e?.file("ctrlProp" + (n + 1) + ".xml", t);
		});
	}
	if (c.file("[Content_Types].xml", (
	// src/utils/content-generator/content-types.ts
	function(e, t, n, r, i, a, o) {
		let s = {};
		return "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\n<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"rels\"  ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"vml\" ContentType=\"application/vnd.openxmlformats-officedocument.vmlDrawing\" /><Default Extension=\"xml\" ContentType=\"application/xml\" /><Override ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\" PartName=\"/xl/workbook.xml\" /><Override ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\" PartName=\"/xl/styles.xml\" /><Override ContentType=\"application/vnd.openxmlformats-officedocument.theme+xml\" PartName=\"/xl/theme/theme1.xml\" />" + n.reduce((e, t) => (t = t.toLowerCase(), s[t] ? e : t == "svg" ? (s.png = !0, s.svg = !0, e + "<Default Extension=\"png\" ContentType=\"image/png\"/><Default Extension=\"svg\" ContentType=\"image/svg+xml\"/>") : t == "jpeg" || t == "jpg" ? (s.jpeg = !0, s.jpg = !0, e + "<Default Extension=\"" + t + "\" ContentType=\"image/jpeg\"/>") : (s[t] = !0, e + "<Default Extension=\"" + t + "\" ContentType=\"image/" + t + "\"/>")), "") + t.reduce((e, t) => e + "<Override PartName=\"/xl/comments" + t + ".xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml\" />", "") + e + (o.length > 0 ? o.reduce((e, t) => e + "<Override PartName=\"/xl/tables/" + t + "\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml\"/>", "") : "") + "<Override ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml\" PartName=\"/xl/sharedStrings.xml\" />" + (a ? "<Override PartName=\"/xl/calcChain.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml\"/>" : "") + "<Override PartName=\"/docProps/core.xml\"  ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\" />" + r.reduce((e, t) => e + "<Override PartName=\"/xl/drawings/" + t + "\" ContentType=\"application/vnd.openxmlformats-officedocument.drawing+xml\" />", "") + (i.length > 0 ? i.reduce((e, t, n) => e + "<Override PartName=\"/xl/ctrlProps/ctrlProp" + (n + 1) + ".xml\" ContentType=\"application/vnd.ms-excel.controlproperties+xml\"/>", "") : "") + "<Override PartName=\"/docProps/app.xml\"  ContentType=\"application/vnd.openxmlformats-officedocument.extended-properties+xml\" /></Types>";
	})(te, G, [...new Set(L)], q, z, V, K)), n) return c.generateAsync({
		type: e.generateType ? e.generateType : "nodebuffer",
		...e.useCompression ? {
			compression: "DEFLATE",
			compressionOptions: { level: 9 }
		} : {}
	}).then((e) => e);
	if (e.notSave) return c.generateAsync({
		type: "blob",
		...e.useCompression ? {
			compression: "DEFLATE",
			compressionOptions: { level: 9 }
		} : {}
	}).then((e) => e.slice(0, e.size, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"));
	c.generateAsync({
		type: "blob",
		...e.useCompression ? {
			compression: "DEFLATE",
			compressionOptions: { level: 9 }
		} : {}
	}).then(function(t) {
		import("./FileSaver.min-CjkTPwTy.js").then((e) => /* @__PURE__ */ _(e.default, 1)).then((n) => {
			let { saveAs: r } = n;
			r(t, (e.fileName ? e.fileName : "tableRecord") + ".xlsx");
		});
	});
}
// src/functions/validate-excel-table.ts
var n = /* @__PURE__ */ e({
	exportedForTesting: () => ie,
	validateExcelTableObjectFunction: () => re,
	validateSheetArrayFunction: () => ne,
	validateStyleObjectFunction: () => N
});
function O(e) {
	return /^[A-Z]+[1-9][1-9]*:[A-Z]+[1-9][1-9]*$/.test(e);
}
function k(e) {
	return /^[A-Z]+[1-9][1-9]*$/.test(e);
}
var A = {
	fontFamily: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	type: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	size: {
		mode: "TYPE_CHECK",
		type: "number"
	},
	alignment: {
		mode: "TYPE_CHECK",
		type: "object",
		validateFunction(e, t, n, r) {
			return t.rtl && t.ltr && r && console.warn("Alignment-rtl and ltr cannot be used together."), (t.readingOrder && t.ltr || t.readingOrder && t.rtl) && r && console.warn("Alignment-readingOrder cannot be used with rtl or ltr."), !0;
		}
	},
	border: {
		mode: "TYPE_CHECK",
		type: "object",
		validateFunction(e, t, n, r) {
			let i = [
				"full",
				"top",
				"left",
				"right",
				"bottom"
			], a = [
				"slantDashDot",
				"dotted",
				"thick",
				"hair",
				"dashDot",
				"dashDotDot",
				"dashed",
				"thin",
				"mediumDashDot",
				"medium",
				"double",
				"mediumDashed"
			];
			return Object.keys(t).forEach((e) => {
				if (i.indexOf(e) < 0) throw "border-The type of border is not valid. Valid options include \"full,\" \"top,\" \"left,\" \"right,\" and \"bottom.\"";
				let n = t[e];
				if (!("color" in n)) throw "border-The border must have a color.";
				if (!("style" in n)) throw "border-The border needs a style.";
				if (typeof n.style == "string" && a.indexOf(n.style) < 0) throw "border-An invalid style has been used.";
			}), !0;
		}
	},
	format: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	bold: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	underline: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	italic: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	doubleUnderline: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	color: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	backgroundColor: {
		mode: "TYPE_CHECK",
		type: "string"
	}
}, j = {
	label: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	text: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	size: {
		mode: "TYPE_CHECK",
		type: "number"
	},
	multiStyleValue: {
		mode: "TYPE_CHECK",
		type: "object",
		isArray: !0
	},
	comment: {
		mode: "TYPE_CHECK",
		validateFunction(e, t, n, r) {
			if (typeof t == "string" || typeof t == "object") throw "The Type of The \"comment\" is not valid";
			return !0;
		}
	},
	conditionalFormatting: {
		mode: "TYPE_CHECK",
		type: "object"
	},
	formula: {
		mode: "TYPE_CHECK",
		type: "object"
	}
}, te = {
	notSave: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	creator: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	backend: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	activateConditionalFormatting: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	fileName: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	generateType: {
		mode: "TYPE_CHECK",
		type: "string",
		isEnum: !0,
		enum: [
			"nodebuffer",
			"array",
			"binarystring",
			"base64"
		]
	},
	addDefaultTitleStyle: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	created: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	modified: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	numberOfColumn: {
		mode: "TYPE_CHECK",
		type: "number",
		min: 26
	},
	createType: {
		mode: "TYPE_CHECK",
		type: "string"
	},
	styles: {
		mode: "TYPE_CHECK",
		type: "object",
		validationFunction: N
	},
	sheet: {
		mode: "TYPE_CHECK",
		type: "object",
		isArray: !0,
		validationFunction: ne
	}
}, M = {
	headers: {
		mode: "TYPE_CHECK",
		isArray: !0,
		type: "object",
		validateFunction(e, t, n, r) {
			if (t && Array.isArray(t)) t.forEach((e, t) => {
				Object.keys(e).forEach((i) => {
					let a = e[i], o = j[i];
					o && P(a, o, i, n, r) || F(!o && r, "headers[" + t + "]->" + i);
				});
			});
			else throw "The Type of The \"headers\" is not valid";
			return !0;
		}
	},
	data: {
		mode: "TYPE_CHECK",
		isArray: !0,
		type: "object"
	},
	withoutHeader: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	mapSheetDataOption: {
		mode: "TYPE_CHECK",
		type: "object",
		validateFunction(e, t, n, r) {
			let i = Object.keys(t), a = [
				"outlineLevel",
				"hidden",
				"height"
			];
			return i.forEach((e) => {
				a.indexOf(e) < 0 && r && console.warn("The Schema of mapSheetDataOption does not include the \"" + e + "\" property.");
			}), !0;
		}
	},
	backgroundImage: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	conditionalFormatting: {
		mode: "TYPE_CHECK",
		isArray: !0,
		type: "object",
		validateFunction(e, t, n, r) {
			return Array.isArray(t) && t.forEach((e) => {
				if (e.type == "cells") {
					let t = [
						"lt",
						"gt",
						"between",
						"ct",
						"eq"
					];
					if (!e.operator || !e.start || !e.end || e.value === void 0) throw {
						record: e,
						error: "The object is not complete; you need to fill in the values for operator, start, end and value."
					};
					if (t.indexOf(e.operator) < 0) throw {
						record: e,
						error: "The operator is not valid."
					};
				} else if (e.type == "top") {
					let t = ["belowAverage", "aboveAverage"];
					if (!e.start || !e.end || e.value === void 0) throw {
						record: e,
						error: "The object is not complete; you need to fill in the values for start, end and value."
					};
					if (e.operator && t.indexOf(e.operator) < 0) throw {
						record: e,
						error: "The operator is not valid."
					};
				} else if (e.type == "iconSet") {
					if (!e.operator || !e.start || !e.end) throw {
						record: e,
						error: "The object is not complete; you need to fill in the values for operator, start and end"
					};
				} else if (e.type == "colorScale") {
					if (!e.start || !e.end) throw {
						record: e,
						error: "The object is not complete; you need to fill in the values for start and end"
					};
				} else if (e.type == "dataBar") {
					if (!e.start || !e.end) throw {
						record: e,
						error: "The object is not complete; you need to fill in the values for start and end"
					};
				} else throw "Property \"type\" is not valid.";
			}), !0;
		}
	},
	multiStyleCondition: {
		mode: "TYPE_CHECK",
		type: "function"
	},
	useSplitBaseOnMatch: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	convertStringToNumber: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	images: {
		mode: "TYPE_CHECK",
		isArray: !0,
		type: "object",
		validateFunction(e, t, n, r) {
			if (Array.isArray(t)) {
				let e = ["one", "two"];
				t.forEach((t) => {
					if (typeof t.src != "string") throw "\"src\" property is required.";
					if (typeof t.from != "string" || t.from.length == 0) throw "\"from\" property is required.";
					if (t.to && !k(t.to)) throw "value of \"to\" is not valid.";
					if (t.from && !k(t.from)) throw "value of \"from\" is not valid.";
					if (e.indexOf(t.type) < 0) throw "Type of \"type\" is not valid in the \"images\" property.";
					if (t.type == "two" && !t.to) throw "\"to\" property is empty. for \"two\" type \"to\" property is required.";
				});
			}
			return !0;
		}
	},
	formula: {
		mode: "TYPE_CHECK",
		type: "object"
	},
	pageOption: {
		mode: "TYPE_CHECK",
		type: "object"
	},
	name: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	title: {
		mode: "TYPE_CHECK",
		type: "object"
	},
	shiftTop: {
		mode: "TYPE_CHECK",
		type: "number",
		min: 0
	},
	shiftLeft: {
		mode: "TYPE_CHECK",
		type: "number"
	},
	selected: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	tabColor: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	merges: {
		mode: "TYPE_CHECK",
		isArray: !0,
		type: "object",
		validateFunction(e, t, n, r) {
			if (Array.isArray(t)) {
				let e = [];
				if (t.forEach((t) => {
					O(t) || e.push("The " + t + " reference is not valid in the \"merges\" property.");
				}), e.length > 0) throw e;
			}
			return !0;
		}
	},
	headerStyleKey: {
		mode: "TYPE_CHECK",
		type: "string",
		notEmpty: !0
	},
	mergeRowDataCondition: {
		mode: "TYPE_CHECK",
		type: "function"
	},
	styleCellCondition: {
		mode: "TYPE_CHECK",
		type: "function"
	},
	commentCondition: {
		mode: "TYPE_CHECK",
		type: "function"
	},
	sortAndFilter: {
		mode: "TYPE_CHECK",
		type: "object",
		validateFunction(e, t, n, r) {
			if (typeof t == "object") {
				let e = ["all", "ref"];
				if (!t.mode) throw "\"mode\" is required in sortAndFilter";
				if (e.indexOf(t.mode) < 0) throw "\"mode\" is not valid";
				if (t.mode == "ref") {
					if (t.ref) {
						if (!O(t.ref)) throw "\"ref\" is not valid";
					} else throw "\"ref\" is must need be defined.";
				}
			}
			return !0;
		}
	},
	state: {
		mode: "TYPE_CHECK",
		type: "string",
		isEnum: !0,
		enum: ["hidden", "visible"]
	},
	headerRowOption: {
		mode: "TYPE_CHECK",
		type: "object"
	},
	protectionOption: {
		mode: "TYPE_CHECK",
		type: "object",
		validateFunction(e, t, n, r) {
			let i = [
				"sheet",
				"formatCells",
				"formatColumns",
				"formatRows",
				"insertColumns",
				"insertRows",
				"insertHyperlinks",
				"deleteColumns",
				"deleteRows",
				"sort",
				"autoFilter",
				"pivotTables"
			], a = [
				"0",
				"1",
				0,
				1
			];
			return Object.keys(t).forEach((e) => {
				let n = t[e];
				if (i.indexOf(e) < 0) throw "\"" + e + "\" is not valid.";
				if (a.indexOf(n) < 0) throw "value of \"" + e + "\" is not valid";
			}), !0;
		}
	},
	headerHeight: {
		mode: "TYPE_CHECK",
		type: "number",
		min: 1
	},
	checkbox: {
		mode: "TYPE_CHECK",
		isArray: !0,
		type: "object",
		validateFunction(e, t, n, r) {
			if (Array.isArray(t)) t.forEach((e) => {
				if (!e.col || !e.row) throw "\"checkbox\" is not complete";
			});
			else throw "Type of \"checkbox\" property is not valid";
			return !0;
		}
	},
	viewOption: {
		mode: "TYPE_CHECK",
		type: "object",
		validateFunction(e, t, n, r) {
			if (t.type && ["pageLayout", "pageBreakPreview"].indexOf(t.type) < 0) throw "Type of \"type\" property is not valid";
			return !0;
		}
	},
	rtl: {
		mode: "TYPE_CHECK",
		type: "boolean"
	},
	pageBreak: {
		mode: "TYPE_CHECK",
		type: "object",
		isArray: !0
	},
	asTable: {
		mode: "TYPE_CHECK",
		type: "object"
	}
};
function N(e, t = !0, n = !0) {
	Object.keys(e).forEach((r) => {
		let i = e[r];
		if (!i) return;
		let o = Object.keys(i);
		if (i?.format && !a[i.format]) throw "The \"" + i.format + "\" format that has been used is not defined.";
		i?.underline && i.doubleUnderline && n && "" + r, o.forEach((e) => {
			let a = i[e], o = A[e];
			o && P(a, o, e, t, n) || F(!o && n, "styles[" + r + "]->" + e);
		});
	});
}
function ne(e, t = !0, n = !0) {
	Array.isArray(e) || (e = [e]), e.forEach((e, r) => {
		Object.keys(e).forEach((i) => {
			let a = e[i], o = M[i];
			o && P(a, o, i, t, n) || F(!o && n, "sheet[" + r + "]->" + i);
		});
	});
}
function re(e, t = !0, n = !0) {
	Object.keys(e).forEach((r) => {
		let i = e[r], a = te[r];
		a && P(i, a, r, t, n) ? typeof a.validationFunction == "function" && a.validationFunction(i, t, n) : F(!a && n, r);
	});
}
function P(e, t, n, r, i) {
	if (t) {
		if (t.type && typeof e != t.type) {
			if (t.type == "object" || t.type == "string" || r) throw "The Type of The \"" + n + "\" is not valid";
			i && console.warn("The property type must be " + t.type);
		}
		if (t.isEnum && t.enum.indexOf(e) < 0) throw "The value of \"" + n + "\" must be " + JSON.stringify(t.enum);
		if (t.min && e < t.min) throw "The value of \"" + n + "\" must be higher than " + t.min;
		if (t.notEmpty && (!e || e.length <= 0)) throw "The value of \"" + n + "\" must not be empty.";
		if (t.isArray && !Array.isArray(e)) throw "The value of \"" + n + "\" should be an array.";
		return typeof t.validateFunction == "function" && t.validateFunction(n, e, r, i), !0;
	}
	return i && console.warn("The Schema Object does not include the \"" + n + "\" property."), !1;
}
function F(e = !1, t) {
	e && console.warn("The Schema Object does not include the \"" + t + "\" property.");
}
var ie = {
	checkSheetValidWithOneRef: k,
	checkSheetValidWithTwoRef: O,
	generalValidationCheck: P
}, 
// src/utils/store.ts
I = new Proxy({}, {
	get(e, t) {
		return t in e ? e[t] : (this.set(e, t, {}, !0), {});
	},
	set(e, t, n, r) {
		return e[t] = n, !0;
	}
});
function ae(e, t, n) {
	I[e], I[e][t] = n;
}
function oe(e, t, n) {
	Object.keys(n).forEach((r) => {
		let i = n[r];
		typeof i == "object" ? r != "data" && r != "headers" && oe(e, t.length > 0 ? t + "." + r : r, i) : ae(e, t.length > 0 ? t + "." + r : r, i);
	});
}
// src/functions/generate-csv.ts
function L(e) {
	if (e == null) return "";
	typeof e != "string" && (e = String(e));
	let t = e, n = !1;
	return e.indexOf("\"") >= 0 && (t = t.replace(/"/g, "\"\""), n = !0), e.indexOf(",") >= 0 && (n = !0), n && (t = "\"" + t + "\""), t;
}
function se(e, t) {
	return e.substring(0, e.length - t) + "\n";
}
async function ce(e, t = !1, n = !1) {
	let r = n ? " " : ",", i = n ? ".txt" : ".csv", a = r.length, o = [];
	if (e.sheet.forEach((e) => {
		let t = "", n = "", i = e.headers, s = [], c = i.length;
		i.forEach((t) => {
			s.push(t.label), e.withoutHeader || (n += L(t.text) + r);
		}), e.withoutHeader || (t += se(n, a)), c = e.data.length;
		for (let i = 0; i < c; i++) {
			n = "";
			let o = e.data[i];
			o && (s.forEach((e) => {
				n += L(o[e]) + r;
			}), t += se(n, a));
		}
		o.push(t);
	}), e.backend) return o;
	let s = await import("./FileSaver.min-CjkTPwTy.js").then((e) => /* @__PURE__ */ _(e.default, 1)).then((e) => e.saveAs);
	if (t) {
		let t = new (await (import("./jszip.min-Dyla7y0o.js").then((e) => /* @__PURE__ */ _(e.default, 1)))).default();
		o.forEach((e, n) => {
			t.file("sheet" + (n + 1) + i, e);
		}), s(await t.generateAsync({ type: "blob" }).then(function(e) {
			return e;
		}), (e.fileName ? e.fileName : "tableRecord") + ".zip");
	} else o.forEach((t) => {
		var r = new Blob([t], { type: "text/" + (n ? "plain" : "csv") + ";charset=utf-8" });
		s(r, (e.fileName ? e.fileName : "tableRecord") + i);
	});
	return "done";
}
// src/functions/excel-to-node.ts
var le = {
	firstHeader: !0,
	returnTableNodes: !1,
	emptyNodeDefaultString: " ",
	removeContainerChildNode: !0,
	containerNodeStyle: {
		display: "flex",
		flexDirection: "column"
	},
	tableStyle: {
		borderSpacing: "0",
		border: "1px solid #EEEEEEF1"
	},
	cellStyle: {
		width: "68px",
		height: "24px",
		border: "1px solid #EEEEEEF1"
	},
	buttonContainerStyle: { display: "flex" },
	buttonStyle: {
		height: "40px",
		width: "80px",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		border: "0",
		background: "transparent",
		cursor: "pointer"
	},
	activeButtonStyle: { background: "#EEEDEB" }
};
async function R(e, t, n, r, i = !0, a = !1, o = " ", s = !0, c = {
	display: "flex",
	flexDirection: "column"
}, l = {
	borderSpacing: "0",
	border: "1px solid #EEEEEEF1"
}, u = {
	width: "68px",
	height: "24px",
	border: "1px solid #EEEEEEF1"
}, d = { display: "flex" }, f = {
	height: "40px",
	width: "80px",
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	border: "0",
	background: "transparent",
	cursor: "pointer"
}, p = { background: "#EEEDEB" }) {
	let m = await import("./read-utils-BBAt2b5F.js").then(async (t) => await t.extractExcelData(e, !1, r)), h = null;
	if (t ? h = document.querySelector(t) : n && (h = n), h == null && !a) throw "Container Node not found";
	let g = Object.keys(c), _ = Object.keys(l), v = Object.keys(u), y = Object.keys(d), b = Object.keys(f), x = Object.keys(p), S = document.createElement("div");
	y.forEach((e) => {
		S.style[e] = d[e];
	}), a || (s && h != null && (h.innerText = ""), g.forEach((e) => {
		h.style[e] = c[e];
	}), h.appendChild(S));
	let C = [], w = !1, T = 0;
	do {
		T++;
		let e = m.sheetName.next();
		if (!e.value) break;
		let t = document.createElement("div");
		if (t.style.display = "none", !a) {
			let n = document.createElement("button");
			b.forEach((e) => {
				n.style[e] = f[e];
			}), n.addEventListener("click", (e) => {
				let t = n.getAttribute("data-sheet"), r = h.querySelector("div[data-sheet=\"" + t + "\"]");
				if (r) {
					x.forEach((e) => {
						n.style[e] = p[e];
					});
					let e = h.querySelector("[data-sheet-button-activate]"), t = h.querySelector("[data-sheet-activate]");
					r.setAttribute("data-sheet-activate", "1"), r.style.display = "flex", n.setAttribute("data-sheet-button-activate", "1"), e && (b.forEach((t) => {
						e.style[t] = f[t];
					}), e.removeAttribute("data-sheet-button-activate")), t && (t.style.display = "none", t.removeAttribute("data-sheet-activate"));
				}
			}), n.setAttribute("data-sheet", T + ""), t.setAttribute("data-sheet", T + ""), n.innerText = e.value[1] || e.value[0], S.appendChild(n), h.appendChild(t);
		}
		let n = i ? "th" : "td", r = document.createElement("table");
		_.forEach((e) => {
			r.style[e] = l[e];
		});
		let s = m.data[e.value[0]] || m.data[e.value[1]], c = (m.maxLengthOfColumn[e.value[0]] || m.maxLengthOfColumn[e.value[1]]) ?? 0;
		if (Array.isArray(s)) {
			let e = s.length;
			for (let t = 0; t < e; t++) {
				let e = s[t], i = document.createElement("tr"), a = Array.isArray(e);
				for (let t = 0; t <= c; t++) {
					let r = o;
					if (a) {
						let n = e[t];
						typeof n == "string" && (r = n);
					}
					let s = document.createElement(n);
					v.forEach((e) => {
						s.style[e] = u[e];
					}), s.innerText = r, i.appendChild(s);
				}
				r.appendChild(i), n = "td";
			}
		}
		a ? C.push(r) : (t.appendChild(r), h?.appendChild(t)), w = e.done;
	} while (!w);
	if (a) return C;
	{
		let e = h.querySelector("div[data-sheet=\"1\"]");
		e && (e.style.display = "flex", e.setAttribute("data-sheet-activate", "1"));
		let t = h.querySelector("button[data-sheet=\"1\"]");
		return t && (x.forEach((e) => {
			t.style[e] = p[e];
		}), t.setAttribute("data-sheet-button-activate", "1")), "Done";
	}
}
// src/functions/excel-to-json.ts
async function r(e, t, n = !0, r = "property") {
	let i = await import("./read-utils-BBAt2b5F.js").then(async (n) => await n.extractExcelData(e, !1, t)), a = {}, o = [];
	return Object.keys(i.sheetNameObject).forEach((e) => {
		let t = i.sheetNameObject[e];
		if (!t) throw Error("sheet name not found");
		let s = (i.data[t ?? ""] || i.data[e]) ?? [], c = i.maxLengthOfColumn[t ?? ""] ?? i.maxLengthOfColumn[e] ?? 0;
		for (let e = 0; e <= c; e++) o[e] = r + (e + 1);
		let l = n, u = [];
		s.forEach((e) => {
			let t = {};
			e.forEach((e, n) => {
				typeof e == "string" && (l ? o[n] = e : t[o[n] ?? ""] = e);
			}), l = !1, u.push(t);
		}), a = Object.assign(a, { [t]: u });
	}), a;
}
// src/index.ts
var z = ae, B = function(e, t) {
	oe(e, "", t);
};
function V(e, t, n = {}) {
	return E(function(e, t, n, r, i) {
		if (!e && !t) throw "Error: One of the function inputs is required.";
		let a;
		a = e ? document.querySelector(e)?.querySelectorAll("tr") : t?.querySelectorAll("tr");
		let o = [], s = [], c = {
			header: {},
			rows: []
		}, l = 40;
		if (a) {
			let e = !1, t = {}, n = 0;
			a.forEach((a, u) => {
				var d = [].slice.call(a.children);
				let p = window.getComputedStyle(a, null), m = f(p.backgroundColor);
				if (!e) n = d.length, e = !0, l = typeof r == "function" ? r(Number(p.height.substring(0, p.height.length - 2)), u, !0) : Number(p.height.substring(0, p.height.length - 2)), d.forEach((e, n) => {
					let r = window.getComputedStyle(e, null), a = null;
					if (r.borderBottomWidth !== "0px") {
						let e = f(r.borderBottomColor);
						e && (a ||= {}, a.bottom = {
							style: "thin",
							color: e
						});
					}
					if (r.borderTopWidth !== "0px") {
						let e = f(r.borderTopColor);
						e && (a ||= {}, a.top = {
							style: "thin",
							color: e
						});
					}
					if (r.borderLeftWidth !== "0px") {
						let e = f(r.borderLeftColor);
						e && (a ||= {}, a.left = {
							style: "thin",
							color: e
						});
					}
					if (r.borderRightWidth !== "0px") {
						let e = f(r.borderRightColor);
						e && (a ||= {}, a.right = {
							style: "thin",
							color: e
						});
					}
					let s = f(r.backgroundColor);
					!s && m && (s = m);
					let l = parseInt(r.fontSize.substring(0, r.fontSize.indexOf("p"))), d = parseInt(r.fontWeight) > 500, p = {
						...s ? { backgroundColor: s } : {},
						...d ? { bold: d } : {},
						...isNaN(l) ? {} : { size: l },
						...a ? { border: a } : {},
						alignment: {
							...typeof r.textAlign == "string" && r.textAlign.length > 0 ? { horizontal: r.textAlign } : {},
							vertical: "center",
							...r.direction == "rtl" ? { rtl: !0 } : { ltr: !0 }
						}
					}, h;
					c.header[u + "-" + n] = p, t[u + "-" + n] = u + "-" + n, h = typeof i == "function" ? i(Number(r.width.substring(0, r.width.length - 2)), n) : Number(r.width.substring(0, r.width.length - 2)) * .15;
					let g = e.getAttribute("colspan"), _ = e.getAttribute("rowspan");
					o.push({
						label: "c" + n,
						...g ? { colspan: g } : {},
						..._ ? { rowspan: _ } : {},
						text: e.textContent,
						...isNaN(h) || h <= 0 ? {} : { size: h }
					});
				});
				else {
					let e = {}, i = "", a = !1;
					s.length >= u && (e = s[u - 1], i = "mergeString" in e ? e.mergeString : "", a = !0);
					let o = 0;
					d.forEach((r, l) => {
						if ("c" + (l + o) in e) for (let t = 0; t <= n + 1 && "c" + (l + t) in e; t++) o++;
						l += o;
						let d = window.getComputedStyle(r, null);
						if (r.getAttribute("colspan") || r.getAttribute("rowspan")) {
							let t = (
							// src/functions/create-excel-data.ts
							function(e, t, n, r, i, a, o, s) {
								let c = [], l = "both", u = [];
								!t || t === 0 ? (t = 1, l = "col") : u.push(t - 1), !e || e === 0 ? (e = 0, l = "row") : u.push(e - 1);
								let d = i || {};
								d.mergeType = s && s.mergeType ? [...s.mergeType, l] : [l], d.mergeValue = s && s.mergeValue ? [...s.mergeValue, u] : [u], d.mergeStart = s && s.mergeStart ? [...s.mergeStart, n] : [n];
								for (let i = 0; i < t; i++) {
									let s = e;
									for (let e = 0; e < r; e++) n <= e ? s >= 1 ? (d["c" + e] = a, a = "", o += "*", s--) : t >= 2 && n == e ? (d["c" + e] = a, a = "", o += "+") : o += "-" : i > 0 && (o += "-");
									c.push({
										...d,
										mergeString: o
									}), d = {}, o = "";
								}
								return c;
							})(+r.getAttribute("colspan"), +r.getAttribute("rowspan"), l, n, e, r.textContent, i, e);
							s.length < u ? s.push(...t) : t.forEach((e, n) => {
								s.length < u + n ? s.push(...t) : s[u + n] = {
									...s[u + n],
									...e
								};
							}), e = t[0], i = t[0].mergeString, a = !0;
						} else a || (i += "-");
						let p = null;
						if (d.borderBottomWidth !== "0px") {
							let e = f(d.borderBottomColor);
							e && (p ||= {}, p.bottom = {
								style: "thin",
								color: e
							});
						}
						if (d.borderTopWidth !== "0px") {
							let e = f(d.borderTopColor);
							e && (p ||= {}, p.top = {
								style: "thin",
								color: e
							});
						}
						if (d.borderLeftWidth !== "0px") {
							let e = f(d.borderLeftColor);
							e && (p ||= {}, p.left = {
								style: "thin",
								color: e
							});
						}
						if (d.borderRightWidth !== "0px") {
							let e = f(d.borderRightColor);
							e && (p ||= {}, p.right = {
								style: "thin",
								color: e
							});
						}
						let h = f(d.backgroundColor);
						!h && m && (h = m);
						let g = parseInt(d.fontSize.substring(0, d.fontSize.indexOf("p"))), _ = parseInt(d.fontWeight) > 500, v = {
							...h ? { backgroundColor: h } : {},
							..._ ? { bold: _ } : {},
							...isNaN(g) ? {} : { size: g },
							...p ? { border: p } : {},
							alignment: {
								...typeof d.textAlign == "string" && d.textAlign.length > 0 ? { horizontal: d.textAlign } : {},
								vertical: "center",
								...d.direction == "rtl" ? { rtl: !0 } : { ltr: !0 }
							}
						};
						c.header[u + "-" + l] = v, e["c" + l] = r.textContent, t[u + "-" + l] = u + "-" + l;
					}), typeof r == "function" ? e.height = r(Number(p.height.substring(0, p.height.length - 2)), u, !1) : e.height = p.height.substring(0, p.height.length - 2), typeof e.height == "string" && e.height.length == 0 && delete e.height, s.length < u ? s.push(e) : s[u - 1] = e;
				}
			});
		} else throw "Error: DOM Element Not Found";
		return {
			styles: c.header,
			sheet: [{
				...l ? { headerHeight: l } : {},
				styleCellCondition: function(e, t, r, i, a, o) {
					return n ? o.includes(r - 1 + "-" + i) ? r - 1 + "-" + i : "" : null;
				},
				data: s,
				headers: o
			}]
		};
	}(e, t, n.keepStyle, n.rowHeightScaleFunction, n.colWidthScaleFunction));
}
function de(e) {
	return E((
	// src/functions/side-by-side.ts
	function(e) {
		let t = e.length, n = 0, r = {}, i = {}, a = {};
		for (let o = 0; o < t; o++) {
			let t = e[o];
			if (!t) continue;
			let s = t.length, c = {};
			for (let e = 0; e < s; e++) {
				n++;
				let s = t[e], l;
				if (!s) continue;
				l = s.sheetName ? s.sheetName : "Sheet 1";
				let u = r[l] ?? {
					headers: [],
					data: [],
					labelCounter: 0,
					seenAt: o
				}, d = i[l] ?? {
					index: o,
					value: 0
				};
				l in a || (u.labelCounter = 0, a[l] = !0);
				let f = [], p = u.headers.length, m = {}, h = u.seenAt == o, g = s.headers.reduce((e, t, n) => (u.labelCounter++, p < u.labelCounter && f.push({
					label: "c" + u.labelCounter,
					text: h ? t.text : ""
				}), m["c" + u.labelCounter] = t.text, {
					...e,
					[t.label]: "c" + u.labelCounter
				}), {});
				if (u.headers.push(...f), s.spaceX) for (let e = 0; e < s.spaceX; e++) u.labelCounter++, p <= u.labelCounter && u.headers.push({
					label: "c" + u.labelCounter,
					text: ""
				});
				d.index + 1 == o && (c[l] = d.value);
				let _ = c[l] || 0;
				_ > 0 && (!u.headerIndex || u.headerIndex && u.headerIndex != _ ? u.data.push(m) : u.data[_] = {
					...u.data[_],
					...m
				}, u.headerIndex = _, _++);
				let v = Object.keys(g), y = s.data.length >= u.data.length;
				if (u.data = s.data.reduce((t, r, i) => {
					let a = {};
					return t.length > i + _ && t[i + _] ? a = t[i + _] ?? {} : t.push(a), v.forEach((e) => {
						let t = g[e];
						t && (a[t] = r[e] ?? "");
					}), a.tableIndex = n, a.tableStringIndex = i + "," + e, t[i + _] = a, t;
				}, u.data), y && s.spaceY) {
					let e = u.headers.length;
					for (let t = 0; t < s.spaceY; t++) {
						let t = {};
						for (let n = 0; n < e; n++) {
							let e = u.headers[n];
							e && (t[e.label] = "");
						}
						u.data.push(t);
					}
				}
				i[l] = {
					value: Math.max(u.data.length, d.value),
					index: o
				}, r[l] = u;
			}
			a = {};
		}
		return Object.entries(r).reduce((e, [t, n]) => (e.sheet.push({
			...n,
			name: t
		}), e), { sheet: [] });
	})(e));
}
function H(e, t) {
	return E(g(e, t));
}
function U(e, t = !1, n) {
	return import("./read-utils-BBAt2b5F.js").then((r) => r.extractExcelData(e, t, n));
}
function W(e, t = !1) {
	return ce(e, t, !1);
}
function G(e, t = !1) {
	return ce(e, t, !0);
}
function K(e, t, n, r = { ...le }) {
	return r = {
		...le,
		...r
	}, R(e, t, n, r.fetchFunc, r.firstHeader, r.returnTableNodes, r.emptyNodeDefaultString, r.removeContainerChildNode, r.containerNodeStyle, r.tableStyle, r.cellStyle, r.buttonContainerStyle, r.buttonStyle, r.activeButtonStyle);
}
export { n as Validator, B as addGlobalOptionFromExcelTable, z as addGlobalOptions, V as convertTableToExcel, r as excelToJson, K as excelToNode, U as extractExcelData, W as generateCSV, E as generateExcel, G as generateText, t as replaceInExcel, de as sideBySideLineByLine, H as themeBaseGenerate };
