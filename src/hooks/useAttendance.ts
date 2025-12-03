import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Attendance, AttendanceInsert } from "@/types/database";
import { toast } from "@/hooks/use-toast";

export function useAttendance() {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { data, error } = await supabase
        .from("attendance")
        .select(`
          *,
          worker:workers(*),
          site:sites(*)
        `)
        .gte("check_in_time", today.toISOString())
        .order("check_in_time", { ascending: false });

      if (error) throw error;
      setAttendance(data || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "오류",
        description: "출퇴근 기록을 불러오는데 실패했습니다.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const checkIn = async (workerId: string, siteId: string) => {
    try {
      const { data, error } = await supabase
        .from("attendance")
        .insert([{
          worker_id: workerId,
          site_id: siteId,
          check_in_time: new Date().toISOString(),
        }])
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "출근 완료",
        description: "출근이 등록되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "출근 등록에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  const checkOut = async (attendanceId: string, workUnits: number = 1) => {
    try {
      const { data, error } = await supabase
        .from("attendance")
        .update({
          check_out_time: new Date().toISOString(),
          work_units: workUnits,
        })
        .eq("id", attendanceId)
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "퇴근 완료",
        description: "퇴근이 등록되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "퇴근 등록에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  useEffect(() => {
    fetchAttendance();

    const channel = supabase
      .channel("attendance-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "attendance" },
        () => {
          fetchAttendance();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    attendance,
    loading,
    error,
    checkIn,
    checkOut,
    refetch: fetchAttendance,
  };
}
