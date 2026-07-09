import TestTable from '@/components/tests/TestTable.jsx';
import Seo from '@/seo/Seo.jsx';

export default function TestsPage() {
  return (
    <>
      <Seo title="Test Directory" description="Search common blood tests, pathology tests, sample types, report turnaround times, and prices." />
      <TestTable />
    </>
  );
}
