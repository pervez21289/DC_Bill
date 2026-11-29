import React from "react";
import "./TermsAndConditions.css";

const SITE_URL = "https://invoice.nexbillpos.com";

// Use <Placeholder>...</Placeholder> for values you still need to fill in.
const Placeholder = ({ children }) => (
  <span className="tc-placeholder">[{children}]</span>
);

const b = (text) => <strong>{text}</strong>;

// Each section: { title, paragraphs?: [], intro?: "", items?: [] }
const SECTIONS = [
  {
    title: "1. Introduction and acceptance",
    paragraphs: [
      "These Terms and Conditions govern access to and use of NexBillPOS, including its website, applications, restaurant billing tools, reports, and related services. By registering for, accessing, or using NexBillPOS, you agree to these terms. If you do not agree, do not use the service.",
    ],
  },
  {
    title: "2. Definitions",
    items: [
      <>{b("“NexBillPOS”, “we”, “us” or “our”")} means the owner and operator of the NexBillPOS service.</>,
      <>{b("“Customer” or “you”")} means the individual or business registering for or using the service.</>,
      <>{b("“Service”")} means the cloud-based POS billing software and associated features made available by NexBillPOS.</>,
      <>{b("“Customer Data”")} means business information and other content submitted to the service by or on behalf of the customer.</>,
    ],
  },
  {
    title: "3. Account registration and security",
    items: [
      "You must provide accurate and current information when creating an account and keep it updated.",
      "You are responsible for protecting your login credentials and for activity carried out through your account.",
      "Do not share credentials with unauthorized persons. Create separate user access where the service provides that facility.",
      "Notify us promptly if you suspect unauthorized access or a security incident involving your account.",
      "We may restrict or suspend an account where information is materially false or the account is used in violation of these terms or applicable law.",
    ],
  },
  {
    title: "4. Cloud-based service and internet requirements",
    items: [
      "NexBillPOS is provided exclusively as a cloud-based software-as-a-service (SaaS) platform, accessed over the internet through supported devices and browsers.",
      "An internet connection is required for the service. Unless a specific feature is expressly stated to support offline operation, you should assume that billing and other platform functions will not be available during an internet outage.",
      "You are responsible for your internet connection, local network, devices, power supply, printer configuration, and other equipment used to access the service.",
      "NexBillPOS does not provide a locally hosted or self-managed server installation as part of this service.",
    ],
  },
  {
    title: "5. Permitted use",
    paragraphs: [
      "You may use NexBillPOS for lawful business operations and only in accordance with these terms. You must not:",
    ],
    items: [
      "Use the service for fraudulent, unlawful, or misleading activities.",
      "Attempt unauthorized access to accounts, systems, servers, or databases.",
      "Copy, resell, sublicense, reverse engineer, or attempt to extract the source code of the service, except where applicable law expressly permits it.",
      "Upload malware or interfere with the security, availability, or performance of the service.",
      "Use the service in a way that infringes another person's rights or disrupts other customers.",
    ],
  },
  {
    title: "6. Subscriptions, fees, and payment",
    items: [
      "Some features may require a paid subscription. Applicable plan details, fees, billing periods, and taxes will be displayed or communicated before purchase.",
      "You authorize the applicable subscription charges when you purchase or renew a plan.",
      "Access to paid features may be restricted if payment is overdue or a subscription expires.",
      "We may change subscription prices prospectively by giving reasonable prior notice. A price change will not retrospectively alter a completed billing period.",
      "Refunds and cancellations are governed by the refund or cancellation terms presented at purchase and applicable law.",
    ],
  },
  {
    title: "7. Billing, invoices, and tax compliance",
    items: [
      "NexBillPOS provides tools to create bills, receipts, invoices, and business reports based on information entered or configured by the customer.",
      "You are responsible for the accuracy of product details, prices, discounts, tax rates, GSTIN, HSN/SAC codes, business details, and invoice content.",
      "You are responsible for determining and meeting your obligations under applicable GST, tax, accounting, consumer protection, and other laws.",
      "NexBillPOS is a software provider and does not provide legal, tax, or accounting advice. You should consult a qualified professional for compliance advice.",
      "We are not responsible for penalties or losses caused by inaccurate customer-entered information or the customer's failure to meet legal obligations.",
    ],
  },
  {
    title: "8. Customer data, ownership, and privacy",
    items: [
      "As between you and NexBillPOS, you retain your rights in Customer Data.",
      "You grant us permission to host, store, transmit, back up, and otherwise process Customer Data to the extent reasonably necessary to provide, secure, maintain, and support the service.",
      "You must have the rights and permissions required to submit information about your customers, employees, suppliers, and other individuals.",
      "Our collection and use of personal information is described in our Privacy Policy, which should be read together with these terms.",
      "We may disclose information where required by applicable law or a valid legal process.",
    ],
  },
  {
    title: "9. Data security, backup, and recovery",
    items: [
      "We use reasonable technical and organizational measures intended to protect Customer Data against unauthorized access, loss, or misuse.",
      "We maintain backup and recovery processes appropriate to the service. Backup frequency, retention, and recovery objectives may be described in a separate Data Backup Policy.",
      "No online service or backup method can be guaranteed to be completely secure or immune from data loss.",
      "Where export tools are available, you should periodically export and retain important business records.",
      "Following an incident, restoration will depend on the availability and integrity of recoverable data and backups.",
    ],
  },
  {
    title: "10. Availability, maintenance, and changes",
    items: [
      "We aim to keep NexBillPOS available and functioning reliably, but do not guarantee uninterrupted or error-free access.",
      "Temporary interruptions may occur due to maintenance, upgrades, infrastructure or network failures, security events, or circumstances beyond our reasonable control.",
      "We may update, improve, replace, or discontinue features. Where reasonably practicable, we will give notice of material changes that affect customers.",
      "We will make reasonable efforts to communicate planned maintenance that is expected to materially affect service availability.",
    ],
  },
  {
    title: "11. Third-party services",
    paragraphs: [
      "NexBillPOS may rely on or integrate with third-party services such as cloud hosting, payment gateways, messaging providers, email services, and other integrations. Your use of those services may be subject to separate terms. We are not responsible for failures or changes originating solely from third-party services, but this does not exclude responsibilities that cannot legally be excluded.",
    ],
  },
  {
    title: "12. Intellectual property",
    items: [
      "NexBillPOS and its software, source code, design, interface, branding, logos, and documentation are owned by or licensed to the service operator and are protected by applicable intellectual property laws.",
      "Subject to these terms and payment of applicable fees, we grant you a limited, non-exclusive, non-transferable, revocable right to use the service for your internal business operations during your subscription.",
      "No ownership of the software or its intellectual property is transferred to you.",
      "Customer Data remains subject to the ownership provisions in Section 8.",
    ],
  },
  {
    title: "13. Suspension and termination",
    paragraphs: [
      "We may suspend or terminate access where reasonably necessary if you materially breach these terms, use the service unlawfully, fail to pay amounts due, threaten the security or operation of the service, or where suspension is required by law. Where practicable, we will provide notice and an opportunity to remedy the issue.",
      "You may stop using the service and cancel your subscription in accordance with the applicable plan and cancellation terms. On termination, access to the service may end. You should export your data before access ends where export functionality is available. Data retention and deletion will be handled in accordance with our Privacy Policy, applicable law, and any applicable retention policy.",
    ],
  },
  {
    title: "14. Disclaimers and limitation of liability",
    paragraphs: [
      "The service is provided on an “as available” basis. To the extent permitted by applicable law, we do not warrant that the service will meet every business requirement or operate without interruption, error, or defect.",
      "To the maximum extent permitted by applicable law, NexBillPOS will not be liable for indirect, incidental, special, punitive, or consequential losses, including loss of profits, revenue, business opportunity, or goodwill. Nothing in these terms excludes or limits liability that cannot be excluded or limited under applicable law, including liability arising from fraud or wilful misconduct.",
      "Subject to the foregoing and to the extent permitted by law, our aggregate liability arising out of the service will not exceed the subscription fees paid by you to NexBillPOS for the service during the twelve months immediately preceding the event giving rise to the claim.",
    ],
  },
  {
    title: "15. Changes to these terms",
    paragraphs: [
      "We may revise these terms from time to time. The updated version will be published on this page with a revised effective date. If a change is material, we will take reasonable steps to notify customers. Your continued use after the revised terms take effect will constitute acceptance to the extent permitted by applicable law. If you do not agree, you should stop using the service.",
    ],
  },
  {
    title: "16. Governing law and disputes",
    paragraphs: [
      <>
        These terms are governed by the laws of India. Subject to applicable law,
        disputes will be submitted to the competent courts at{" "}
        <Placeholder>Insert city and state</Placeholder>.
      </>,
    ],
  },
];

export default function TermsAndConditions({
    effectiveDate = "1 December 2026", // e.g. "1 December 2026"; null shows a placeholder
}) {
  const year = new Date().getFullYear();

  return (
    <div className="tc-page">
      <header className="tc-header">
        <div className="tc-header-inner">
          <a className="tc-brand" href={SITE_URL}>
            NexBill<span>POS</span>
          </a>
          <a className="tc-header-link" href={SITE_URL}>
            Back to website
          </a>
        </div>
      </header>

      <main className="tc-main">
        <div className="tc-intro">

          <h1 className="tc-title">Terms &amp; Conditions</h1>
          <div className="tc-updated">
            Effective date:{" "}
            {effectiveDate ? (
              effectiveDate
            ) : (
              <Placeholder>Insert effective date</Placeholder>
            )}
          </div>
        </div>

        <div className="tc-notice">
          <strong>Cloud-based service:</strong> NexBillPOS is provided as an
          online software service. An active internet connection is required to
          access and use the platform. NexBillPOS does not provide a locally
          hosted or offline version under this service.
        </div>

        <article className="tc-content">
          {SECTIONS.map(({ title, paragraphs = [], items = [] }) => (
            <section className="tc-section" key={title}>
              <h2>{title}</h2>
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {items.length > 0 && (
                <ul>
                  {items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="tc-section">
            <h2>17. Contact us</h2>
            <div className="tc-contact">
              <strong>NexBillPOS</strong>
              <br />
              Website: <a href={SITE_URL}>{SITE_URL}</a>
              <br />
                          Support email:info@nexbillpos.com
              <br />
             
            
            </div>
          </section>

          <p>
            <strong>
              By creating an account or using NexBillPOS, you acknowledge that
              you have read and understood these Terms and Conditions.
            </strong>
          </p>
        </article>
      </main>

      <footer className="tc-footer">
        <div className="tc-footer-inner">
          <span>© {year} NexBillPOS. All rights reserved.</span>
          <span>
            <a href={SITE_URL}>Home</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
