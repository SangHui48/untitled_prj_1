import { useState } from "react";
import { Clock, UserCheck, LogOut, Search } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAttendance } from "@/hooks/useAttendance";
import { useWorkers } from "@/hooks/useWorkers";
import { useSites } from "@/hooks/useSites";
import { LoadingSpinner } from "@/components/common/LoadingSpinner";
import { EmptyState } from "@/components/common/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AttendancePage() {
  const { attendance, loading: attendanceLoading, checkIn, checkOut } = useAttendance();
  const { workers, loading: workersLoading } = useWorkers();
  const { sites, loading: sitesLoading } = useSites();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState("");
  const [selectedSite, setSelectedSite] = useState("");
  const [workUnits, setWorkUnits] = useState("1");

  const loading = attendanceLoading || workersLoading || sitesLoading;

  const filteredAttendance = attendance.filter((a) =>
    a.worker?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.site?.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCheckIn = async () => {
    if (!selectedWorker || !selectedSite) return;
    await checkIn(selectedWorker, selectedSite);
    setCheckInOpen(false);
    setSelectedWorker("");
    setSelectedSite("");
  };

  const handleCheckOut = async (attendanceId: string) => {
    await checkOut(attendanceId, parseFloat(workUnits));
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const activeSites = sites.filter((s) => s.is_active);

  return (
    <AppLayout>
      <PageHeader
        title="출퇴근 관리"
        subtitle="오늘의 출퇴근 현황"
        action={
          <Dialog open={checkInOpen} onOpenChange={setCheckInOpen}>
            <DialogTrigger asChild>
              <Button size="lg">
                <UserCheck className="w-5 h-5" />
                출근
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl">출근 등록</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-base font-medium">작업자 선택</label>
                  <Select value={selectedWorker} onValueChange={setSelectedWorker}>
                    <SelectTrigger className="h-14 text-base">
                      <SelectValue placeholder="작업자를 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {workers.map((worker) => (
                        <SelectItem key={worker.id} value={worker.id}>
                          {worker.name} ({worker.phone})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-base font-medium">현장 선택</label>
                  <Select value={selectedSite} onValueChange={setSelectedSite}>
                    <SelectTrigger className="h-14 text-base">
                      <SelectValue placeholder="현장을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {activeSites.map((site) => (
                        <SelectItem key={site.id} value={site.id}>
                          {site.name} - {site.daily_wage.toLocaleString()}원
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  size="xl"
                  className="w-full mt-4"
                  onClick={handleCheckIn}
                  disabled={!selectedWorker || !selectedSite}
                >
                  <UserCheck className="w-6 h-6" />
                  출근 등록
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="px-4 py-4 max-w-4xl mx-auto">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="이름 또는 현장 검색"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base"
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-primary/10 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-primary">
              {attendance.filter((a) => !a.check_out_time).length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">현재 출근중</p>
          </div>
          <div className="bg-success/10 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-success">
              {attendance.filter((a) => a.check_out_time).length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">퇴근 완료</p>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filteredAttendance.length === 0 ? (
          <EmptyState
            icon={Clock}
            title="출퇴근 기록이 없습니다"
            description="오늘의 출근을 등록해주세요"
          />
        ) : (
          <div className="space-y-2">
            {filteredAttendance.map((record) => (
              <div
                key={record.id}
                className="bg-card rounded-xl p-4 border border-border"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">
                        {record.worker?.name?.charAt(0) || "?"}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {record.worker?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {record.site?.name}
                      </p>
                    </div>
                  </div>
                  <StatusBadge
                    status={record.check_out_time ? "checked-out" : "checked-in"}
                  />
                </div>

                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">출근:</span>{" "}
                      <span className="font-medium">{formatTime(record.check_in_time)}</span>
                    </div>
                    {record.check_out_time && (
                      <div>
                        <span className="text-muted-foreground">퇴근:</span>{" "}
                        <span className="font-medium">{formatTime(record.check_out_time)}</span>
                      </div>
                    )}
                    {record.work_units && (
                      <div>
                        <span className="text-muted-foreground">공수:</span>{" "}
                        <span className="font-bold text-primary">{record.work_units}</span>
                      </div>
                    )}
                  </div>

                  {!record.check_out_time && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <LogOut className="w-4 h-4" />
                          퇴근
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-sm">
                        <DialogHeader>
                          <DialogTitle>퇴근 등록</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <p className="text-muted-foreground">
                            {record.worker?.name}님의 퇴근을 등록합니다.
                          </p>
                          <div className="space-y-2">
                            <label className="text-base font-medium">공수</label>
                            <Select value={workUnits} onValueChange={setWorkUnits}>
                              <SelectTrigger className="h-14 text-base">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="0.5">0.5 (반일)</SelectItem>
                                <SelectItem value="1">1 (하루)</SelectItem>
                                <SelectItem value="1.5">1.5</SelectItem>
                                <SelectItem value="2">2</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <Button
                            size="lg"
                            className="w-full"
                            onClick={() => handleCheckOut(record.id)}
                          >
                            <LogOut className="w-5 h-5" />
                            퇴근 등록
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
