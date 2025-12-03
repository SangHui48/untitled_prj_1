import { useState } from "react";
import { Plus, Search, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWorkers } from "@/hooks/useWorkers";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { EmptyState } from "@/components/common/EmptyState";

export default function WorkersPage() {
  const { workers, loading } = useWorkers();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredWorkers = workers.filter(
    (worker) =>
      worker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      worker.phone.includes(searchQuery)
  );

  return (
    <AppLayout>
      <PageHeader
        title="작업자 관리"
        subtitle={`전체 ${workers.length}명`}
        action={
          <Link to="/workers/new">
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
            placeholder="이름 또는 연락처 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base"
          />
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filteredWorkers.length === 0 ? (
          <EmptyState
            icon={Users}
            title="작업자가 없습니다"
            description={searchQuery ? "검색 결과가 없습니다" : "새로운 작업자를 등록해주세요"}
            action={
              !searchQuery && (
                <Link to="/workers/new">
                  <Button>
                    <Plus className="w-5 h-5 mr-2" />
                    작업자 등록
                  </Button>
                </Link>
              )
            }
          />
        ) : (
          <div className="space-y-2">
            {filteredWorkers.map((worker) => (
              <Link
                key={worker.id}
                to={`/workers/${worker.id}`}
                className="block bg-card rounded-xl p-4 border border-border card-interactive"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-lg font-bold text-primary">
                      {worker.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">
                      {worker.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{worker.phone}</p>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    {worker.nationality && (
                      <p>{worker.nationality}</p>
                    )}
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
