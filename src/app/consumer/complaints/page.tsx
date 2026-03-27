import { ComplaintForm } from "@/components/complaint-form";

export const metadata = {
  title: "File a Complaint | BOCRA",
  description:
    "Lodge a formal complaint regarding telecommunications or internet services with the Botswana Communications Regulatory Authority.",
};

export default function ComplaintsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-16 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Consumer Complaints
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            We are here to help resolve your disputes fairly and effectively in
            accordance with the Telecommunications Act.
          </p>
        </div>

        <ComplaintForm />
      </div>
    </div>
  );
}
