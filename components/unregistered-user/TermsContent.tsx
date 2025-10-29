"use client"

import { useEffect, useState } from "react";

type Section = {
  id: string;
  title: string;
  number: number;
};

const sections: Section[] = [
  { id: "introduction", title: "Introduction", number: 1 },
  { id: "acceptance-of-terms", title: "Acceptance of Terms", number: 2 },
  { id: "eligibility", title: "Eligibility", number: 3 },
  { id: "user-responsibilities", title: "User Responsibilities", number: 4 },
  { id: "property-listings", title: "Property Listings", number: 5 },
  { id: "communication", title: "Communication", number: 6 },
  { id: "payments", title: "Payments", number: 7 },
  { id: "prohibited-activities", title: "Prohibited Activities", number: 8 },
  { id: "limitation-of-liability", title: "Limitation of Liability", number: 9 },
  { id: "account-termination", title: "Account Termination", number: 10 },
  { id: "change-to-terms", title: "Change to Terms", number: 11 },
  { id: "contact-us", title: "Contact Us", number: 12 },
];

export default function TermsContent() {
  const [activeSection, setActiveSection] = useState<string>("introduction");
  const [isMobile, setIsMobile] = useState(false);
  const [showContent, setShowContent] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      setShowContent(window.innerWidth >= 1024);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      
      if (isMobile) {
        setShowContent(true);
      }
    }
  };

  const handleBackToTOC = () => {
    setShowContent(false);
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 lg:gap-12">
        {/* Table of Contents - Left Side */}
        <aside
          className={`${
            isMobile && showContent ? "hidden" : "block"
          } lg:block lg:sticky lg:top-24 lg:self-start`}
        >
          <div className="bg-white rounded-2xl shadow-sm p-6 lg:p-8">
            <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-6">
              Table of Content
            </h2>
            <nav>
              <ul className="space-y-4">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      onClick={() => handleClick(section.id)}
                      className={`text-left w-full transition-colors duration-200 ${
                        activeSection === section.id
                          ? "text-primary-500 font-semibold"
                          : "text-gray-700 hover:text-primary-500"
                      }`}
                    >
                      <span className="text-base">
                        {section.number}. {section.title}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>

        {/* Vertical Divider - Hidden on mobile */}
        {/* <div className="hidden lg:block absolute left-[370px] top-0 bottom-0 w-px bg-gray-200" /> */}

        {/* Content - Right Side */}
        <article
          className={`${
            isMobile && !showContent ? "hidden" : "block"
          } bg-white rounded-2xl shadow-sm p-6 lg:p-10`}
        >
          {isMobile && (
            <button
              onClick={handleBackToTOC}
              className="mb-6 text-primary-600 hover:text-primary-700 flex items-center gap-2 font-medium"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M12.5 15L7.5 10L12.5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to Table of Contents
            </button>
          )}

          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <section id="introduction" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Introduction</h3>
              <p className="text-gray-700 mb-3">
                <span className="font-semibold">Effective Date: [Insert Date]</span>
              </p>
              <p className="text-gray-700 leading-relaxed">
                Welcome to Brooch! We are delighted to have you on our platform. Brooch is a digital
                marketplace designed to connect property seekers, sellers, developers, and realtors in
                Nigeria. By accessing, browsing, or using Brooch in any way, you agree to comply with and be
                bound by the following Terms & Conditions, together with our Privacy Policy. Please take your
                time to read these terms carefully before using the platform.
              </p>
            </section>

            {/* Acceptance of Terms */}
            <section id="acceptance-of-terms" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Acceptance of Terms</h3>
              <p className="text-gray-700 leading-relaxed">
                When you create an account, log in, or interact with Brooch in any form, you confirm that you
                accept these Terms & Conditions. If at any point you do not agree, you must discontinue use of
                the platform. These terms apply to all users, including property seekers, sellers, developers,
                and realtors.
              </p>
            </section>

            {/* Eligibility */}
            <section id="eligibility" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Eligibility</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-500 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    To create an account on Brooch, you must be at least 18 years old and legally capable of
                    entering into binding contracts.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-500 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Realtors and Developers are required to provide accurate professional details and may be
                    asked to submit supporting documents (such as business registration or identification) for
                    verification purposes.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-500 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Brooch reserves the right to refuse or revoke access to anyone who does not meet eligibility
                    requirements.
                  </span>
                </li>
              </ul>
            </section>

            {/* User Responsibilities */}
            <section id="user-responsibilities" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">User Responsibilities</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">As a user of Brooch, you agree to:</p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Provide accurate and truthful information when creating an account, listing a property, or
                    contacting other users.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Keep your account credentials (username, email, password) private and secure, and notify
                    Brooch immediately if you suspect unauthorized use.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Refrain from using Brooch for unlawful purposes, including fraud, scams, or
                    misrepresentation.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Respect other users by maintaining polite and professional communication within the
                    platform.
                  </span>
                </li>
              </ul>
              <p className="text-gray-700 mt-4 leading-relaxed">
                Failure to follow these responsibilities may result in account suspension or termination.
              </p>
            </section>

            {/* Property Listings */}
            <section id="property-listings" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Property Listings</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    All property listings submitted on Brooch must include accurate details, clear photographs,
                    and lawful ownership or agency rights.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Listings are subject to verification and review by Brooch before becoming visible to the
                    public. Verification does not guarantee sale or rent but provides added trust for seekers.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Brooch reserves the right to edit, reject, or remove any listing that is incomplete,
                    misleading, fraudulent, or in violation of our guidelines.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    You, the user, remain the owner of the content you upload, but by posting, you grant Brooch
                    the non-exclusive right to display, promote, and distribute your listing on the platform.
                  </span>
                </li>
              </ul>
            </section>

            {/* Communication */}
            <section id="communication" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Communication</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Brooch offers built-in messaging tools to allow direct and safe communication between
                    seekers, sellers, developers, and realtors.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    All communication must be respectful and related to property inquiries. Spamming,
                    harassment, offensive language, or unrelated promotions are strictly prohibited.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Brooch reserves the right to edit, reject, or remove any listing that is incomplete,
                    misleading, fraudulent, or in violation of our guidelines.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Users are encouraged to keep discussions within the platform for transparency and safety.
                    Brooch is not responsible for interactions or agreements made outside of the app.
                  </span>
                </li>
              </ul>
            </section>

            {/* Payments */}
            <section id="payments" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Payments (if applicable)</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Certain services on Brooch, such as premium features, highlighted listings, or advertising,
                    may require payment.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Payments must be made through secure and authorized channels provided by Brooch. We do not
                    accept responsibility for any payments made outside the platform.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    All payments are non-refundable unless otherwise stated in a specific service agreement.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    By making a payment, you confirm that you are authorized to use the payment method and that
                    the information provided is accurate.
                  </span>
                </li>
              </ul>
            </section>

            {/* Prohibited Activities */}
            <section id="prohibited-activities" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Prohibited Activities</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                While using Brooch, you agree not to:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Post fake, duplicate, or misleading property listings.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Pretend to be another person, company, or agent.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Upload harmful files, malware, or content intended to disrupt the platform.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Engage in illegal activities, such as money laundering, advance-fee scams, or property
                    fraud.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Circumvent security systems, manipulate reviews, or misuse Brooch services in any way.
                  </span>
                </li>
              </ul>
              <p className="text-gray-700 mt-4 leading-relaxed">
                Any of the above actions may lead to immediate account suspension, legal action, or both.
              </p>
            </section>

            {/* Limitation of Liability */}
            <section id="limitation-of-liability" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Limitation of Liability</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Brooch is a property marketplace and does not own, manage, or directly sell any properties
                listed on the platform. Therefore:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    We cannot guarantee the accuracy, quality, or availability of listings provided by users.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    We are not responsible for disputes, losses, or damages resulting from property transactions
                    or agreements between users.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    While we strive to keep the platform safe and secure, we do not accept liability for
                    technical interruptions, delays, or errors caused by third-party services.
                  </span>
                </li>
              </ul>
            </section>

            {/* Account Termination */}
            <section id="account-termination" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Account Termination</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Brooch reserves the right to suspend or permanently terminate any account that violates
                    these Terms & Conditions, misuses the platform, or engages in fraudulent activities.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                  <span className="leading-relaxed">
                    Users may request account deletion at any time by contacting Brooch support. Once deleted,
                    your listings and data will no longer be visible on the platform, though some information
                    may remain for legal or record-keeping purposes.
                  </span>
                </li>
              </ul>
            </section>

            {/* Changes to Terms */}
            <section id="change-to-terms" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Changes to Terms</h3>
              <p className="text-gray-700 leading-relaxed">
                Brooch may update these Terms & Conditions at any time. If significant changes are made, users
                will be notified via email or in-app notifications. Continued use of the platform after changes
                means you accept the updated terms. We encourage you to review this page regularly.
              </p>
            </section>

            {/* Contact Us */}
            <section id="contact-us" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-primary-500 mb-4">Contact Us</h3>
              <p className="text-gray-700 leading-relaxed">
                Brooch may update these Terms & Conditions at any time. If significant changes are made, users
                will be notified via email or in-app notifications. Continued use of the platform after changes
                means you accept the updated terms. We encourage you to review this page regularly.
              </p>
            </section>
          </div>
        </article>
      </div>
    </section>
  );
}
