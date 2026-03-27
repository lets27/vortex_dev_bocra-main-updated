import type { Doc, Id } from "../_generated/dataModel";
import type { QueryCtx } from "../_generated/server";
import { query } from "../_generated/server";
import { v } from "convex/values";
import {
  getComplaintHasBeenEscalated,
  getComplaintStatus,
  getComplaintSubmittedAt,
  isAdminDefaultQueueCandidate,
} from "../shared/complaints";

type DashboardSector =
  | "Telecommunications"
  | "Broadcasting"
  | "Postal"
  | "Internet";
type DashboardSelectionMode = "all" | "operator";

type DashboardMetric = {
  label: string;
  value: string;
  detail: string;
  tone: "neutral" | "positive" | "caution";
};

type DashboardHighlight = {
  sectionTitle: string;
  kicker: string;
  title: string;
  description: string;
  stats: Array<{
    label: string;
    value: string;
  }>;
};

type DashboardOperatorFilter = {
  operatorId: Id<"operators">;
  label: string;
  sector: DashboardSector;
};

type DashboardOperatorRow = {
  operatorId: Id<"operators">;
  name: string;
  sector: DashboardSector;
  complaintCount: number;
  escalatedComplaintCount: number;
  complianceScore: number | null;
  complianceLabel: string;
  riskLevel: Doc<"operators">["riskLevel"];
  riskLabel: string;
  licenseStatus: Doc<"operators">["licenseStatus"];
  averageResolutionMs: number | null;
};

type DashboardView = {
  label: string;
  globalMetrics: DashboardMetric[];
  watchlist: DashboardHighlight;
  highlight: DashboardHighlight;
};

const CATEGORY_LABELS: Record<Doc<"complaints">["category"], string> = {
  NETWORK_OUTAGE: "Network Outage",
  BILLING_DISPUTE: "Billing Dispute",
  POOR_CALL_QUALITY: "Poor Call Quality",
  SERVICE_ACTIVATION_DELAY: "Service Activation Delay",
};

const RISK_LABELS: Record<Doc<"operators">["riskLevel"], string> = {
  LOW: "Low Risk",
  MEDIUM: "Medium Risk",
  HIGH: "High Risk",
};

const RISK_SORT_ORDER: Record<Doc<"operators">["riskLevel"], number> = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
};

const SECTOR_SORT_ORDER: Record<DashboardSector, number> = {
  Telecommunications: 1,
  Broadcasting: 2,
  Postal: 3,
  Internet: 4,
};

async function listAllRows<T>(queryResult: AsyncIterable<T>): Promise<T[]> {
  const rows: T[] = [];

  for await (const row of queryResult) {
    rows.push(row);
  }

  return rows;
}

function average(values: number[]): number | null {
  if (values.length === 0) {
    return null;
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return total / values.length;
}

function formatPercent(value: number): string {
  const roundedValue = Math.round(value * 10) / 10;
  return Number.isInteger(roundedValue)
    ? `${roundedValue}%`
    : `${roundedValue.toFixed(1)}%`;
}

function formatDuration(milliseconds: number): string {
  const minutes = milliseconds / (60 * 1000);
  if (minutes < 60) {
    return `${Math.max(1, Math.round(minutes))} min`;
  }

  const hours = milliseconds / (60 * 60 * 1000);
  if (hours < 48) {
    const roundedHours = Math.round(hours * 10) / 10;
    return Number.isInteger(roundedHours)
      ? `${roundedHours} hrs`
      : `${roundedHours.toFixed(1)} hrs`;
  }

  const days = hours / 24;
  const roundedDays = Math.round(days * 10) / 10;
  return Number.isInteger(roundedDays)
    ? `${roundedDays} days`
    : `${roundedDays.toFixed(1)} days`;
}

function getOperatorSector(operator: Doc<"operators">): DashboardSector {
  const licenseType = operator.licenseType.toLowerCase();
  const name = operator.name.toLowerCase();

  if (licenseType.includes("postal") || name.includes("post")) {
    return "Postal";
  }

  if (
    licenseType.includes("broadcast") ||
    name.includes(" fm") ||
    name.includes("tv")
  ) {
    return "Broadcasting";
  }

  if (
    licenseType.includes("internet") ||
    licenseType.includes("isp") ||
    name.includes("internet")
  ) {
    return "Internet";
  }

  return "Telecommunications";
}

function isEscalatedComplaint(complaint: Doc<"complaints">): boolean {
  return isAdminDefaultQueueCandidate(
    getComplaintStatus(complaint),
    getComplaintHasBeenEscalated(complaint),
  );
}

function isResolvedComplaint(complaint: Doc<"complaints">): boolean {
  const status = getComplaintStatus(complaint);
  return status === "RESOLVED" || status === "CLOSED";
}

function getComplaintResolutionMs(
  complaint: Doc<"complaints">,
): number | null {
  const resolvedAt = complaint.closedAt ?? complaint.resolvedAt;

  if (resolvedAt === undefined) {
    return null;
  }

  const submittedAt = getComplaintSubmittedAt(complaint);
  return resolvedAt > submittedAt ? resolvedAt - submittedAt : null;
}

function getTopComplaintCategory(
  complaints: Doc<"complaints">[],
): string {
  if (complaints.length === 0) {
    return "No issue pattern yet";
  }

  const categoryCounts = new Map<Doc<"complaints">["category"], number>();

  for (const complaint of complaints) {
    categoryCounts.set(
      complaint.category,
      (categoryCounts.get(complaint.category) ?? 0) + 1,
    );
  }

  const topCategory = [...categoryCounts.entries()].sort(
    (left, right) => right[1] - left[1],
  )[0]?.[0];

  return topCategory ? CATEGORY_LABELS[topCategory] : "No issue pattern yet";
}

function buildWatchlistCard(
  operatorRows: DashboardOperatorRow[],
  complaintsByOperatorId: Map<Id<"operators">, Doc<"complaints">[]>,
  viewLabel: string,
  selectionMode: DashboardSelectionMode,
): DashboardHighlight {
  const watchlistOperator = [...operatorRows]
    .filter((row) => row.complaintCount > 0)
    .sort((left, right) => {
      if (right.complaintCount !== left.complaintCount) {
        return right.complaintCount - left.complaintCount;
      }

      return right.escalatedComplaintCount - left.escalatedComplaintCount;
    })[0];

  if (!watchlistOperator) {
    return {
      sectionTitle:
        selectionMode === "operator" ? "Complaint Profile" : "Operator Watchlist",
      kicker: selectionMode === "operator" ? "Selected Operator" : "Complaint Volume",
      title:
        selectionMode === "operator"
          ? `${viewLabel} has no recorded complaints`
          : "No operator complaints recorded",
      description:
        selectionMode === "operator"
          ? `Complaint analytics will populate here once ${viewLabel} has complaint activity in Convex.`
          : `${viewLabel} analytics will populate here as operator-linked complaints are submitted in Convex.`,
      stats: [
        {
          label:
            selectionMode === "operator" ? "Complaints on record" : "Operators in scope",
          value:
            selectionMode === "operator"
              ? "0"
              : operatorRows.length.toLocaleString(),
        },
        { label: "Most common issue", value: "Awaiting complaint data" },
      ],
    };
  }

  if (selectionMode === "operator") {
    return {
      sectionTitle: "Complaint Profile",
      kicker: "Selected Operator",
      title: watchlistOperator.name,
      description: "Complaint volume and issue pattern for the selected operator.",
      stats: [
        {
          label: "Complaints on record",
          value: watchlistOperator.complaintCount.toLocaleString(),
        },
        {
          label: "Most common issue",
          value: getTopComplaintCategory(
            complaintsByOperatorId.get(watchlistOperator.operatorId) ?? [],
          ),
        },
      ],
    };
  }

  return {
    sectionTitle: "Operator Watchlist",
    kicker: "Highest Complaint Volume",
    title: watchlistOperator.name,
    description: `This operator currently has the highest complaint count in ${viewLabel}.`,
    stats: [
      {
        label: "Complaints on record",
        value: watchlistOperator.complaintCount.toLocaleString(),
      },
      {
        label: "Most common issue",
        value: getTopComplaintCategory(
          complaintsByOperatorId.get(watchlistOperator.operatorId) ?? [],
        ),
      },
    ],
  };
}

function buildHighlightCard(
  operatorRows: DashboardOperatorRow[],
  viewLabel: string,
  selectionMode: DashboardSelectionMode,
): DashboardHighlight {
  const fastestResolutionOperator = [...operatorRows]
    .filter((row) => row.averageResolutionMs !== null)
    .sort(
      (left, right) =>
        (left.averageResolutionMs ?? Number.MAX_SAFE_INTEGER) -
        (right.averageResolutionMs ?? Number.MAX_SAFE_INTEGER),
    )[0];

  if (fastestResolutionOperator?.averageResolutionMs !== null) {
    return {
      sectionTitle:
        selectionMode === "operator"
          ? "Performance Snapshot"
          : "Performance Highlight",
      kicker:
        selectionMode === "operator" ? "Resolution Speed" : "Fastest Resolution",
      title: fastestResolutionOperator.name,
      description:
        selectionMode === "operator"
          ? "Average turnaround time recorded for this operator's resolved cases."
          : `Best average complaint turnaround across resolved cases in ${viewLabel}.`,
      stats: [
        { label: "Sector", value: fastestResolutionOperator.sector },
        {
          label: "Average turnaround",
          value: formatDuration(fastestResolutionOperator.averageResolutionMs),
        },
      ],
    };
  }

  const highestComplianceOperator = [...operatorRows]
    .filter((row) => row.complianceScore !== null)
    .sort(
      (left, right) =>
        (right.complianceScore ?? Number.NEGATIVE_INFINITY) -
        (left.complianceScore ?? Number.NEGATIVE_INFINITY),
    )[0];

  if (highestComplianceOperator?.complianceScore !== null) {
    return {
      sectionTitle:
        selectionMode === "operator"
          ? "Performance Snapshot"
          : "Performance Highlight",
      kicker:
        selectionMode === "operator"
          ? "Compliance Score"
          : "Highest Compliance Score",
      title: highestComplianceOperator.name,
      description:
        selectionMode === "operator"
          ? "Current compliance score for the selected operator."
          : `Strongest operator compliance score available in ${viewLabel}.`,
      stats: [
        { label: "Sector", value: highestComplianceOperator.sector },
        {
          label: "Compliance score",
          value: highestComplianceOperator.complianceLabel,
        },
      ],
    };
  }

  return {
    sectionTitle:
      selectionMode === "operator" ? "Performance Snapshot" : "Performance Highlight",
    kicker: "Monitoring Ready",
    title:
      selectionMode === "operator"
        ? `${viewLabel} has no performance history yet`
        : "No operator analytics yet",
    description:
      selectionMode === "operator"
        ? "Performance highlights will appear here once this operator has complaint activity."
        : `${viewLabel} performance highlights will appear here once operators and complaint activity exist in Convex.`,
    stats: [
      {
        label: selectionMode === "operator" ? "Operator" : "Operators in scope",
        value:
          selectionMode === "operator"
            ? viewLabel
            : operatorRows.length.toLocaleString(),
      },
      { label: "Resolved cases", value: "0" },
    ],
  };
}

function buildDashboardView(
  viewLabel: string,
  selectionMode: DashboardSelectionMode,
  operators: Doc<"operators">[],
  complaints: Doc<"complaints">[],
  operatorRows: DashboardOperatorRow[],
  complaintsByOperatorId: Map<Id<"operators">, Doc<"complaints">[]>,
): DashboardView {
  const activeComplaintCount = complaints.filter(
    (complaint) => getComplaintStatus(complaint) !== "CLOSED",
  ).length;
  const resolvedComplaintCount = complaints.filter(isResolvedComplaint).length;
  const escalatedComplaintCount = complaints.filter(isEscalatedComplaint).length;
  const averageComplianceScore = average(
    operatorRows
      .map((row) => row.complianceScore)
      .filter((score): score is number => score !== null),
  );
  const highRiskOperatorCount = operatorRows.filter(
    (row) => row.riskLevel === "HIGH",
  ).length;
  const underReviewOperatorCount = operators.filter(
    (operator) => operator.licenseStatus === "UNDER_REVIEW",
  ).length;
  const resolutionRate =
    complaints.length > 0 ? (resolvedComplaintCount / complaints.length) * 100 : null;

  return {
    label: viewLabel,
    globalMetrics: [
      {
        label: selectionMode === "operator" ? "Selected Operator" : "Operators",
        value: operators.length.toLocaleString(),
        detail:
          underReviewOperatorCount > 0
            ? `${underReviewOperatorCount} under review`
            : "Active operators in scope",
        tone: "neutral",
      },
      {
        label: "Complaints",
        value: complaints.length.toLocaleString(),
        detail: `${activeComplaintCount.toLocaleString()} not yet closed`,
        tone: activeComplaintCount > 0 ? "caution" : "positive",
      },
      {
        label: "Resolution Rate",
        value: resolutionRate === null ? "N/A" : formatPercent(resolutionRate),
        detail:
          complaints.length === 0
            ? "No complaint history yet"
            : `${resolvedComplaintCount.toLocaleString()} resolved or closed`,
        tone:
          resolutionRate === null
            ? "neutral"
            : resolutionRate >= 80
              ? "positive"
              : resolutionRate >= 50
                ? "neutral"
                : "caution",
      },
      {
        label:
          averageComplianceScore === null ? "Escalated Cases" : "Avg. Compliance",
        value:
          averageComplianceScore === null
            ? escalatedComplaintCount.toLocaleString()
            : formatPercent(averageComplianceScore),
        detail: `${highRiskOperatorCount.toLocaleString()} high-risk operators`,
        tone:
          averageComplianceScore === null
            ? escalatedComplaintCount > 0
              ? "caution"
              : "positive"
            : averageComplianceScore >= 85
              ? "positive"
              : averageComplianceScore >= 70
                ? "neutral"
                : "caution",
      },
    ],
    watchlist: buildWatchlistCard(
      operatorRows,
      complaintsByOperatorId,
      viewLabel,
      selectionMode,
    ),
    highlight: buildHighlightCard(operatorRows, viewLabel, selectionMode),
  };
}

async function buildDashboardAnalytics(
  ctx: QueryCtx,
  selectedOperatorId?: Id<"operators">,
) {
  const [operators, complaints] = await Promise.all([
    listAllRows(ctx.db.query("operators")),
    listAllRows(ctx.db.query("complaints")),
  ]);

  const activeOperators = operators.filter((operator) => operator.isActive);
  const operatorIdSet = new Set(activeOperators.map((operator) => operator._id));
  const complaintsInScope = complaints.filter((complaint) =>
    operatorIdSet.has(complaint.operatorId),
  );
  const complaintsByOperatorId = new Map<Id<"operators">, Doc<"complaints">[]>();

  for (const complaint of complaintsInScope) {
    const bucket = complaintsByOperatorId.get(complaint.operatorId) ?? [];
    bucket.push(complaint);
    complaintsByOperatorId.set(complaint.operatorId, bucket);
  }

  const operatorRows: DashboardOperatorRow[] = activeOperators
    .map((operator) => {
      const operatorComplaints = complaintsByOperatorId.get(operator._id) ?? [];
      const averageResolutionMs = average(
        operatorComplaints
          .map(getComplaintResolutionMs)
          .filter((duration): duration is number => duration !== null),
      );

      return {
        operatorId: operator._id,
        name: operator.name,
        sector: getOperatorSector(operator),
        complaintCount: operatorComplaints.length,
        escalatedComplaintCount: operatorComplaints.filter(isEscalatedComplaint).length,
        complianceScore: operator.complianceScore ?? null,
        complianceLabel:
          operator.complianceScore === undefined
            ? "N/A"
            : formatPercent(operator.complianceScore),
        riskLevel: operator.riskLevel,
        riskLabel: RISK_LABELS[operator.riskLevel],
        licenseStatus: operator.licenseStatus,
        averageResolutionMs,
      };
    })
    .sort((left, right) => {
      if (RISK_SORT_ORDER[right.riskLevel] !== RISK_SORT_ORDER[left.riskLevel]) {
        return RISK_SORT_ORDER[right.riskLevel] - RISK_SORT_ORDER[left.riskLevel];
      }

      if (right.complaintCount !== left.complaintCount) {
        return right.complaintCount - left.complaintCount;
      }

      return (right.complianceScore ?? 0) - (left.complianceScore ?? 0);
    });

  const operatorFilters: DashboardOperatorFilter[] = activeOperators
    .map((operator) => ({
      operatorId: operator._id,
      label: operator.name,
      sector: getOperatorSector(operator),
    }))
    .sort((left, right) => {
      if (SECTOR_SORT_ORDER[left.sector] !== SECTOR_SORT_ORDER[right.sector]) {
        return SECTOR_SORT_ORDER[left.sector] - SECTOR_SORT_ORDER[right.sector];
      }

      return left.label.localeCompare(right.label);
    });

  const selectedOperator =
    selectedOperatorId === undefined
      ? null
      : activeOperators.find((operator) => operator._id === selectedOperatorId) ?? null;

  const selectedOperators = selectedOperator ? [selectedOperator] : activeOperators;
  const selectedOperatorIds = new Set(
    selectedOperators.map((operator) => operator._id),
  );
  const selectedOperatorRows = operatorRows.filter((row) =>
    selectedOperatorIds.has(row.operatorId),
  );
  const selectedComplaints = complaintsInScope.filter((complaint) =>
    selectedOperatorIds.has(complaint.operatorId),
  );

  return {
    operatorFilters,
    selectedOperatorId: selectedOperator?._id ?? null,
    view: buildDashboardView(
      selectedOperator?.name ?? "All Operators",
      selectedOperator ? "operator" : "all",
      selectedOperators,
      selectedComplaints,
      selectedOperatorRows,
      complaintsByOperatorId,
    ),
    operatorRows: selectedOperatorRows,
    generatedAt: Date.now(),
  };
}

export const getDashboardAnalytics = query({
  args: {
    operatorId: v.optional(v.id("operators")),
  },
  handler: async (ctx, args) => {
    return buildDashboardAnalytics(ctx, args.operatorId);
  },
});

export const getOperatorScorecards = query({
  args: {
    region: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const analytics = await buildDashboardAnalytics(ctx);

    return {
      region: args.region ?? null,
      operators: analytics.operatorRows,
    };
  },
});

export const getRegionalInsights = query({
  args: {
    region: v.optional(v.string()),
  },
  handler: async (_ctx, args) => {
    return {
      region: args.region ?? null,
      insights: [],
    };
  },
});

export const getCategoryTrends = query({
  args: {
    category: v.optional(
      v.union(
        v.literal("NETWORK_OUTAGE"),
        v.literal("BILLING_DISPUTE"),
        v.literal("POOR_CALL_QUALITY"),
        v.literal("SERVICE_ACTIVATION_DELAY"),
      ),
    ),
  },
  handler: async (_ctx, args) => {
    return {
      category: args.category ?? null,
      trends: [],
    };
  },
});
