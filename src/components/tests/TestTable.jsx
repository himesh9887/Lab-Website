import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import StateBlock from '@/components/common/StateBlock.jsx';
import { useApp } from '@/context/useApp.js';
import { formatINR } from '@/utils/formatters.js';

const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function TestTable() {
  const { labData } = useApp();
  const [query, setQuery] = useState('');

  const tests = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return labData.tests;
    return labData.tests.filter((test) =>
      [test.name, test.category, test.sample].some((field) => field.toLowerCase().includes(normalized))
    );
  }, [labData.tests, query]);

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Test directory</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Find common diagnostics instantly.</h2>
          </div>
          <label className="relative w-full md:max-w-sm">
            <span className="sr-only">Search tests</span>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="focus-ring w-full rounded-agency border border-teal-100 py-3 pl-10 pr-4 text-sm font-semibold"
              placeholder="Search by test, category, sample"
            />
          </label>
        </div>

        <div className="mt-8 overflow-hidden rounded-agency border border-teal-100 shadow-card">
          {tests.length === 0 ? (
            <StateBlock type="empty" title="No matching tests" message="Try searching for CBC, thyroid, diabetes, liver, kidney, lipid, vitamin, or urine." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-teal-900 text-white">
                  <tr>
                    <th className="px-5 py-4 font-bold">Test</th>
                    <th className="px-5 py-4 font-bold">Category</th>
                    <th className="px-5 py-4 font-bold">Sample</th>
                    <th className="px-5 py-4 font-bold">Report TAT</th>
                    <th className="px-5 py-4 font-bold">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-teal-100 bg-white">
                  {tests.map((test) => (
                    <tr key={test.name} className="hover:bg-mist">
                      <td className="px-5 py-4 font-bold text-ink"><Link className="text-teal-900 hover:text-teal-700" to={`/tests/${slugify(test.name)}`}>{test.name}</Link></td>
                      <td className="px-5 py-4 text-muted">{test.category}</td>
                      <td className="px-5 py-4 text-muted">{test.sample}</td>
                      <td className="px-5 py-4 text-muted">{test.tat}</td>
                      <td className="px-5 py-4 font-bold text-teal-900">{formatINR(test.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
