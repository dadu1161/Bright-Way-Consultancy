import { PageHeader } from "../ui";
import { useTitle } from "../lib/useTitle";

export default function LegalPage() {
  useTitle("Terms and privacy");
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <PageHeader title="Terms and privacy">
        BrightWay Consultancy is a demonstration project. These notes explain what that means for you.
      </PageHeader>
      <div className="space-y-6 leading-relaxed">
        <section>
          <h2 className="mb-2 text-2xl font-semibold">Demonstration only</h2>
          <p className="text-muted">
            This site shows how a study abroad consultancy platform could work. No real applications are processed and no
            university, visa or scholarship decision is made here.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-2xl font-semibold">What not to submit</h2>
          <p className="text-muted">
            Please do not enter real passport numbers, transcripts or other sensitive documents. Document upload is switched
            off until private file storage is in place.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-2xl font-semibold">What we store</h2>
          <p className="text-muted">
            The details you type into the forms (account, application and call request) are stored in the demo database so
            the example workflow can run. Demo data may be reset at any time.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-2xl font-semibold">Fees and payments</h2>
          <p className="text-muted">No payments are taken on this site.</p>
        </section>
      </div>
    </div>
  );
}
