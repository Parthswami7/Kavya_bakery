import { useState } from "react";

interface FormData {
  name: string;
  phone: string;
  business: string;
  orderDetails: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  orderDetails?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    business: "",
    orderDetails: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!formData.orderDetails.trim()) newErrors.orderDetails = "Please describe your order or requirements.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-stone-100 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-stone-900 mb-3">Thank You!</h2>
          <p className="text-stone-600 leading-relaxed mb-2">
            We have received your inquiry and will call you at{" "}
            <span className="font-semibold text-amber-700">9509055930</span> shortly.
          </p>
          <p className="text-stone-500 text-sm mb-8">
            Our team will get in touch with you regarding your order details and pricing.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: "", phone: "", business: "", orderDetails: "" });
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-stone-900 font-semibold hover:bg-amber-400 transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-b border-amber-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-stone-900 mb-3">Contact & Order Inquiry</h1>
          <p className="text-stone-600 text-lg max-w-xl mx-auto">
            Whether you're a home customer or a business buyer, fill in the form below and we'll get back to you promptly.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
              <h2 className="font-bold text-stone-900 mb-5 text-lg">Reach Us Directly</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 font-medium uppercase tracking-wide mb-0.5">Phone</div>
                    <a href="tel:9509055930" className="text-amber-700 font-semibold text-lg hover:text-amber-600 transition-colors">
                      9509055930
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 font-medium uppercase tracking-wide mb-0.5">Address</div>
                    <p className="text-stone-700 text-sm leading-relaxed">
                      Gopinath mandir ke piche, ward No. 38, bhojlai bass, Sujangarh, Churu (Raj.) - 331507
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 rounded-2xl border border-amber-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span className="font-semibold text-amber-800 text-sm">For B2B / Wholesale</span>
              </div>
              <p className="text-amber-700 text-xs leading-relaxed">
                Mention your business name and estimated monthly requirements in the form. We'll prepare a customized quote for you.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
              <h3 className="font-semibold text-stone-900 text-sm mb-3">Our Certifications</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-stone-50">
                  <span className="text-stone-400 font-medium">UDYAM</span>
                  <span className="font-mono text-stone-700">UDYAM-RJ-11-0002141</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-stone-50">
                  <span className="text-stone-400 font-medium">FSSAI</span>
                  <span className="font-mono text-stone-700">12225028000768</span>
                </div>
                <div className="flex justify-between items-center py-1.5">
                  <span className="text-stone-400 font-medium">GSTIN</span>
                  <span className="font-mono text-stone-700">08KDPPS7831P1Z6</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sm:p-8">
              <h2 className="font-bold text-stone-900 text-xl mb-6">Send an Inquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors placeholder:text-stone-400 ${
                      errors.name
                        ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-stone-200 bg-stone-50 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                    }`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1.5">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors placeholder:text-stone-400 ${
                      errors.phone
                        ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-stone-200 bg-stone-50 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                    }`}
                  />
                  {errors.phone && <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="business" className="block text-sm font-medium text-stone-700 mb-1.5">
                    Business Name <span className="text-stone-400 font-normal">(Optional — for wholesale)</span>
                  </label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    value={formData.business}
                    onChange={handleChange}
                    placeholder="Restaurant, hotel, shop name..."
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 bg-stone-50 text-sm outline-none transition-colors placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                <div>
                  <label htmlFor="orderDetails" className="block text-sm font-medium text-stone-700 mb-1.5">
                    Order Details / Quantities <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="orderDetails"
                    name="orderDetails"
                    rows={5}
                    value={formData.orderDetails}
                    onChange={handleChange}
                    placeholder="E.g. 50 burger buns (6 pc), 30 pizza bases (10 inch), 20 pav packs daily..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors placeholder:text-stone-400 resize-none ${
                      errors.orderDetails
                        ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                        : "border-stone-200 bg-stone-50 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-100"
                    }`}
                  />
                  {errors.orderDetails && <p className="mt-1.5 text-xs text-red-600">{errors.orderDetails}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 text-stone-900 font-semibold text-base hover:bg-amber-400 active:bg-amber-600 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-sm hover:shadow-amber-200"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Submit Inquiry
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-stone-400">
                  We'll call you back at <strong className="text-stone-600">9509055930</strong> within a few hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
