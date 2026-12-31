const vedangGoogleQuery =
  "Vedang Properties 171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306";

// Verified Google Business Profile Share URL
const googleProfileUrl =
  process.env.NEXT_PUBLIC_GOOGLE_PROFILE_URL?.trim() ||
  "https://share.google/OPXRIxW7Er3fVmykt";

// Direct "write a review" link, e.g.
// https://search.google.com/local/writereview?placeid=<YOUR_PLACE_ID>
// Set NEXT_PUBLIC_GOOGLE_REVIEW_URL once the Place ID is known. Until then the
// profile link is used, where the "Write a review" button is available.
const googleReviewUrl =
  process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL?.trim() || googleProfileUrl;

export const businessHours = {
  days: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  opens: "09:30",
  closes: "20:00",
  officeHoursDisplay: "Monday - Sunday: 9:30 AM - 8:00 PM (Open all 7 days)",
  onlineInquiryDisplay: "Online inquiries: 24 hours",
};

export const contact = {
  phoneDisplay: "+91 82646 30736",
  tel: "+918264630736",
  whatsapp: "918264630736",
  addressShort:
    "171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306",
  addressFull:
    "171, MCC - 2, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Matran, Punjab 140306",
  // Update this only after confirming the verified Google Business Profile uses the same hours.
  officeHoursDisplay: businessHours.officeHoursDisplay,
  hoursDisplay: `${businessHours.officeHoursDisplay} | ${businessHours.onlineInquiryDisplay}`,
  googleProfileUrl,
  googleReviewUrl,
  googleMapsQuery: vedangGoogleQuery,
  googleMapsUrl: googleProfileUrl,
  googleDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    vedangGoogleQuery,
  )}`,
};
