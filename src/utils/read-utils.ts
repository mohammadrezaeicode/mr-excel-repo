import { cols } from "../data-model/const-data";
import type {
  ExtractedData,
  ExtractResult,
  ReadResult,
} from "../data-model/excel-table";
import { getColRowBaseOnRefString } from "./excel-util";

function hasTBeforeV(element: string) {
  // Use regular expression to find 't="s"' before <v>
  const regex = /t="s".*?<v/;
  return regex.test(element);
}
function getValueWithinT(element: string) {
  // Use regular expression to extract the content between <v> and </v>
  const regex = /<t.*?>(.*?)<\/t>/;
  const match = element.match(regex);
  if (match) {
    return match[1]; // Extracted value
  }
  return null; // Return null if <v> tag is not found
}
function getValueWithinV(element: string) {
  // Use regular expression to extract the content between <v> and </v>
  const regex = /<v.*?>(.*?)<\/v>/;
  const match = element.match(regex);
  if (match) {
    return match[1]; // Extracted value
  }
  return null; // Return null if <v> tag is not found
}
function getRValue(element: string) {
  // Use regular expression to extract the 'r' attribute value
  const regex = /r="(.*?)"/;
  const match = element.match(regex);
  if (match) {
    return match[1]; // Extracted 'r' value
  }
  return null; // Return null if 'r' attribute is not found
}
// Same results as the former expressions, but in linear time.
function getSheetsElement(xml: string) {
  const lastClose = xml.lastIndexOf("sheets>");
  if (lastClose < 7) return xml;
  const open = xml.lastIndexOf("<sheets", lastClose - 7);
  if (open < 0) return xml;
  return xml.slice(open, xml.indexOf("sheets>", open + 7) + 7);
}
function getAttribute(tag: string, attribute: string) {
  const open = attribute + '="';
  const lineEnd = tag.search(/[\n\r\u2028\u2029]/);
  const firstLine = lineEnd < 0 ? tag.length : lineEnd;
  const closed = (i: number) => i >= 0 && tag.indexOf('"', i + open.length) >= 0;
  let at = tag.indexOf(open, firstLine);
  if (!closed(at)) {
    at = tag.lastIndexOf(open, firstLine);
    if (!closed(at)) at = at > 0 ? tag.lastIndexOf(open, at - 1) : -1;
  }
  if (at < 0) return tag;
  return tag.slice(at + open.length, tag.indexOf('"', at + open.length));
}
// Same results as the former expressions, but in linear time.
function matchTagBlocks(xml: string, openTag: string, closeTag: string) {
  const result: string[] = [];
  let pos = 0;
  while (true) {
    const open = xml.indexOf(openTag, pos);
    if (open < 0) break;
    const close = xml.indexOf(closeTag, open);
    if (close < 0) break;
    result.push(xml.slice(open, close + closeTag.length));
    pos = close + closeTag.length;
  }
  return result;
}
export async function extractExcelData(
  uri: string,
  isBackend: boolean = false,
  fetchFunc?: Function,
): Promise<ReadResult> {
  let apiCaller: Function;
  let convertCall = false;
  if (typeof fetchFunc == "function") {
    apiCaller = fetchFunc;
    convertCall = true;
  } else {
    apiCaller = fetch;
  }
  let queueSheet: {
    filename: string;
    fileData: any;
  }[] = [];
  let nameMap = new Map<string, string>();
  let nameObject: Record<string, string> = {};
  let sharedStrings: string[] = [];
  let sheetResultData: ExtractResult = {};
  let maxLengthOfColumn: Record<string, number> = {};
  let seenShardString = false;
  function generateDataArray(filename: string, fileData: any) {
    let maxCol = 0;
    let resultData: ExtractedData = [];
    let rows = matchTagBlocks(fileData, "<c", "</c>");
    if (Array.isArray(rows)) {
      rows.forEach((v) => {
        let value = getValueWithinV(v);
        if (hasTBeforeV(v) && value) {
          value = sharedStrings[parseInt(value)];
        }
        const rValue = getRValue(v);
        let rC = getColRowBaseOnRefString(rValue!, cols);
        if (!resultData[rC.row]) {
          resultData[rC.row] = [];
        }
        // add empty array if resultData[rC.row]
        resultData[rC.row]![rC.col] = value;
        maxCol = Math.max(rC.col, maxCol);
      });
    }
    if (filename.startsWith("xl/worksheets/sheet")) {
      let key = filename.substring(14, filename.lastIndexOf("."));
      if (nameMap.has(key)) {
        key = nameMap.get(key)!;
      }
      sheetResultData[key] = resultData;
      maxLengthOfColumn[key] = maxCol;
    }
  }
  return await apiCaller(uri)
    .then((res: any) => {
      if (res == null || res == undefined) {
        throw "response is null";
      }
      if (convertCall) {
        return res;
      }
      if (isBackend) {
        return res.arrayBuffer();
      }
      return res.blob();
    })
    .then(async (res: any) => {
      const module = await import("jszip");
      let JSZip = module;
      if ("default" in JSZip) {
        JSZip = (JSZip as any)?.default;
      }
      let fileCounter = 0;
      return await new Promise<ReadResult>((resolve, _) => {
        JSZip.loadAsync(res).then(function (zip) {
          const keys = Object.keys(zip.files);
          fileCounter = keys.length;
          let proxy = new Proxy(
            {
              counter: 0,
              isNameSet: false,
            },
            {
              set(obj, prop, value) {
                if (prop === "isNameSet") {
                  obj.isNameSet = value;
                  return true;
                }
                if (typeof value !== "number") {
                  throw "value most be number";
                }
                obj.counter = value;
                if (obj.isNameSet) {
                  if (obj.counter === fileCounter) {
                    resolve({
                      data: sheetResultData,
                      sheetNameObject: nameObject,
                      sheetName: nameMap.entries(),
                      maxLengthOfColumn,
                    });
                  }
                }
                return true;
              },
              get(target, prop, _receiver) {
                if (prop === "isNameSet") {
                  return target.isNameSet;
                }
                return target.counter;
              },
            },
          );
          keys.forEach(function (filename) {
            if (zip.files[filename])
              zip.files[filename].async("string").then(function (fileData) {
                if (filename.indexOf("sharedStrings") >= 0) {
                  let rows = matchTagBlocks(fileData, "<si", "</si>");
                  if (Array.isArray(rows)) {
                    rows.forEach((va) => {
                      let t = matchTagBlocks(va, "<t", "</t>");
                      if (Array.isArray(t)) {
                        let result = t.reduce((res, curr) => {
                          return res + getValueWithinT(curr);
                        }, "");
                        sharedStrings.push(result);
                      }
                    });
                  }
                  seenShardString = true;
                  if (queueSheet.length > 0) {
                    queueSheet.forEach((v) => {
                      generateDataArray(v.filename, v.fileData);
                    });
                    queueSheet = [];
                  }
                }
                if (filename.startsWith("xl/worksheets/sheet")) {
                  if (seenShardString) {
                    generateDataArray(filename, fileData);
                  } else {
                    queueSheet.push({
                      filename,
                      fileData,
                    });
                  }
                }
                if (filename.indexOf("workbook") >= 0) {
                  const sheetsTag = getSheetsElement(fileData);
                  const sheets = sheetsTag.split("<sheet ").slice(1);
                  sheets.forEach((v, i) => {
                    let id = i + 1;
                    let name = "Sheet " + id;
                    if (v.indexOf("name=") >= 0) {
                      name = getAttribute(v, "name");
                    }
                    if (v.indexOf("sheetId=") > 0) {
                      id = Number(getAttribute(v, "sheetId"));
                      if (isNaN(id)) {
                        id = i + 1;
                      }
                    }
                    nameMap.set("sheet" + id, name);
                    nameObject["sheet" + id] = name;
                  });
                  proxy.isNameSet = true;
                }
                proxy.counter++;
              });
          });
        });
      });
    })
    .catch((e: any) => {
      throw e;
    });
}
