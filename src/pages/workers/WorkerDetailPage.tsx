import { useParams, useNavigate, Link } from "react-router-dom";
import { Edit, Trash2, Phone, Globe, CreditCard, FileText, User } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { useWorkers } from "@/hooks/useWorkers";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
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

export default function WorkerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { workers, loading, deleteWorker } = useWorkers();

  const worker = workers.find((w) => w.id === id);

  const handleDelete = async () => {
    if (!id) return;
    await deleteWorker(id);
    navigate("/workers");
  };

  if (loading) {
    return (
      <AppLayout>
        <PageHeader title="작업자 상세" showBack />
        <LoadingSpinner />
      </AppLayout>
    );
  }

  if (!worker) {
    return (
      <AppLayout>
        <PageHeader title="작업자 상세" showBack />
        <div className="p-4 text-center text-muted-foreground">
          작업자를 찾을 수 없습니다.
        </div>
      </AppLayout>
    );
  }

  const InfoItem = ({ icon: Icon, label, value }: { icon: any; label: string; value: string | null }) => {
    if (!value) return null;
    return (
      <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
        <Icon className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0" />
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="font-medium text-foreground">{value}</p>
        </div>
      </div>
    );
  };

  const getGenderLabel = (gender: string | null) => {
    if (gender === 'male') return '남성';
    if (gender === 'female') return '여성';
    return null;
  };

  return (
    <AppLayout>
      <PageHeader
        title={worker.name}
        showBack
        action={
          <div className="flex gap-2">
            <Link to={`/workers/${id}/edit`}>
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
                  <AlertDialogTitle>작업자 삭제</AlertDialogTitle>
                  <AlertDialogDescription>
                    {worker.name}님을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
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
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-3xl font-bold text-primary">
              {worker.name.charAt(0)}
            </span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">{worker.name}</h2>
            <p className="text-muted-foreground">{worker.phone}</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-4 space-y-0">
          <InfoItem icon={Phone} label="연락처" value={worker.phone} />
          <InfoItem icon={User} label="성별" value={getGenderLabel(worker.gender)} />
          <InfoItem icon={Globe} label="국적" value={worker.nationality} />
          <InfoItem icon={FileText} label="비자 유형" value={worker.visa_type} />
          <InfoItem icon={FileText} label="여권번호" value={worker.passport_number} />
          <InfoItem icon={CreditCard} label="계좌번호" value={worker.bank_account} />
        </div>

        <div className="mt-6 space-y-3">
          <Link to={`/workers/${id}/edit`} className="block">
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
