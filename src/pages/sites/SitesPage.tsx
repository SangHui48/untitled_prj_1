import { useState } from "react";
import { Plus, Search, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSites } from "@/hooks/useSites";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";

export default function SitesPage() {
  const { sites, loading } = useSites();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSites = sites.filter(
    (site) =>
      site.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      site.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <PageHeader
        title="현장 관리"
        subtitle={`전체 ${sites.length}개`}
        action={
          <Link to="/sites/new">
            <Button size="icon-lg">
              <Plus className="w-6 h-6" />
            </Button>
          </Link>
        }
      />

      <div className="px-4 py-4 max-w-4xl mx-auto">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="현장명 또는 위치 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base"
          />
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filteredSites.length === 0 ? (
          <EmptyState
            icon={MapPin}
            title="현장이 없습니다"
            description={searchQuery ? "검색 결과가 없습니다" : "새로운 현장을 등록해주세요"}
            action={
              !searchQuery && (
                <Link to="/sites/new">
                  <Button>
                    <Plus className="w-5 h-5 mr-2" />
                    현장 등록
                  </Button>
                </Link>
              )
            }
          />
        ) : (
          <div className="space-y-3">
            {filteredSites.map((site) => (
              <Link
                key={site.id}
                to={`/sites/${site.id}`}
                className="block bg-card rounded-xl p-4 border border-border card-interactive"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{site.name}</p>
                      <p className="text-sm text-muted-foreground">{site.location}</p>
                    </div>
                  </div>
                  <StatusBadge status={site.is_active ? "active" : "inactive"} />
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <div className="text-sm text-muted-foreground">
                    정원 <span className="font-medium text-foreground">{site.capacity}명</span>
                  </div>
                  <div className="text-lg font-bold text-primary">
                    {site.daily_wage.toLocaleString()}원
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
