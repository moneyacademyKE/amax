import { XMLParser } from "fast-xml-parser";
import type { Activity } from "./types";

export function parseRSS(xml: string): Activity[] {
  try {
    const parser = new XMLParser();
    const jsonObj = parser.parse(xml);
    
    const items = jsonObj.rss?.channel?.item;
    if (!items) return [];

    const itemList = Array.isArray(items) ? items : [items];

    return itemList.map((item: any) => ({
      id: item.guid || item.link || Math.random().toString(36).substring(7),
      source: "rss",
      timestamp: item.pubDate ? new Date(item.pubDate).getTime() : Date.now(),
      content: item.title || "Untitled Post",
      url: item.link || "",
      metadata: {
        description: item.description,
        author: item.author || item["dc:creator"],
      },
    }));
  } catch (error) {
    return [];
  }
}
