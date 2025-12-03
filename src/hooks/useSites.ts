import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Site, SiteInsert } from "@/types/database";
import { toast } from "@/hooks/use-toast";

export function useSites() {
  const [sites, setSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSites = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("sites")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setSites(data || []);
    } catch (err: any) {
      setError(err.message);
      toast({
        title: "오류",
        description: "현장 목록을 불러오는데 실패했습니다.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addSite = async (site: SiteInsert) => {
    try {
      const { data, error } = await supabase
        .from("sites")
        .insert([site])
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "성공",
        description: "현장이 등록되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "현장 등록에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  const updateSite = async (id: string, updates: Partial<SiteInsert>) => {
    try {
      const { data, error } = await supabase
        .from("sites")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      toast({
        title: "성공",
        description: "현장 정보가 수정되었습니다.",
      });
      return data;
    } catch (err: any) {
      toast({
        title: "오류",
        description: "현장 수정에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  const deleteSite = async (id: string) => {
    try {
      const { error } = await supabase
        .from("sites")
        .delete()
        .eq("id", id);

      if (error) throw error;
      toast({
        title: "성공",
        description: "현장이 삭제되었습니다.",
      });
    } catch (err: any) {
      toast({
        title: "오류",
        description: "현장 삭제에 실패했습니다.",
        variant: "destructive",
      });
      throw err;
    }
  };

  useEffect(() => {
    fetchSites();

    const channel = supabase
      .channel("sites-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "sites" },
        () => {
          fetchSites();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    sites,
    loading,
    error,
    addSite,
    updateSite,
    deleteSite,
    refetch: fetchSites,
  };
}
