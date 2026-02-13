import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';

const components = {
  img: (props: any) => (
    <Image
      {...props}
      data-testid="optimized-image"
      width={800}
      height={400}
      className="my-4 rounded-lg"
      alt={props.alt || 'Blog image'}
    />
  ),
  pre: (props: any) => (
    <pre data-testid="code-block" className="overflow-auto">
      {props.children}
    </pre>
  ),
  code: (props: any) => (
    <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
      {props.children}
    </code>
  ),
  h1: (props: any) => <h1 className="text-4xl font-bold my-6 mt-12" {...props} />,
  h2: (props: any) => <h2 className="text-3xl font-bold my-4 mt-10" {...props} />,
  h3: (props: any) => <h3 className="text-2xl font-bold my-3 mt-8" {...props} />,
  h4: (props: any) => <h4 className="text-xl font-bold my-2 mt-6" {...props} />,
  p: (props: any) => <p className="my-4 leading-7" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside my-4 space-y-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside my-4 space-y-2" {...props} />,
  li: (props: any) => <li className="ml-4" {...props} />,
  a: (props: any) => (
    <a className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline" {...props} />
  ),
  blockquote: (props: any) => (
    <blockquote className="border-l-4 border-blue-600 pl-4 my-4 italic text-slate-600 dark:text-slate-400" {...props} />
  ),
  table: (props: any) => <table className="w-full border-collapse border border-slate-300 dark:border-slate-700 my-4" {...props} />,
  th: (props: any) => (
    <th className="border border-slate-300 dark:border-slate-700 px-4 py-2 bg-slate-100 dark:bg-slate-800" {...props} />
  ),
  td: (props: any) => <td className="border border-slate-300 dark:border-slate-700 px-4 py-2" {...props} />,
};

export default function MDXContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} />;
}
