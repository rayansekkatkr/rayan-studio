#!/usr/bin/env node
// Tells Bing and the other IndexNow search engines that pages changed, once they are online.
//
//   npm run indexnow -- /fr/studio/methode /en/studio/method   the pages you just changed
//   npm run indexnow -- --sitemap                              every page, for the first time or after a global change
//   add --dry-run to see the list without sending it
//
// The key is public by design: the search engine reads public/<key>.txt to check that the site agrees.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ORIGIN = "https://www.rayanstudios.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

/** The key is the name of the only public/<32 hex>.txt file, which must contain that same key. */
export function readKey(dir = PUBLIC_DIR) {
  const files = readdirSync(dir).filter((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  if (files.length !== 1) throw new Error(`Expected one IndexNow key file in public/, found ${files.length}.`);
  const key = files[0].slice(0, -".txt".length);
  if (readFileSync(join(dir, files[0]), "utf8").trim() !== key) throw new Error(`${files[0]} does not contain its own key.`);
  return key;
}

/** Full URLs of this site, without duplicates. Refuses any other host: IndexNow would reject the whole request. */
export function toUrls(entries) {
  const urls = entries.map((entry) => {
    const url = new URL(entry, ORIGIN);
    if (url.origin !== ORIGIN) throw new Error(`${entry} is not a page of ${ORIGIN}.`);
    return url.href;
  });
  return [...new Set(urls)];
}

export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim().replaceAll("&amp;", "&"));
}

async function main(args) {
  const dryRun = args.includes("--dry-run");
  const paths = args.filter((arg) => !arg.startsWith("--"));
  let entries = paths;
  if (args.includes("--sitemap")) {
    const response = await fetch(`${ORIGIN}/sitemap.xml`);
    if (!response.ok) throw new Error(`The sitemap answered ${response.status}.`);
    entries = sitemapUrls(await response.text());
  }
  const urlList = toUrls(entries);
  if (urlList.length === 0) throw new Error("No page to send. Give the paths that changed, or --sitemap.");

  const key = readKey();
  if (dryRun) {
    console.log(urlList.join("\n"));
    return;
  }

  const online = await fetch(`${ORIGIN}/${key}.txt`);
  if (!online.ok || (await online.text()).trim() !== key) throw new Error("The key file is not online yet. Deploy the site first.");

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(ORIGIN).host, key, urlList }),
  });
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
  console.log(`${urlList.length} page(s) sent to IndexNow (${response.status}).`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
