import { handleInquiryRequest } from "@apex/forms";

export async function POST(request: Request) {
  return handleInquiryRequest(request, "consultant");
}

