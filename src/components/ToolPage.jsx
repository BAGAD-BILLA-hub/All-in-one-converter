import { tools } from "../data/tools";
import ToolCard from "./ToolCard";
import ImageTool from "./ImageTool";

function FAQ({ questions }) {
  return <section>
    <h2 className="text-2xl font-bold">Frequently asked questions</h2>
    {questions.map(([question, answer]) => <div key={question} className="mt-4">
      <h3 className="font-semibold">{question}</h3>
      <p className="mt-1">{answer}</p>
    </div>)}
  </section>;
}

function RelatedTools({ tool }) {
  return <section>
    <h2 className="text-2xl font-bold">Related tools</h2>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      {tools.filter(item => item.path && item !== tool && item.category === tool.category)
        .map(item => <ToolCard key={item.slug} tool={item} />)}
    </div>
  </section>;
}

const processors = { Image: ImageTool };

export default function ToolPage({ tool }) {
  const Processor = processors[tool.category];
  const guide = tool.guide;
  return <main className="mx-auto max-w-2xl px-5 py-10">
    <nav aria-label="Breadcrumb" className="text-sm">
      <a href="/#tools" className="font-medium text-blue-700 dark:text-blue-300">All tools</a> / {tool.name}
    </nav>
    <h1 className="mt-5 text-4xl font-bold tracking-tight">{guide.title}</h1>
    <p className="mt-3 text-slate-600 dark:text-slate-300">{guide.summary}</p>
    <Processor tool={tool} />
    <div className="mt-10 space-y-9 leading-relaxed">
      <section>
        <h2 className="text-2xl font-bold">How to use {tool.name}</h2>
        <ol className="mt-3 list-decimal pl-5">
          <li>{guide.step}</li>
          <li>Review the preview and file size, then download your image.</li>
        </ol>
        <p className="mt-3">{guide.benefit} Your file stays on your device.</p>
      </section>
      <FAQ questions={guide.faq} />
      <RelatedTools tool={tool} />
    </div>
  </main>;
}
