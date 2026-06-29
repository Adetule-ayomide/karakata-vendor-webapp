import Link from "next/link";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/Button";

export default function ApplicationSubmittedPage() {
  return (
    <div className="w-full min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <div className="w-20 h-20 bg-[#F1FDCA] rounded-full flex items-center justify-center mb-6">
        <CheckCircleIcon size={50} color="#75A709" />
      </div>

      <div className="bg-white p-6 sm:p-12 rounded-3xl shadow-sm shadow-[#CCCCCC40] border border-gray-100 w-full max-w-xl space-y-10 flex flex-col items-center">
        <div className="space-y-3 text-center">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            Application submitted
          </h1>
          <div className="space-y-1 text-[15px] font-medium text-black max-w-sm mx-auto">
            <p>
              We&apos;ll review your application and get back to you shortly.
            </p>
            <p>Keep an eye on your email for updates.</p>
          </div>
        </div>

        <div className="w-full space-y-4 flex flex-col items-center pt-3">
          <Link href="/onboarding" className="w-full">
            <Button
              variant="outline"
              size="lg"
              className="w-full border-kk-green text-kk-green text-[15px] font-medium"
            >
              Submit another application
            </Button>
          </Link>

          <Link href="/" className="w-full">
            <Button
              variant="primary"
              size="lg"
              className="w-full text-[15px] font-medium"
            >
              Return to home page
            </Button>
          </Link>
        </div>

        <div className="border-t border-gray-100 w-full pt-8 text-center mt-4">
          <p className="text-xs text-gray-500 font-medium">
            Questions? Contact us at{" "}
            <a
              href="mailto:support@kara-kata.com"
              className="text-kk-green font-semibold hover:underline"
            >
              support@kara-kata.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
