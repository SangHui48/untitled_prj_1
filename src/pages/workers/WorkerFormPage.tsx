import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, User, Phone, Globe, CreditCard, FileText } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useWorkers } from "@/hooks/useWorkers";
import type { WorkerInsert } from "@/types/database";

export default function WorkerFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { workers, addWorker, updateWorker } = useWorkers();
  const isEdit = !!id;

  const existingWorker = isEdit ? workers.find((w) => w.id === id) : null;

  const [formData, setFormData] = useState<WorkerInsert>({
    name: existingWorker?.name || "",
    phone: existingWorker?.phone || "",
    gender: existingWorker?.gender || null,
    nationality: existingWorker?.nationality || "",
    visa_type: existingWorker?.visa_type || "",
    passport_number: existingWorker?.passport_number || "",
    bank_account: existingWorker?.bank_account || "",
    id_card_url: existingWorker?.id_card_url || "",
    certificate_url: existingWorker?.certificate_url || "",
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setSaving(true);
    try {
      if (isEdit && id) {
        await updateWorker(id, formData);
      } else {
        await addWorker(formData);
      }
      navigate("/workers");
    } catch {
      // Error handled in hook
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader
        title={isEdit ? "작업자 수정" : "작업자 등록"}
        showBack
      />

      <form onSubmit={handleSubmit} className="px-4 py-6 max-w-lg mx-auto space-y-6">
        {/* 필수 정보 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            기본 정보
          </h2>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">이름 *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="홍길동"
              className="h-14 text-lg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base flex items-center gap-2">
              <Phone className="w-4 h-4" />
              연락처 *
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="010-1234-5678"
              className="h-14 text-lg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label className="text-base">성별</Label>
            <Select
              value={formData.gender || ""}
              onValueChange={(value) =>
                setFormData({ ...formData, gender: value as "male" | "female" | null })
              }
            >
              <SelectTrigger className="h-14 text-base">
                <SelectValue placeholder="선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">남성</SelectItem>
                <SelectItem value="female">여성</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 국적 정보 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Globe className="w-5 h-5 text-accent" />
            국적 정보
          </h2>

          <div className="space-y-2">
            <Label htmlFor="nationality" className="text-base">국적</Label>
            <Input
              id="nationality"
              value={formData.nationality || ""}
              onChange={(e) => setFormData({ ...formData, nationality: e.target.value })}
              placeholder="대한민국"
              className="h-14 text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="visa_type" className="text-base">비자 유형</Label>
            <Input
              id="visa_type"
              value={formData.visa_type || ""}
              onChange={(e) => setFormData({ ...formData, visa_type: e.target.value })}
              placeholder="E-9"
              className="h-14 text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="passport" className="text-base">여권번호</Label>
            <Input
              id="passport"
              value={formData.passport_number || ""}
              onChange={(e) => setFormData({ ...formData, passport_number: e.target.value })}
              placeholder="M12345678"
              className="h-14 text-lg"
            />
          </div>
        </div>

        {/* 계좌 정보 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-success" />
            계좌 정보
          </h2>

          <div className="space-y-2">
            <Label htmlFor="bank" className="text-base">계좌번호</Label>
            <Input
              id="bank"
              value={formData.bank_account || ""}
              onChange={(e) => setFormData({ ...formData, bank_account: e.target.value })}
              placeholder="신한 110-123-456789"
              className="h-14 text-lg"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            size="xl"
            className="w-full"
            disabled={saving || !formData.name || !formData.phone}
          >
            <Save className="w-6 h-6" />
            {saving ? "저장 중..." : isEdit ? "수정 완료" : "등록 완료"}
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
