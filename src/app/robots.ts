import type { MetadataRoute } from "next"; import { publicEnv, siteUrl } from "@/lib/env";
export default function robots():MetadataRoute.Robots{if(publicEnv.SITE_ENV!=="production")return{rules:{userAgent:"*",disallow:"/"}};return{rules:[{userAgent:"*",allow:"/",disallow:["/api/"]}],sitemap:new URL("/sitemap.xml",siteUrl).toString(),host:siteUrl.origin}}
