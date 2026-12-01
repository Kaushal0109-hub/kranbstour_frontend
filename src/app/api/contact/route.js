import { submitEnquiry } from "@/lib/submit-enquiry";

export function POST(request) {
  return submitEnquiry(request, "contact-enquiries");
}
