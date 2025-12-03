import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, MapPin, DollarSign, Users, FileText } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useSites } from "@/hooks/useSites";
import type { SiteInsert } from "@/types/database";

export default function SiteFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { sites, addSite, updateSite } = useSites();
  const isEdit = !!id;

  const existingSite = isEdit ? sites.find((s) => s.id === id) : null;

  const [formData, setFormData] = useState<SiteInsert>({
    name: existingSite?.name || "",
    location: existingSite?.location || "",
    daily_wage: existingSite?.daily_wage || 150000,
    capacity: existingSite?.capacity || 10,
    description: existingSite?.description || "",
    is_active: existingSite?.is_active ?? true,
  });

  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.location) return;

    setSaving(true);
    try {
      if (isEdit && id) {
        await updateSite(id, formData);
      } else {
        await addSite(formData);
      }
      navigate("/sites");
    } catch {
      // Error handled in hook
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <PageHeader
        title={isEdit ? "현장 수정" : "현장 등록"}
        showBack
      />

      <form onSubmit={handleSubmit} className="px-4 py-6 max-w-lg mx-auto space-y-6">
        {/* 기본 정보 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="w-5 h-5 text-accent" />
            현장 정보
          </h2>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-base">현장명 *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="서울 강남 빌딩 현장"
              className="h-14 text-lg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-base">위치 *</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="서울시 강남구 테헤란로 123"
              className="h-14 text-lg"
              required
            />
          </div>
        </div>

        {/* 급여 및 정원 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-success" />
            급여 정보
          </h2>

          <div className="space-y-2">
            <Label htmlFor="wage" className="text-base">일당 (원)</Label>
            <Input
              id="wage"
              type="number"
              value={formData.daily_wage}
              onChange={(e) => setFormData({ ...formData, daily_wage: parseInt(e.target.value) || 0 })}
              placeholder="150000"
              className="h-14 text-lg"
              min={0}
              step={10000}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="capacity" className="text-base flex items-center gap-2">
              <Users className="w-4 h-4" />
              모집 정원
            </Label>
            <Input
              id="capacity"
              type="number"
              value={formData.capacity}
              onChange={(e) => setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })}
              placeholder="10"
              className="h-14 text-lg"
              min={1}
            />
          </div>
        </div>

        {/* 상세 설명 */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            상세 설명
          </h2>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-base">설명</Label>
            <Textarea
              id="description"
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="현장에 대한 상세 설명을 입력하세요"
              className="min-h-[120px] text-base"
            />
          </div>
        </div>

        {/* 운영 상태 */}
        <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
          <div>
            <p className="font-medium text-foreground">현장 운영</p>
            <p className="text-sm text-muted-foreground">현장 운영 여부를 설정합니다</p>
          </div>
          <Switch
            checked={formData.is_active}
            onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            size="xl"
            className="w-full"
            disabled={saving || !formData.name || !formData.location}
          >
            <Save className="w-6 h-6" />
            {saving ? "저장 중..." : isEdit ? "수정 완료" : "등록 완료"}
          </Button>
        </div>
      </form>
    </AppLayout>
  );
}
