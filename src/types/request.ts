export const REQUEST_TYPES = [
  "team-update",
  "remove-member",
  "add-member",
  "update-name",
  "update-mobile",
  "finalize-team",
  "schedule-ppt-on-4th-dec",
] as const;

export type RequestType = (typeof REQUEST_TYPES)[number];

export const REQUEST_STATUSES = [
  "pending",
  "review",
  "resolved",
  "cancelled",
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number];

export type ChangeRequest = {
  id: string;
  requesterName: string;
  districtId: string;
  districtName: string;
  mobile: string;
  requestType: RequestType;
  description: string;
  status: RequestStatus;
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
};
