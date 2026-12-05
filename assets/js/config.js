/* Company contact details.
   Fill these in and they appear automatically in the footer, the enquiry
   dialog and the product pages. Leave a value as "" to hide it.
   (None of these were present in the product leaflets, so they are blank.) */
window.RUBYN_CONFIG = {
  email: "",        // e.g. "info@yourdomain.com"  -> enquiries are sent here via mailto
  phone: "",        // e.g. "+91 00000 00000"
  whatsapp: "",     // digits only with country code, e.g. "910000000000"
  address: "",      // free text
  website: "",      // e.g. "https://www.yourdomain.com"
  about: "",        // optional: company story / introduction shown in the About section of the home page
  /* Company facts shown as a panel in the About section. Add only facts that are true and
     approved by Rubyn. Nothing is shown until you add at least one. Examples of the format:
       { label: "Established", value: "20XX" },
       { label: "Based in",    value: "City, State" },
       { label: "Manufacturing", value: "..." },
       { label: "Certifications", value: "..." }                                            */
  facts: []
};
