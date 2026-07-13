import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "./mdx-components";

type Props = {
  content: string;
};

export function PostBody({ content }: Props) {
  return (
    <div className="prose prose-lg max-w-none dark:prose-invert">
      <MDXRemote
        source={content}
        components={mdxComponents}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </div>
  );
}
