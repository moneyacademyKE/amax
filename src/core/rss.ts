import { XMLParser } from "fast-xml-parser";
import type { Activity } from "./types";

export function parseRSS(xml: string): Activity[] {
  try {
    const parser = new XMLParser();
    const jsonObj = parser.parse(xml);
    
    const items = jsonObj.rss?.channel?.item;
    if (!items) return [];

    const itemList = Array.isArray(items) ? items : [items];

    return itemList.map((item: any) => {
      const content = item.title || item.description || "";
      const hash = content.split('').reduce((a: number, b: string) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a; }, 0);
      const fallbackId = Math.abs(hash).toString(16);
      
      return {
        id: item.guid || item.link || fallbackId,
        source: "rss",
        timestamp: item.pubDate ? new Date(item.pubDate).getTime() : Date.now(),
        content: item.title || "Untitled Post",
        url: item.link || "",
        metadata: {
          description: item.description,
          author: item.author || item["dc:creator"],
        },
      };
    });
  } catch (error) {
    return [];
  }
}
