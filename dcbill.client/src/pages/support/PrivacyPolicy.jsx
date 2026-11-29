import React from "react";
import "./TermsAndConditions.css"; // shared layout/theme with the Terms page
import "./PrivacyPolicy.css";

const SITE_URL = "https://invoice.nexbillpos.com";

const Placeholder = ({ children }) => (
  <span className="tc-placeholder">[{children}]</span>
);

// Block helpers keep the content below compact.
const p = (text) => ({ type: "p", text });
const ul = (...items) => ({ type: "ul", items });
const h3 = (text) => ({ type: "h3", text });

const SECTIONS = [
  {
    title: "1. Information We Collect",
    blocks: [
      p("We collect information necessary to provide, operate, maintain and improve our services."),
      h3("1.1 Account and Business Information"),
      ul(
        "Business or company name.",
        "Owner and administrator names.",
        "Email addresses and mobile numbers.",
        "Business addresses and contact details.",
        "Login credentials and account information.",
        "Business configuration and subscription information."
      ),
      h3("1.2 Business and Transaction Information"),
      p("When businesses use NexBillPOS, they may submit or generate the following information:"),
      ul(
        "Product and service information.",
        "Sales, purchase and transaction records.",
        "Invoices, bills and payment records.",
        "Customer and supplier details.",
        "GST and other tax-related information.",
        "Inventory and stock information.",
        "Pricing, discounts and financial reports.",
        "Employee and user information."
      ),
      h3("1.3 Technical and Usage Information"),
      ul(
        "IP addresses.",
        "Browser and operating system information.",
        "Device information.",
        "Login and access activity.",
        "Application usage information.",
        "Error reports and diagnostic information.",
        "Performance and technical analytics."
      ),
    ],
  },
  {
    title: "2. How We Use Information",
    blocks: [
      p("We use collected information for legitimate business and operational purposes, including:"),
      ul(
        "Creating and managing business accounts.",
        "Providing cloud-based POS and billing functionality.",
        "Processing sales, invoices and transactions.",
        "Maintaining inventory and business records.",
        "Generating business reports.",
        "Providing customer support and troubleshooting.",
        "Maintaining platform security and reliability.",
        "Detecting fraud, misuse and unauthorized access.",
        "Maintaining backups and disaster recovery procedures.",
        "Improving application performance and functionality.",
        "Complying with applicable legal requirements."
      ),
    ],
  },
  {
    title: "3. Analytics and Service Improvement",
    blocks: [
      p("NexBillPOS uses technical and application usage analytics to understand how the platform performs and how users interact with its features."),
      p("Analytics may be used for:"),
      ul(
        "Understanding application usage patterns.",
        "Identifying errors and performance issues.",
        "Improving application speed and reliability.",
        "Developing and improving existing features.",
        "Monitoring service stability.",
        "Identifying security issues and unusual activity."
      ),
      p("Where reasonably practicable, analytics are performed using aggregated, anonymized or otherwise minimized information. Where identifiable personal information is required for analytics, it will be processed only for an appropriate purpose and in accordance with applicable law."),
      p("We do not sell customer business databases or personal information to third parties for their independent commercial use."),
      p("Analytics activities are intended to improve the NexBillPOS platform and are not a transfer of ownership of customer business records to NexBillPOS."),
    ],
  },
  {
    title: "4. Customer Data and Ownership",
    blocks: [
      p("Businesses using NexBillPOS retain their ownership and rights in their underlying business information, including:"),
      ul(
        "Sales and purchase records.",
        "Invoices and transaction records.",
        "Product and inventory information.",
        "Customer and supplier records.",
        "Business reports and other submitted business information."
      ),
      p("NexBillPOS does not claim ownership of customer business records merely because they are stored or processed through our platform."),
      p("Customers authorize NexBillPOS to host, store, access, process, transmit, back up and maintain their information to the extent reasonably necessary to provide, secure and support the services."),
      p(
        <>
          <strong>NexBillPOS retains all intellectual property rights</strong> in its
          software, source code, application design, user interface, database
          structure, architecture, algorithms, branding, logos, documentation and
          underlying technology, subject to applicable law.
        </>
      ),
      p("Nothing in this Privacy Policy transfers ownership of NexBillPOS software or intellectual property to customers."),
    ],
  },
  {
    title: "5. Customer and End-User Information",
    blocks: [
      p("Businesses may enter information relating to their customers, employees, suppliers and other individuals into NexBillPOS."),
      p("The business customer is responsible for ensuring that it has the necessary legal authority, permissions, notices and lawful grounds to collect and submit such information."),
      p("Depending on the nature of the processing and applicable law, the business customer may act as the Data Fiduciary and NexBillPOS may process information on its behalf. NexBillPOS may also independently determine certain purposes of processing, such as account administration, platform security and service analytics."),
      p("NexBillPOS will process information in accordance with applicable law, its contractual obligations and the purposes described in this Privacy Policy."),
    ],
  },
  {
    title: "6. Cloud Hosting and Data Storage",
    blocks: [
      p("NexBillPOS operates as a cloud-based software service. Customer information is stored and processed using a combination of our own hosting infrastructure and third-party hosting or cloud infrastructure."),
      p("Our hybrid infrastructure may include:"),
      ul(
        "Our own server infrastructure.",
        "Third-party cloud or hosting services.",
        "Network and infrastructure service providers.",
        "Backup and recovery infrastructure."
      ),
      p("The location of storage and processing may depend on the infrastructure and service providers used to operate NexBillPOS."),
      p("Where applicable, we take reasonable steps to ensure that third-party service providers process information only for authorized service-related purposes and subject to appropriate contractual and security safeguards."),
      p("NexBillPOS requires an internet connection for its cloud-based functionality. Data entered into the platform may be transmitted to and stored on the relevant hosting infrastructure."),
    ],
  },
  {
    title: "7. Developer and Technical Support Access",
    blocks: [
      p("Authorized NexBillPOS personnel may access customer information when reasonably necessary for:"),
      ul(
        "Resolving technical support requests.",
        "Investigating application errors.",
        "Diagnosing database or performance issues.",
        "Maintaining and troubleshooting the platform.",
        "Investigating security incidents.",
        "Restoring services or recovering information."
      ),
      p("Such access is intended to be limited to legitimate operational and support requirements."),
      p("We do not intend to access customer business information for unrelated personal purposes or unauthorized use."),
      p("Technical access may involve viewing relevant records, system information or database entries where necessary to investigate and resolve an issue."),
    ],
  },
  {
    title: "8. Data Security",
    blocks: [
      p("We take reasonable technical and organizational measures designed to protect information against unauthorized access, alteration, disclosure, destruction and misuse."),
      p("Security measures may include:"),
      ul(
        "Authentication and access controls.",
        "Password protection.",
        "HTTPS and secure communication where supported.",
        "Database access restrictions.",
        "Server and application monitoring.",
        "Security updates and maintenance.",
        "Backup and recovery procedures."
      ),
      p("However, no website, cloud infrastructure, internet transmission or electronic storage system can be guaranteed to be completely secure."),
      p("NexBillPOS cannot guarantee that unauthorized access, cyberattacks, hardware failures, software vulnerabilities or other security incidents will never occur."),
      p("We will take appropriate steps to investigate and respond to security incidents and make notifications where required by applicable law."),
    ],
  },
  {
    title: "9. Sharing and Disclosure of Information",
    blocks: [
      p("NexBillPOS does not sell customer business databases or personal information to third parties for their independent commercial use."),
      p("Information may be shared or disclosed in the following circumstances:"),
      h3("9.1 Infrastructure and Service Providers"),
      p("We may share necessary information with hosting providers, cloud infrastructure providers, backup providers, network providers and other technical service providers to operate and maintain NexBillPOS."),
      h3("9.2 Legal Requirements"),
      p("We may disclose information where required by applicable law, court orders, lawful government requests or other legal obligations."),
      h3("9.3 Security and Protection"),
      p("We may disclose relevant information when reasonably necessary to investigate fraud, unauthorized access, security incidents or unlawful misuse of our services."),
      h3("9.4 Business Transfers"),
      p("Information may be transferred as part of a lawful restructuring, business transfer, succession or similar transaction, subject to applicable legal requirements and appropriate safeguards."),
      h3("9.5 Customer Authorization"),
      p("Information may be shared where specifically authorized by the relevant customer or where necessary to provide a requested service."),
    ],
  },
  {
    title: "10. Cookies and Similar Technologies",
    blocks: [
      p("Our website and application may use cookies and similar technologies to:"),
      ul(
        "Maintain login sessions.",
        "Remember user preferences.",
        "Improve application functionality.",
        "Understand website and application usage.",
        "Improve security and performance."
      ),
      p("Users may manage cookies through their browser settings. Disabling certain cookies may affect application functionality."),
    ],
  },
  {
    title: "11. Data Retention and Deletion",
    blocks: [
      p("We retain information for as long as reasonably necessary to provide our services, maintain customer accounts, fulfil contractual obligations, resolve disputes, maintain security and comply with applicable laws."),
      p("When a customer terminates an account, the customer may contact NexBillPOS to request access to, export or deletion of its business information, subject to applicable law, contractual obligations and technical limitations."),
      p("Certain information may be retained where required for legal, regulatory, security, accounting or dispute-resolution purposes."),
      p("Information stored in backups may remain temporarily until the relevant backup retention cycle expires. Such information will not be retained indefinitely without a legitimate reason."),
    ],
  },
  {
    title: "12. User Responsibilities",
    blocks: [
      p("Customers and authorized users are responsible for:"),
      ul(
        "Providing accurate registration information.",
        "Maintaining the confidentiality of login credentials.",
        "Restricting access to authorized personnel.",
        "Using the platform lawfully.",
        "Obtaining necessary permissions for information entered into NexBillPOS.",
        "Ensuring the accuracy of their business records.",
        "Maintaining independent copies of important business records where appropriate."
      ),
      p("Customers should immediately notify NexBillPOS if they suspect unauthorized access to their accounts."),
    ],
  },
  {
    title: "13. Third-Party Services and External Links",
    blocks: [
      p("NexBillPOS may use third-party services or provide links to external websites."),
      p("Third-party services may have separate privacy policies and data handling practices. NexBillPOS does not control the independent privacy practices of such third parties."),
      p("Customers should review the relevant third-party privacy policies before using their services."),
    ],
  },
  {
    title: "14. Children's Privacy",
    blocks: [
      p("NexBillPOS is intended primarily for business use and is not designed as a service for children to use independently."),
      p("We do not knowingly collect personal information directly from children for independent account registration. Where information relating to children is submitted through a business account, applicable legal requirements must be followed."),
    ],
  },
  {
    title: "15. Privacy Rights and Requests",
    blocks: [
      p("Subject to applicable Indian laws, individuals may have rights relating to their personal information, including:"),
      ul(
        "Requesting information about the processing of their personal data.",
        "Requesting correction or updating of inaccurate data.",
        "Requesting erasure where legally applicable.",
        "Withdrawing consent where processing is based on consent.",
        "Raising grievances regarding personal data processing."
      ),
      p("Requests relating to information entered into a business customer's account may be directed through the relevant business customer where appropriate."),
      p("NexBillPOS will assist with applicable requests in accordance with its legal obligations and contractual responsibilities."),
    ],
  },
  {
    title: "16. Data Breach and Security Incidents",
    blocks: [
      p("If we become aware of a personal data breach or security incident affecting information processed through NexBillPOS, we will take reasonable steps to investigate, contain and address the incident."),
      p("Notifications to affected individuals, customers, government authorities or other relevant parties will be made where and when required under applicable law."),
    ],
  },
  {
    title: "17. Changes to This Privacy Policy",
    blocks: [
      p("We reserve the right to update or modify this Privacy Policy from time to time to reflect changes in our services, infrastructure, business practices or applicable legal requirements."),
      p("The updated version will be published on our website with a revised “Last Updated” date."),
      p("Where material changes require additional notice or consent under applicable law, we will take appropriate steps to provide such notice or obtain consent."),
    ],
  },
  {
    title: "18. Applicable Laws",
    blocks: [
      p("This Privacy Policy is intended to operate in accordance with applicable laws of India, including, as applicable:"),
      ul(
        "The Information Technology Act, 2000.",
        "The Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, where applicable.",
        "The Digital Personal Data Protection Act, 2023.",
        "The Digital Personal Data Protection Rules, 2025, as and when the relevant provisions become applicable."
      ),
      p("Applicable legal requirements and their commencement dates will determine the obligations of NexBillPOS and its customers."),
    ],
  },
];

const renderBlock = (block, i) => {
  switch (block.type) {
    case "h3":
      return <h3 key={i}>{block.text}</h3>;
    case "ul":
      return (
        <ul key={i}>
          {block.items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
    default:
      return <p key={i}>{block.text}</p>;
  }
};

export default function PrivacyPolicy({ lastUpdated = "9 November 2026" }) {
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
          <h1 className="tc-title">Privacy Policy</h1>
          <div className="tc-updated">Last updated: {lastUpdated}</div>
        </div>

        <article className="tc-content">
          <section className="tc-section">
            <p>
              Welcome to <strong>NexBillPOS</strong> (“NexBillPOS”, “we”, “our”, or “us”).
            </p>
            <p>
              This Privacy Policy describes how NexBillPOS collects, uses, processes,
              stores, protects and discloses information when you access or use our
              website, cloud-based POS billing software and related services.
            </p>
            <p>
              By creating an account or using our services, you acknowledge that you
              have been provided access to this Privacy Policy. Where applicable law
              requires consent or another lawful basis for processing, we will rely on
              the appropriate legal basis rather than treating access to this policy
              alone as consent.
            </p>
          </section>

          {SECTIONS.map(({ title, blocks }) => (
            <section className="tc-section" key={title}>
              <h2>{title}</h2>
              {blocks.map(renderBlock)}
            </section>
          ))}

          <section className="tc-section">
            <h2>19. Contact and Grievance Redressal</h2>
            <p>
              For questions, privacy-related requests, complaints or concerns regarding
              the processing of information, please contact NexBillPOS using the
              details below.
            </p>
            <div className="tc-contact">
              <strong>Platform:</strong> NexBillPOS
              <br />
              <strong>Website:</strong> <a href={SITE_URL}>{SITE_URL}</a>
              <br />
              <strong>Email:</strong> <a href="mailto:info@nexbillpos.com">info@nexbillpos.com</a>
              <br />
              <strong>Business Operator:</strong>{" "}
                          nexbillpos.com
              <br />
            
            </div>
            <p>
              We will review and respond to privacy-related requests within the
              timeframes prescribed by applicable law.
            </p>
          </section>

          <div className="tc-footnote">
            NexBillPOS is a cloud-based POS billing and business management software
            platform.
          </div>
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
