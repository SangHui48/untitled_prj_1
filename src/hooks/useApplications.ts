import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { WorkerSiteApplication, ApplicationInsert } from "@/types/database";
import { toast } from "@/hooks/use-toast";

export function useApplications(siteId?: string) {
  const [applications, setApplications] = useState<WorkerSiteApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from("worker_site_applications")
        .select(`
          *,
          worker:workers(*),
          site:sites(*)
        `)
        .order("created_at", { ascending: false });

      if (siteId) {
        query = query.eq("site_id", siteId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setApplications(data || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "오류",
        description: "지원 목록을 불러오는데 실패했습니다.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const applyToSite = async (workerId: string, siteId: string) => {
    try {
      const { data, error } = await supabase
        .from("worker_site_applications")
        .insert([{
          worker_id: workerId,
          site_id: siteId,
          status: "pending",
        }])
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "지원 완료",
        description: "현장에 지원하였습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "지원에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  const updateApplicationStatus = async (
    applicationId: string,
    status: "approved" | "rejected"
  ) => {
    try {
      const { data, error } = await supabase
        .from("worker_site_applications")
        .update({ status })
        .eq("id", applicationId)
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "성공",
        description: status === "approved" ? "승인되었습니다." : "거절되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "상태 변경에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  useEffect(() => {
    fetchApplications();

    const channel = supabase
      .channel("applications-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "worker_site_applications" },
        () => {
          fetchApplications();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [siteId]);

  return {
    applications,
    loading,
    error,
    applyToSite,
    updateApplicationStatus,
    refetch: fetchApplications,
  };
}
