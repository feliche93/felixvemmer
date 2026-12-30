declare module "virtual:posts" {
  export const posts: import("../vite/posts").PostMeta[]
}
declare module "virtual:post-bodies" {
  export type PostBody = {
    default: import("react").ComponentType<{ components?: Record<string, unknown> }>
    toc: import("../vite/content").TocEntry[]
  }
  export const bodies: Record<string, () => Promise<PostBody>>
}
declare module "virtual:post-sources" {
  export const sources: Record<string, string>
}
declare module "virtual:search-index" {
  export const searchIndex: import("../vite/posts").SearchEntry[]
}
