import { Users, MapPin, Clock, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/common/StatCard";
import { Button } from "@/components/ui/button";
import { useWorkers } from "@/hooks/useWorkers";
import { useSites } from "@/hooks/useSites";
import { useAttendance } from "@/hooks/useAttendance";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";

export default function Index() {
  const { workers, loading: workersLoading } = useWorkers();
  const { sites, loading: sitesLoading } = useSites();
  const { attendance, loading: attendanceLoading } = useAttendance();

  const loading = workersLoading || sitesLoading || attendanceLoading;

  const todayCheckedIn = attendance.filter((a) => !a.check_out_time).length;
  const todayCompleted = attendance.filter((a) => a.check_out_time).length;
  const activeSites = sites.filter((s) => s.is_active).length;

  if (loading) {
    return (
      <AppLayout>
        <LoadingSpinner size="lg" className="min-h-[60vh]" />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="px-4 py-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">인력관리 시스템</h1>
          <p className="text-muted-foreground mt-1">오늘의 현황을 확인하세요</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatCard
            icon={Users}
            label="전체 작업자"
            value={workers.length}
          />
          <StatCard
            icon={MapPin}
            label="운영 현장"
            value={activeSites}
          />
          <StatCard
            icon={UserCheck}
            label="오늘 출근"
            value={todayCheckedIn}
            trend={todayCheckedIn > 0 ? "up" : "neutral"}
          />
          <StatCard
            icon={Clock}
            label="오늘 완료"
            value={todayCompleted}
          />
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground mb-3">빠른 작업</h2>
          
          <Link to="/workers/new" className="block">
            <Button variant="outline" size="lg" className="w-full justify-start gap-4">
              <Users className="w-6 h-6 text-primary" />
              <div className="text-left">
                <p className="font-semibold">작업자 등록</p>
                <p className="text-sm text-muted-foreground">새로운 작업자 추가</p>
              </div>
            </Button>
          </Link>

          <Link to="/sites/new" className="block">
            <Button variant="outline" size="lg" className="w-full justify-start gap-4">
              <MapPin className="w-6 h-6 text-accent" />
              <div className="text-left">
                <p className="font-semibold">현장 등록</p>
                <p className="text-sm text-muted-foreground">새로운 현장 추가</p>
              </div>
            </Button>
          </Link>

          <Link to="/attendance" className="block">
            <Button variant="action" size="lg" className="w-full justify-start gap-4">
              <Clock className="w-6 h-6" />
              <div className="text-left">
                <p className="font-semibold">출퇴근 관리</p>
                <p className="text-sm opacity-80">출퇴근 현황 확인 및 등록</p>
              </div>
            </Button>
          </Link>
        </div>

        {/* Today's Active Sites */}
        {sites.filter(s => s.is_active).length > 0 && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-foreground mb-3">오늘의 현장</h2>
            <div className="space-y-2">
              {sites.filter(s => s.is_active).slice(0, 3).map((site) => (
                <Link
                  key={site.id}
                  to={`/sites/${site.id}`}
                  className="block bg-card rounded-xl p-4 border border-border card-interactive"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{site.name}</p>
                      <p className="text-sm text-muted-foreground">{site.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">
                        {site.daily_wage.toLocaleString()}원
                      </p>
                      <p className="text-sm text-muted-foreground">
                        정원 {site.capacity}명
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
