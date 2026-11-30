import type { ChangeRequest, RequestStatus, RequestType } from "@/types/request";

type RequestRow = {
  id: string;
  requester_name: string;
  district_id: string;
  district_name: string;
  mobile: string;
  request_type: string;
  description: string;
  status: string;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
};

const mapRequestRow = (row: RequestRow): ChangeRequest => ({
  id: row.id,
  requesterName: row.requester_name,
  districtId: row.district_id,
  districtName: row.district_name,
  mobile: row.mobile,
  requestType: row.request_type as RequestType,
  description: row.description,
  status: row.status as RequestStatus,
  adminNote: row.admin_note,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export default mapRequestRow;
