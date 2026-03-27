import type { Doc, Id } from "../_generated/dataModel";
import { mutation } from "../_generated/server";
import { v } from "convex/values";

type ComplaintCategory =
  | "NETWORK_OUTAGE"
  | "BILLING_DISPUTE"
  | "POOR_CALL_QUALITY"
  | "SERVICE_ACTIVATION_DELAY";

type SeedOperatorInput = {
  name: string;
  email: string;
  contactPhone: string;
  licenseType: string;
  licenseStatus: Doc<"operators">["licenseStatus"];
  complianceScore: number;
  riskLevel: Doc<"operators">["riskLevel"];
  regionCoverage: string[];
};

type SeedPolicyInput = {
  complaintCategory: ComplaintCategory;
  slaHours: number;
  isEscalatable: boolean;
  autoEscalateOnSlaBreach: boolean;
};

const seedOperators: SeedOperatorInput[] = [
  {
    name: "BTC",
    email: "consumer.support@btc.bw",
    contactPhone: "+267 395 8000",
    licenseType: "Unified Communications Licence",
    licenseStatus: "ACTIVE",
    complianceScore: 86,
    riskLevel: "LOW",
    regionCoverage: ["Gaborone", "Francistown", "Maun", "Kasane"],
  },
  {
    name: "Mascom Botswana",
    email: "support@mascom.bw",
    contactPhone: "+267 71 000 000",
    licenseType: "Mobile Network Operator Licence",
    licenseStatus: "ACTIVE",
    complianceScore: 82,
    riskLevel: "MEDIUM",
    regionCoverage: ["Gaborone", "Lobatse", "Serowe", "Selebi-Phikwe"],
  },
  {
    name: "Orange Botswana",
    email: "customer.service@orange.co.bw",
    contactPhone: "+267 72 000 000",
    licenseType: "Mobile Network Operator Licence",
    licenseStatus: "ACTIVE",
    complianceScore: 79,
    riskLevel: "MEDIUM",
    regionCoverage: ["Gaborone", "Molepolole", "Francistown", "Maun"],
  },
];

const policiesByOperatorName: Record<string, SeedPolicyInput[]> = {
  BTC: [
    {
      complaintCategory: "NETWORK_OUTAGE",
      slaHours: 12,
      isEscalatable: true,
      autoEscalateOnSlaBreach: true,
    },
    {
      complaintCategory: "BILLING_DISPUTE",
      slaHours: 48,
      isEscalatable: true,
      autoEscalateOnSlaBreach: false,
    },
    {
      complaintCategory: "POOR_CALL_QUALITY",
      slaHours: 24,
      isEscalatable: true,
      autoEscalateOnSlaBreach: true,
    },
    {
      complaintCategory: "SERVICE_ACTIVATION_DELAY",
      slaHours: 72,
      isEscalatable: true,
      autoEscalateOnSlaBreach: false,
    },
  ],
  "Mascom Botswana": [
    {
      complaintCategory: "NETWORK_OUTAGE",
      slaHours: 12,
      isEscalatable: true,
      autoEscalateOnSlaBreach: true,
    },
    {
      complaintCategory: "BILLING_DISPUTE",
      slaHours: 36,
      isEscalatable: true,
      autoEscalateOnSlaBreach: false,
    },
    {
      complaintCategory: "POOR_CALL_QUALITY",
      slaHours: 24,
      isEscalatable: true,
      autoEscalateOnSlaBreach: true,
    },
    {
      complaintCategory: "SERVICE_ACTIVATION_DELAY",
      slaHours: 48,
      isEscalatable: true,
      autoEscalateOnSlaBreach: false,
    },
  ],
  "Orange Botswana": [
    {
      complaintCategory: "NETWORK_OUTAGE",
      slaHours: 12,
      isEscalatable: true,
      autoEscalateOnSlaBreach: true,
    },
    {
      complaintCategory: "BILLING_DISPUTE",
      slaHours: 48,
      isEscalatable: true,
      autoEscalateOnSlaBreach: false,
    },
    {
      complaintCategory: "POOR_CALL_QUALITY",
      slaHours: 24,
      isEscalatable: true,
      autoEscalateOnSlaBreach: true,
    },
    {
      complaintCategory: "SERVICE_ACTIVATION_DELAY",
      slaHours: 72,
      isEscalatable: true,
      autoEscalateOnSlaBreach: false,
    },
  ],
};

export const seedOperatorsAndPolicies = mutation({
  args: {
    confirm: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    if (!args.confirm) {
      return {
        ok: false,
        reason: "CONFIRMATION_REQUIRED" as const,
        message:
          "Pass { confirm: true } to seed the Botswana operators and complaint policies.",
      };
    }

    const now = Date.now();
    const seededOperators: Array<{
      operatorId: Id<"operators">;
      name: string;
      email: string;
      policyCount: number;
    }> = [];

    for (const operatorInput of seedOperators) {
      const existingOperator = await ctx.db
        .query("operators")
        .withIndex("by_email", (q) => q.eq("email", operatorInput.email))
        .unique();

      let operatorId: Id<"operators">;

      if (existingOperator) {
        operatorId = existingOperator._id;
        await ctx.db.patch(operatorId, {
          name: operatorInput.name,
          email: operatorInput.email,
          contactPhone: operatorInput.contactPhone,
          licenseType: operatorInput.licenseType,
          licenseStatus: operatorInput.licenseStatus,
          complianceScore: operatorInput.complianceScore,
          riskLevel: operatorInput.riskLevel,
          regionCoverage: operatorInput.regionCoverage,
          slaPolicyConfigured: true,
          isActive: true,
          updatedAt: now,
        });
      } else {
        operatorId = await ctx.db.insert("operators", {
          name: operatorInput.name,
          email: operatorInput.email,
          contactPhone: operatorInput.contactPhone,
          licenseType: operatorInput.licenseType,
          licenseStatus: operatorInput.licenseStatus,
          complianceScore: operatorInput.complianceScore,
          riskLevel: operatorInput.riskLevel,
          regionCoverage: operatorInput.regionCoverage,
          slaPolicyConfigured: true,
          isActive: true,
          createdAt: now,
          updatedAt: now,
        });
      }

      const policies = policiesByOperatorName[operatorInput.name] ?? [];

      for (const policy of policies) {
        const existingPolicy = await ctx.db
          .query("operatorComplaintPolicies")
          .withIndex("by_operatorId_and_complaintCategory", (q) =>
            q
              .eq("operatorId", operatorId)
              .eq("complaintCategory", policy.complaintCategory),
          )
          .unique();

        if (existingPolicy) {
          await ctx.db.patch(existingPolicy._id, {
            slaHours: policy.slaHours,
            isEscalatable: policy.isEscalatable,
            autoEscalateOnSlaBreach: policy.autoEscalateOnSlaBreach,
            updatedAt: now,
          });
        } else {
          await ctx.db.insert("operatorComplaintPolicies", {
            operatorId,
            complaintCategory: policy.complaintCategory,
            slaHours: policy.slaHours,
            isEscalatable: policy.isEscalatable,
            autoEscalateOnSlaBreach: policy.autoEscalateOnSlaBreach,
            createdAt: now,
            updatedAt: now,
          });
        }
      }

      seededOperators.push({
        operatorId,
        name: operatorInput.name,
        email: operatorInput.email,
        policyCount: policies.length,
      });
    }

    return {
      ok: true,
      seededAt: now,
      operators: seededOperators,
    };
  },
});
