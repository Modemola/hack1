import { getDomain } from "tldts";

/**
 * Hiring platforms (ATS / HRMS) and bulk email services. When one of these signs an email, the
 * signature proves the platform delivered it, not which employer used the platform, so Pakka
 * can't credit it to a company's Promise Score.
 */
const PLATFORMS: Record<string, string> = {
  "darwinbox.in": "Darwinbox",
  "darwinbox.com": "Darwinbox",
  "myworkday.com": "Workday",
  "workday.com": "Workday",
  "greenhouse.io": "Greenhouse",
  "greenhouse-mail.io": "Greenhouse",
  "lever.co": "Lever",
  "smartrecruiters.com": "SmartRecruiters",
  "icims.com": "iCIMS",
  "successfactors.com": "SAP SuccessFactors",
  "successfactors.eu": "SAP SuccessFactors",
  "sapsf.com": "SAP SuccessFactors",
  "taleo.net": "Oracle Taleo",
  "zohorecruit.com": "Zoho Recruit",
  "zohorecruit.in": "Zoho Recruit",
  "keka.com": "Keka",
  "freshteam.com": "Freshteam",
  "ashbyhq.com": "Ashby",
  "recruitee.com": "Recruitee",
  "bamboohr.com": "BambooHR",
  "jobvite.com": "Jobvite",
  "joinsuperset.com": "Superset",
  "naukri.com": "Naukri",
  "instahyre.com": "Instahyre",
  "internshala.com": "Internshala",
  "linkedin.com": "LinkedIn",
  "indeed.com": "Indeed",
  "sendgrid.net": "SendGrid",
  "amazonses.com": "Amazon SES",
  "mailgun.org": "Mailgun",
  "mailgun.net": "Mailgun",
  "mandrillapp.com": "Mailchimp Transactional",
  "mcsv.net": "Mailchimp",
  "sparkpostmail.com": "SparkPost",
  "zeptomail.in": "ZeptoMail",
  "zeptomail.com": "ZeptoMail",
  "pepipost.net": "Netcore",
  "netcorecloud.net": "Netcore",
};

/** The organizational (registrable) domain: careers.infosys.com → infosys.com, nimbus.demo stays. */
export function orgDomain(domain: string): string {
  const d = domain.toLowerCase().replace(/\.$/, "");
  return getDomain(d, { allowPrivateDomains: true }) ?? d;
}

/** The platform's name when a domain belongs to a hiring platform or bulk email service. */
export function hiringPlatform(domain: string): string | undefined {
  return PLATFORMS[orgDomain(domain)];
}
