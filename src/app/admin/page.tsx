import {
  adminListRequests,
  isAdminAuthenticated,
} from "@/actions/admin";
import { getDistricts } from "@/actions/roster";
import AdminLoginForm from "@/components/adminLoginForm";
import AdminPanel from "@/components/adminPanel";

const AdminPage = async () => {
  const authed = await isAdminAuthenticated();
  if (!authed) return <AdminLoginForm />;

  const [requestsResult, districts] = await Promise.all([
    adminListRequests(),
    getDistricts(),
  ]);

  if (!requestsResult.ok) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-sm text-[#bc4717]">
        {requestsResult.error}
      </div>
    );
  }

  return (
    <AdminPanel
      initialRequests={requestsResult.requests}
      districts={districts}
    />
  );
};

export default AdminPage;
