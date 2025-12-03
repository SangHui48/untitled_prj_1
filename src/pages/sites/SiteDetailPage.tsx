import { useParams, useNavigate, Link } from "react-router-dom";
import { Edit, Trash2, MapPin, DollarSign, Users, Check, X } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { useSites } from "@/hooks/useSites";
import { useApplications } from "@/hooks/useApplications";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { StatusBadge } from "@/components/common/StatusBadge";
import { EmptyState } from "@/components/common/EmptyState";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SiteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { sites, loading: sitesLoading, deleteSite } = useSites();
  const { applications, loading: appsLoading, updateApplicationStatus } = useApplications(id);

  const site = sites.find((s) => s.id === id);
  const loading = sitesLoading || appsLoading;

  const handleDelete = async () => {
    if (!id) return;
    await deleteSite(id);
    navigate("/sites");
  };

  const handleApprove = async (applicationId: string) => {
    await updateApplicationStatus(applicationId, "approved");
  };

  const handleReject = async (applicationId: string) => {
    await updateApplicationStatus(applicationId, "rejected");
  };

  if (loading) {
    return (
      <AppLayout>
        <PageHeader title="현장 상세" showBack />
        <LoadingSpinner />
      </AppLayout>
    );
  }

  if (!site) {
    return (
      <AppLayout>
        <PageHeader title="현장 상세" showBack />
        <div className="p-4 text-center text-muted-foreground">
          현장을 찾을 수 없습니다.
        </div>
      </AppLayout>
    );
  }

  const approvedCount = applications.filter((a) => a.status === "approved").length;

  return (
    <AppLayout>
      <PageHeader
        title={site.name}
        showBack
        action={
          <div className="flex gap-2">
            <Link to={`/sites/${id}/edit`}>
              <Button variant="outline" size="icon">
                <Edit className="w-5 h-5" />
              </Button>
            </Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="icon">
                  <Trash2 className="w-5 h-5" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>현장 삭제</AlertDialogTitle>
                  <AlertDialogDescription>
                    {site.name}을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>취소</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>삭제</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        }
      />

      <div className="px-4 py-6 max-w-lg mx-auto">
        <div className="bg-card rounded-xl border border-border p-4 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">{site.name}</h2>
                <p className="text-muted-foreground">{site.location}</p>
              </div>
            </div>
            <StatusBadge status={site.is_active ? "active" : "inactive"} />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">일당</p>
                <p className="font-bold text-foreground">{site.daily_wage.toLocaleString()}원</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">정원</p>
                <p className="font-bold text-foreground">{approvedCount} / {site.capacity}명</p>
              </div>
            </div>
          </div>

          {site.description && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">{site.description}</p>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">지원자 현황</h3>
          {applications.length === 0 ? (
            <EmptyState icon={Users} title="지원자가 없습니다" className="py-8" />
          ) : (
            <div className="space-y-2">
              {applications.map((app) => (
                <div key={app.id} className="bg-card rounded-xl p-4 border border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-bold text-primary">
                          {app.worker?.name?.charAt(0) || "?"}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{app.worker?.name}</p>
                        <p className="text-sm text-muted-foreground">{app.worker?.phone}</p>
                      </div>
                    </div>
                    {app.status === "pending" ? (
                      <div className="flex gap-2">
                        <Button variant="default" size="icon" onClick={() => handleApprove(app.id)}>
                          <Check className="w-5 h-5" />
                        </Button>
                        <Button variant="destructive" size="icon" onClick={() => handleReject(app.id)}>
                          <X className="w-5 h-5" />
                        </Button>
                      </div>
                    ) : (
                      <StatusBadge status={app.status as any} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6">
          <Link to={`/sites/${id}/edit`} className="block">
            <Button variant="outline" size="lg" className="w-full">
              <Edit className="w-5 h-5" />
              정보 수정
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  );
}
