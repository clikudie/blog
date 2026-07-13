import type { MDXComponents } from "mdx/types";
import { Demo } from "./mdx/demo";

// Components made available to every MDX post without an explicit import.
// Add interactive/client components here to use them inline in posts, e.g.
//   <Demo />
export const mdxComponents: MDXComponents = {
  Demo,
};
