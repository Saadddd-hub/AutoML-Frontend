import Link from "next/link";
import Glossary from "@/components/Glossary";
import ModelTable from "@/components/ModelTable";
import { SAMPLE } from "@/lib/sample";

const STEPS = [
  ["Upload a CSV", "One row per example, one column per fact about it, with column names in the first row."],
  ["Train", "Several models learn from your data. You don't choose settings or write code."],
  ["Compare", "Every model lands in one table, with the best one marked and every score explained."],
];

export default function Landing() {
  return (
    <>
      <section className="wrap pb-16 pt-14 sm:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Find the model that fits your spreadsheet.
          </h1>
          <div>
            <p className="max-w-[46ch] text-lg text-muted">
              Upload a CSV, train several machine learning models at once, and see which one predicts best.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/train" className="btn btn-primary">Upload your CSV</Link>
              <a href="#scores" className="btn btn-quiet">What the scores mean</a>
            </div>
          </div>
        </div>

        <figure className="mt-12">
          <div className="rounded-lg border border-line bg-panel shadow-2xl shadow-black/30">
            <ModelTable results={SAMPLE} />
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            Sample run on 200 made-up student records, predicting who passed. Select a column name to sort.
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line py-16">
        <div className="wrap">
          <h2 className="text-3xl font-bold tracking-tight">From file to answer</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, text]) => (
              <li key={title} className="border-t-2 border-line pt-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[65ch] text-muted">
            It suits questions with a category as the answer, such as pass or fail. The column to predict is picked
            automatically and shown with your results, so check it is the one you meant. Your file is uploaded to the
            AutoML server for training.
          </p>
        </div>
      </section>

      <section id="scores" className="border-t border-line py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">What the scores mean</h2>
          <Glossary />
          <Link href="/train" className="btn btn-primary mt-10">Upload your CSV</Link>
        </div>
      </section>
    </>
  );
}
