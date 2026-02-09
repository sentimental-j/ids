import { useEffect } from 'react';
import { ArrowLeft, Mail, Phone, Globe } from 'lucide-react';

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-beige">
      {/* Header */}
      <header className="bg-dark py-4">
        <div className="w-full px-8 lg:px-16 flex items-center justify-between">
          <a
            href="/"
            className="hover:opacity-80 transition-opacity"
          >
            <img 
              src="/logo.png" 
              alt="IDS Transportation" 
              className="h-14 w-auto object-contain invert"
            />
          </a>
          <a
            href="/"
            className="flex items-center gap-2 text-beige/60 hover:text-cyan transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>
        </div>
      </header>

      {/* Content */}
      <main className="py-16 lg:py-24">
        <div className="w-full max-w-4xl mx-auto px-8 lg:px-16">
          {/* Title */}
          <div className="mb-12">
            <span className="eyebrow mb-4 block">LEGAL</span>
            <h1 className="font-display text-display-2 font-bold text-dark mb-4">
              Terms & Conditions
            </h1>
            <p className="text-text-secondary">
              For IDS Transportation SMS Messaging Program
            </p>
          </div>

          {/* Effective Date */}
          <div className="bg-white/50 p-6 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Effective Date:</span>
                <span className="ml-2 text-dark font-medium">July 1, 2025</span>
              </div>
              <div>
                <span className="text-text-secondary">Last Updated:</span>
                <span className="ml-2 text-dark font-medium">July 15, 2025</span>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-12">
            {/* Section 1 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                1. Introduction
              </h2>
              <p className="text-text-secondary leading-relaxed">
                Welcome to the IDS Transportation SMS Messaging Program. These Terms & Conditions 
                govern your use of our SMS service, which provides updates, dispatch notifications, 
                safety alerts, and other transportation-related messages. By enrolling, you agree 
                to be bound by these terms.
              </p>
            </section>

            {/* Section 2 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                2. Description of Service
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                Our SMS Messaging Program facilitates communication between IDS Transportation 
                and drivers, partners, and customers. Messages may include:
              </p>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  Load assignments and dispatch updates
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  Delivery schedules and routing info
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  Safety or compliance reminders
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  General operational updates
                </li>
              </ul>
              <p className="text-text-secondary leading-relaxed mt-4">
                Standard message and data rates may apply per your mobile plan.
              </p>
            </section>

            {/* Section 3 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                3. Opt-In and Opt-Out Procedures
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-medium text-dark mb-2">Opt-In:</h3>
                  <p className="text-text-secondary leading-relaxed mb-2">
                    You may opt in by:
                  </p>
                  <ul className="space-y-2 text-text-secondary">
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                      Texting START or YES to 847-999-0550
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                      Opting in via our website or onboarding process
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium text-dark mb-2">Opt-Out:</h3>
                  <p className="text-text-secondary leading-relaxed mb-2">
                    At any time, unsubscribe by replying:
                  </p>
                  <div className="bg-dark/5 p-4">
                    <p className="font-mono text-dark font-medium">
                      STOP, CANCEL, END, QUIT, UNSUBSCRIBE, STOPALL
                    </p>
                  </div>
                  <p className="text-text-secondary leading-relaxed mt-2">
                    To rejoin, simply opt in again.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                4. Message Frequency & Fees
              </h2>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  The number of messages will vary based on operational needs.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  Standard text messaging rates may apply based on your mobile carrier plan.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  IDS Transportation is not responsible for any SMS fees incurred—please consult your mobile carrier.
                </li>
              </ul>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                5. Help & Customer Support
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                For assistance:
              </p>
              <ul className="space-y-2 text-text-secondary mb-6">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  Reply with HELP or INFO
                </li>
              </ul>
              <p className="text-text-secondary leading-relaxed mb-4">
                Or contact us:
              </p>
              <div className="bg-white/50 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-cyan" />
                  <span className="text-dark">info@idstransport.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan" />
                  <span className="text-dark">847-999-0550</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-cyan" />
                  <span className="text-dark">www.idstransport.com</span>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                6. Data Security & Privacy
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We take reasonable steps to protect your personal data. However, no mobile 
                transmission is completely secure. Use of the service is at your own risk. 
                For more details on how we handle your data, please refer to our{' '}
                <a href="#" className="text-cyan hover:underline">Privacy Policy</a>.
              </p>
            </section>

            {/* Section 7 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                7. Third-Party Sharing
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We do not share your phone number with third-party marketers. We may share 
                limited information with service providers that assist in message delivery, 
                as well as with legal authorities when required by law.
              </p>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                8. Service Limitations & Disclaimers
              </h2>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  This SMS service is provided "as is."
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  IDS Transportation is not liable for message delays, carrier issues, or service disruptions.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-cyan mt-2 flex-shrink-0" />
                  The SMS service may not be available in all areas or on all mobile carriers.
                </li>
              </ul>
            </section>

            {/* Section 9 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                9. Modifications to Terms
              </h2>
              <p className="text-text-secondary leading-relaxed">
                We may update these Terms at any time. Updates will be posted on our website 
                and continued use implies acceptance of those changes.
              </p>
            </section>

            {/* Section 10 */}
            <section>
              <h2 className="font-display text-xl font-semibold text-dark mb-4">
                10. Contact Information
              </h2>
              <p className="text-text-secondary leading-relaxed mb-4">
                For any questions:
              </p>
              <div className="bg-dark text-beige p-6">
                <div className="font-display text-lg font-semibold mb-4">
                  IDS Transportation
                </div>
                <div className="space-y-2 text-beige/80">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-cyan" />
                    info@idstransport.com
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-cyan" />
                    847-999-0550
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-cyan" />
                    www.idstransport.com
                  </div>
                </div>
              </div>
            </section>

            {/* Agreement */}
            <section className="bg-cyan/10 p-6">
              <p className="text-dark leading-relaxed">
                By subscribing to our SMS messaging service, you confirm that you have read, 
                understood, and agreed to these Terms & Conditions.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark py-8">
        <div className="w-full px-8 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-beige/40 text-sm">
            © {new Date().getFullYear()} IDS Transportation. All rights reserved.
          </p>
          <a
            href="/"
            className="text-beige/60 hover:text-cyan transition-colors text-sm"
          >
            Back to Home
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Terms;
