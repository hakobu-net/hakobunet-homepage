'use client';
import ReactMarkdown from 'react-markdown';

export default function MarkdownPreview({ content }: { content: string }) {
  return (
    <div className="text-lg text-gray-600 whitespace-pre-line leading-relaxed">
      <ReactMarkdown
        components={{
          a: ({ node, ...props }) => (
            <a
              className="text-blue-500 hover:underline break-all"
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            />
          ),
          h1: ({ node, ...props }) => (
            <h1
              className="text-4xl font-extrabold text-white mb-6 mt-10 p-4 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-md"
              {...props}
            />
          ),
          h2: ({ node, ...props }) => (
            <h2
              className="text-3xl font-bold text-gray-900 mb-8 mt-12 relative inline-block px-4
                before:content-[''] before:absolute before:-bottom-1 before:left-0 before:w-full before:h-2 before:bg-blue-100 before:opacity-60 before:rounded-full
                after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-1/2 after:h-2 after:bg-blue-300 after:opacity-80"
              {...props}
            />
          ),
          h3: ({ node, ...props }) => (
            <h3
              className="text-2xl font-semibold text-gray-800 mb-6 mt-8 pl-6 relative before:content-['»'] before:absolute before:left-0 before:text-blue-400 before:text-2xl"
              {...props}
            />
          ),
          h4: ({ node, ...props }) => (
            <h4
              className="text-xl font-medium text-gray-600 mb-3 mt-5 px-2 py-1 bg-gray-50 rounded"
              {...props}
            />
          ),
          h5: ({ node, ...props }) => (
            <h5 className="text-lg font-medium text-gray-500 mb-2 mt-4 px-2" {...props} />
          ),
          h6: ({ node, ...props }) => (
            <h6 className="text-base font-medium text-gray-400 mb-2 mt-3 px-2" {...props} />
          ),
          p: ({ node, ...props }) => <p className="mb-4" {...props} />,
          ul: ({ node, ...props }) => <ul className="list-disc pl-6 space-y-2 mb-4" {...props} />,
          ol: ({ node, ...props }) => (
            <ol className="list-decimal pl-6 space-y-2 mb-4" {...props} />
          ),
          li: ({ node, ...props }) => <li className="pl-2" {...props} />,
          code: ({ node, ...props }) => <code className="bg-gray-100 p-1 rounded" {...props} />,
          hr: () => null,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
