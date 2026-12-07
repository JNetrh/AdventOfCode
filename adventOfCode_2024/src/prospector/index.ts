import https from "https";
import {
  Companies,
  EnrichedCompanies,
  companiesData as productionCompaniesData,
} from "./productionData";
import axios from "axios";

type FetchedCompanyData = {
  id: string;
  region: string;
  status: string;
  trial_ends: string;
  active_flag: 0 | 1;
};

type FetchedCompanyBalance = {
  totalCount: number;
  availableCount: number;
  usedCount: number;
  reservedCount: number;
  expiresAt: string;
  isActive: boolean;
  isFrozen: boolean;
};

const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEzNTQ4NjUyLCJ1c2VyTmFtZSI6Impha3ViLm5ldHJoIiwiaWF0IjoxNzU1MTU5NDc2LCJleHAiOjE3NTUyNDU4NzZ9.9VCbw--XwWcd354qmyuM7RdWxrMFrXLuf-umd816u-U";

const getCompany = async (
  cid: number,
  region: string
): Promise<FetchedCompanyData> => {
  return new Promise((resolve, reject) => {
    https
      .get(
        {
          headers: { "doorman-region": region, "doorman-token": token },
          host: "doorman.pipedrive.tools",
          path: `/proxy/identity/v1/companies/${cid}`,
        },
        (res) => {
          let rawData = "";
          res.setEncoding("utf8");
          res.on("data", (chunk) => {
            rawData += chunk;
          });
          res.on("end", () => {
            try {
              const parsedData = JSON.parse(rawData);
              resolve(parsedData);
            } catch (e) {
              console.error("Parse error:", e);
              reject(e);
            }
          });
        }
      )
      .on("error", (e) => {
        console.error("Request error:", e.message);
        reject(e);
      });
  });
};

const getBallance = async (
  cid: number,
  region: string
): Promise<FetchedCompanyBalance> => {
  return new Promise((resolve, reject) => {
    https
      .get(
        {
          headers: { "doorman-region": region, "doorman-token": token },
          host: "doorman.pipedrive.tools",
          path: `/proxy/prospector-service-v2/api/v1/prospector-v2/balances/${cid}`,
        },
        (res) => {
          let rawData = "";
          res.setEncoding("utf8");
          res.on("data", (chunk) => {
            rawData += chunk;
          });
          res.on("end", () => {
            try {
              const parsedData = JSON.parse(rawData);
              resolve(parsedData.data);
            } catch (e) {
              console.error("Parse error:", e);
              reject(e);
            }
          });
        }
      )
      .on("error", (e) => {
        console.error("Request error:", e.message);
        reject(e);
      });
  });
};

const patchExpiresAt = async (
  company: EnrichedCompanies
): Promise<FetchedCompanyBalance> => {
  const newExpiresAt = "2025-08-14T00:00:01.000Z";
  console.log(newExpiresAt);
  const headers = {
    "doorman-region": company.region,
    "doorman-token": token,
    "Content-Type": "application/json;charset=UTF-8",
  };
  const body = JSON.stringify({
    operationType: "backoffice",
    expirationDate: newExpiresAt,
    comment: "Fix company expires_at SAILS-5634",
  });

  const response = await axios.patch(
    `https://doorman.pipedrive.tools/proxy/prospector-service-v2/api/v1/prospector-v2/balances/${company.cid}`,
    body,
    {
      headers: headers,
    }
  );

  return await response.data;
};

const run = async (data: Companies[]) => {
  const changedCompanies = [];
  const skippedCompanies = [];

  for await (const company of data) {
    console.log("Processing company:", company.cid);

    const companyData = await getCompany(company.cid, company.region);
    const companyBalance = await getBallance(company.cid, company.region);

    if (!companyBalance || !companyBalance?.expiresAt) {
      console.log("Invalid: expires_at", company.cid, companyData, companyBalance);

      continue;
    }

    const currentExpiresAt = new Date(companyBalance.expiresAt);
    const now = new Date();

    const hasExpiredChanged =
      new Date(companyBalance.expiresAt).getTime() !==
      new Date(company.expires_at).getTime();

    if (currentExpiresAt.getTime() > now.getTime()) {
      console.log(currentExpiresAt, now);
    }

    const enrichedCompanyData = {
      ...company,
      has_expired_changed: hasExpiredChanged,
      expires_at_new: hasExpiredChanged ? currentExpiresAt : null,
      is_expired_future: currentExpiresAt.getTime() > now.getTime(),
      has_status_changed: company.status !== companyData.status,
      has_region_changed: company.region !== companyData.region,
    };


    // fix the expires at:
    if (enrichedCompanyData.is_expired_future) {
        skippedCompanies.push(enrichedCompanyData);
      continue;
    }

    const result = await patchExpiresAt(enrichedCompanyData);

    changedCompanies.push({...enrichedCompanyData, result});

  }

  console.log("Changed Companies:", changedCompanies);
  console.log("Skipped Companies:", skippedCompanies);
  console.log("Changed Companies cids:", changedCompanies.map(c => c.cid));
};


run(productionCompaniesData);
